from flask import Blueprint, request, jsonify, session
from werkzeug.security import generate_password_hash, check_password_hash
from src.models.user import db, User
from src.services.iboss_service import IBOSSService
import jwt
import datetime
from functools import wraps

auth_bp = Blueprint('auth', __name__)
iboss_service = IBOSSService()

def token_required(f):
    """Decorator to require JWT token for protected routes"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            if token.startswith('Bearer '):
                token = token[7:]
            data = jwt.decode(token, 'your-secret-key', algorithms=['HS256'])
            current_user_id = data['user_id']
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token has expired'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'message': 'Token is invalid'}), 401
        
        return f(current_user_id, *args, **kwargs)
    
    return decorated

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['username', 'password', 'iboss_username', 'iboss_password']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Check if user already exists
        existing_user = User.query.filter_by(username=data['username']).first()
        if existing_user:
            return jsonify({'error': 'Username already exists'}), 400
        
        # Test IBOSS credentials
        iboss_result = iboss_service.iboss_login(
            data['iboss_username'], 
            data['iboss_password']
        )
        
        if not iboss_result.get('success'):
            return jsonify({'error': 'Invalid IBOSS credentials'}), 400
        
        # Create new user
        new_user = User(
            username=data['username'],
            password_hash=generate_password_hash(data['password']),
            iboss_username=data['iboss_username'],
            iboss_password=iboss_service.encrypt_password(data['iboss_password'])
        )
        
        db.session.add(new_user)
        db.session.commit()
        
        return jsonify({
            'message': 'User registered successfully',
            'user_id': new_user.id
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    """Authenticate user and return JWT token"""
    try:
        data = request.get_json()
        
        if not data.get('username') or not data.get('password'):
            return jsonify({'error': 'Username and password are required'}), 400
        
        # Find user in database
        user = User.query.filter_by(username=data['username']).first()
        
        if not user or not check_password_hash(user.password_hash, data['password']):
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Test IBOSS connection
        iboss_result = iboss_service.iboss_login(
            user.iboss_username,
            user.iboss_password  # In real implementation, decrypt this
        )
        
        if not iboss_result.get('success'):
            return jsonify({'error': 'Failed to connect to IBOSS'}), 500
        
        # Generate JWT token
        token = jwt.encode({
            'user_id': user.id,
            'username': user.username,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, 'your-secret-key', algorithm='HS256')
        
        return jsonify({
            'message': 'Login successful',
            'token': token,
            'user': {
                'id': user.id,
                'username': user.username
            },
            'iboss_session': iboss_result.get('session_token')
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/portfolio', methods=['GET'])
@token_required
def get_portfolio(current_user_id):
    """Get user's portfolio data from IBOSS"""
    try:
        # Get user from database
        user = User.query.get(current_user_id)
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Login to IBOSS
        iboss_result = iboss_service.iboss_login(
            user.iboss_username,
            user.iboss_password  # In real implementation, decrypt this
        )
        
        if not iboss_result.get('success'):
            return jsonify({'error': 'Failed to connect to IBOSS'}), 500
        
        token = iboss_result.get('session_token')
        
        # Get account information
        account_info = iboss_service.get_account_info(token, user.iboss_username)
        account_balance = iboss_service.get_account_balance(token, user.iboss_username)
        account_commission = iboss_service.get_account_commission(token, user.iboss_username)
        
        # Mock holdings data (in real implementation, this would come from IBOSS or separate service)
        holdings = [
            {
                'symbol': 'AAPL',
                'quantity': 100,
                'avgCost': 150.25,
                'currentPrice': 175.50,
                'marketValue': 17550
            },
            {
                'symbol': 'GOOGL',
                'quantity': 50,
                'avgCost': 2800.00,
                'currentPrice': 2950.75,
                'marketValue': 147537.50
            },
            {
                'symbol': 'MSFT',
                'quantity': 75,
                'avgCost': 380.50,
                'currentPrice': 415.25,
                'marketValue': 31143.75
            },
            {
                'symbol': 'TSLA',
                'quantity': 25,
                'avgCost': 220.00,
                'currentPrice': 185.75,
                'marketValue': 4643.75
            }
        ]
        
        # Calculate performance metrics
        total_cost = sum(h['quantity'] * h['avgCost'] for h in holdings)
        total_market_value = sum(h['marketValue'] for h in holdings)
        total_gain_loss = total_market_value - total_cost
        total_gain_loss_percent = (total_gain_loss / total_cost * 100) if total_cost > 0 else 0
        
        portfolio_data = {
            'accountInfo': {
                'accountNumber': account_info.get('Account', 'N/A'),
                'accountType': account_info.get('AccountType', 'N/A'),
                'accountEnabled': account_info.get('AccountEnabled', True),
                'totalEquity': account_balance.get('TotalEquity', 0),
                'cashBalance': account_balance.get('CashBalance', 0),
                'dayBuyingPower': account_balance.get('DayBuyingPower', 0),
                'overnightBuyingPower': account_balance.get('OvernightBuyingPower', 0),
                'longMarketValue': account_balance.get('LongMarketValue', 0),
                'shortMarketValue': account_balance.get('ShortMarketValue', 0),
                'marginUsed': account_balance.get('MarginUsed', 0)
            },
            'holdings': holdings,
            'performance': {
                'totalGainLoss': total_gain_loss,
                'totalGainLossPercent': total_gain_loss_percent,
                'dayChange': 2150.25,  # Mock data
                'dayChangePercent': 1.74  # Mock data
            },
            'commission': account_commission
        }
        
        return jsonify(portfolio_data), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/account/update', methods=['PUT'])
@token_required
def update_account(current_user_id):
    """Update account information"""
    try:
        data = request.get_json()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Login to IBOSS
        iboss_result = iboss_service.iboss_login(
            user.iboss_username,
            user.iboss_password
        )
        
        if not iboss_result.get('success'):
            return jsonify({'error': 'Failed to connect to IBOSS'}), 500
        
        token = iboss_result.get('session_token')
        
        # Update account in IBOSS
        update_result = iboss_service.update_account(token, data)
        
        if update_result.get('success'):
            return jsonify({'message': 'Account updated successfully'}), 200
        else:
            return jsonify({'error': 'Failed to update account'}), 500
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/logout', methods=['POST'])
@token_required
def logout(current_user_id):
    """Logout user (invalidate token)"""
    # In a real implementation, you would maintain a blacklist of tokens
    # or use a more sophisticated token management system
    return jsonify({'message': 'Logged out successfully'}), 200
