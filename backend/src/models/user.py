from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=True)
    password_hash = db.Column(db.String(255), nullable=False)
    
    # IBOSS credentials (encrypted)
    iboss_username = db.Column(db.String(80), nullable=False)
    iboss_password = db.Column(db.String(255), nullable=False)  # Encrypted
    
    # Account metadata
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime)
    is_active = db.Column(db.Boolean, default=True)
    
    # Portfolio settings
    default_account = db.Column(db.String(50))  # Default IBOSS account number
    
    def __repr__(self):
        return f'<User {self.username}>'

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'last_login': self.last_login.isoformat() if self.last_login else None,
            'is_active': self.is_active,
            'default_account': self.default_account
        }

class Portfolio(db.Model):
    """Model for storing portfolio-specific data not available from IBOSS"""
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    iboss_account_number = db.Column(db.String(50), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationship
    user = db.relationship('User', backref=db.backref('portfolios', lazy=True))
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'iboss_account_number': self.iboss_account_number,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Holding(db.Model):
    """Model for storing holdings data with cost basis tracking"""
    id = db.Column(db.Integer, primary_key=True)
    portfolio_id = db.Column(db.Integer, db.ForeignKey('portfolio.id'), nullable=False)
    symbol = db.Column(db.String(10), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    average_cost = db.Column(db.Numeric(10, 4), nullable=False)
    last_updated = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationship
    portfolio = db.relationship('Portfolio', backref=db.backref('holdings', lazy=True))
    
    def to_dict(self):
        return {
            'id': self.id,
            'portfolio_id': self.portfolio_id,
            'symbol': self.symbol,
            'quantity': self.quantity,
            'average_cost': float(self.average_cost),
            'last_updated': self.last_updated.isoformat() if self.last_updated else None
        }

class Transaction(db.Model):
    """Model for storing transaction history"""
    id = db.Column(db.Integer, primary_key=True)
    portfolio_id = db.Column(db.Integer, db.ForeignKey('portfolio.id'), nullable=False)
    symbol = db.Column(db.String(10), nullable=False)
    transaction_type = db.Column(db.String(10), nullable=False)  # BUY, SELL
    quantity = db.Column(db.Integer, nullable=False)
    price = db.Column(db.Numeric(10, 4), nullable=False)
    trade_date = db.Column(db.DateTime, nullable=False)
    settlement_date = db.Column(db.DateTime)
    commission = db.Column(db.Numeric(10, 4), default=0)
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationship
    portfolio = db.relationship('Portfolio', backref=db.backref('transactions', lazy=True))
    
    def to_dict(self):
        return {
            'id': self.id,
            'portfolio_id': self.portfolio_id,
            'symbol': self.symbol,
            'transaction_type': self.transaction_type,
            'quantity': self.quantity,
            'price': float(self.price),
            'trade_date': self.trade_date.isoformat() if self.trade_date else None,
            'settlement_date': self.settlement_date.isoformat() if self.settlement_date else None,
            'commission': float(self.commission),
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
