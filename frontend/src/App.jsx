import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart as PieChartIcon, 
  BarChart3, 
  Shield,
  User,
  LogOut,
  Eye,
  EyeOff,
  Wallet,
  Activity,
  Calendar,
  Download,
  Printer,
  FileText,
  AlertTriangle,
  Target,
  Globe,
  Building,
  Mail,
  Share2
} from 'lucide-react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState('1Y')
  const [selectedFrequency, setSelectedFrequency] = useState('monthly')
  const [selectedStatementTemplate, setSelectedStatementTemplate] = useState('comprehensive')
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
    ibossUsername: '',
    ibossPassword: ''
  })
  const [portfolioData, setPortfolioData] = useState(null)
  const [loading, setLoading] = useState(false)

  // Enhanced mock portfolio data with performance analytics
  const mockPortfolioData = {
    accountInfo: {
      accountNumber: 'IBX-123456789',
      accountType: 'Individual Trading',
      accountEnabled: true,
      totalEquity: 125750.50,
      cashBalance: 15250.75,
      dayBuyingPower: 45000.00,
      overnightBuyingPower: 30000.00,
      longMarketValue: 110499.75,
      shortMarketValue: 0,
      marginUsed: 8500.00
    },
    holdings: [
      { 
        symbol: 'AAPL', 
        quantity: 100, 
        avgCost: 150.25, 
        currentPrice: 175.50, 
        marketValue: 17550,
        sector: 'Technology',
        country: 'USA',
        assetClass: 'Equity',
        description: 'Apple Inc. - Technology'
      },
      { 
        symbol: 'GOOGL', 
        quantity: 50, 
        avgCost: 2800.00, 
        currentPrice: 2950.75, 
        marketValue: 147537.50,
        sector: 'Technology',
        country: 'USA',
        assetClass: 'Equity',
        description: 'Alphabet Inc. Class A - Technology'
      },
      { 
        symbol: 'MSFT', 
        quantity: 75, 
        avgCost: 380.50, 
        currentPrice: 415.25, 
        marketValue: 31143.75,
        sector: 'Technology',
        country: 'USA',
        assetClass: 'Equity',
        description: 'Microsoft Corporation - Technology'
      },
      { 
        symbol: 'TSLA', 
        quantity: 25, 
        avgCost: 220.00, 
        currentPrice: 185.75, 
        marketValue: 4643.75,
        sector: 'Consumer Discretionary',
        country: 'USA',
        assetClass: 'Equity',
        description: 'Tesla Inc. - Consumer Discretionary'
      }
    ],
    performance: {
      daily: { return: 1.74, value: 2150.25 },
      monthly: { return: 5.2, value: 6425.50 },
      monthToDate: { return: 3.1, value: 3825.75 },
      quarterly: { return: 8.7, value: 10750.25 },
      yearly: { return: 15.8, value: 19500.00 },
      oneYear: { return: 15.8, value: 19500.00 },
      threeYear: { return: 42.5, value: 52500.00 },
      fiveYear: { return: 85.2, value: 105250.00 }
    },
    riskMetrics: {
      beta: 1.15,
      alpha: 2.3,
      standardDeviation: 18.5,
      sharpeRatio: 1.42,
      maxDrawdown: -12.8,
      valueAtRisk: -8500.00,
      volatility: 16.2
    },
    allocation: {
      sectors: [
        { name: 'Technology', value: 85.2, amount: 107231.25 },
        { name: 'Consumer Discretionary', value: 14.8, amount: 18519.25 }
      ],
      countries: [
        { name: 'USA', value: 100, amount: 125750.50 }
      ],
      assetClasses: [
        { name: 'Equity', value: 87.9, amount: 110499.75 },
        { name: 'Cash', value: 12.1, amount: 15250.75 }
      ]
    },
    projectedCashFlow: [
      { month: 'Jan', dividends: 450, interest: 25, total: 475 },
      { month: 'Feb', dividends: 0, interest: 28, total: 28 },
      { month: 'Mar', dividends: 520, interest: 30, total: 550 },
      { month: 'Apr', dividends: 480, interest: 32, total: 512 },
      { month: 'May', dividends: 0, interest: 35, total: 35 },
      { month: 'Jun', dividends: 550, interest: 38, total: 588 }
    ],
    stressTest: {
      marketCrash: { scenario: 'Market Crash (-30%)', impact: -37725.15, newValue: 88025.35 },
      recession: { scenario: 'Economic Recession (-20%)', impact: -25150.10, newValue: 100600.40 },
      inflation: { scenario: 'High Inflation (-15%)', impact: -18862.58, newValue: 106887.92 }
    }
  }

  // Customer and firm information for statements
  const customerInfo = {
    name: "John Smith",
    accountNumber: mockPortfolioData.accountInfo.accountNumber,
    address: "456 Investment Lane",
    city: "Los Angeles, CA 90210",
    phone: "(555) 987-6543",
    email: "john.smith@email.com"
  }

  const firmInfo = {
    name: "Alhambra Bank & Trust Limited",
    address: "Governors Square, 23 Lime Tree Bay Ave",
    city: "Grand Cayman KY1-1205, Cayman Islands",
    phone: "+1 (345) 623-8200",
    email: "info@alhambrabank.ky",
    website: "www.alhambrabank.ky",
    license: "Licensed by CIMA | Regulated Financial Institution",
    logo: "/alhambra-bank-official-logo.png"
  }

  // Performance chart data
  const performanceChartData = [
    { period: 'Daily', return: 1.74, benchmark: 1.2 },
    { period: 'Monthly', return: 5.2, benchmark: 4.1 },
    { period: 'MTD', return: 3.1, benchmark: 2.8 },
    { period: 'Quarterly', return: 8.7, benchmark: 7.2 },
    { period: 'Yearly', return: 15.8, benchmark: 12.5 },
    { period: '1Y', return: 15.8, benchmark: 12.5 },
    { period: '3Y', return: 42.5, benchmark: 35.2 },
    { period: '5Y', return: 85.2, benchmark: 68.9 }
  ]

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoggedIn(true)
      setPortfolioData(mockPortfolioData)
      setLoading(false)
    }, 2000)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setPortfolioData(null)
    setLoginData({ username: '', password: '', ibossUsername: '', ibossPassword: '' })
  }

  const handlePrint = () => {
    window.print()
  }

  const generateComprehensiveStatement = () => {
    const currentDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio Statement - ${customerInfo.accountNumber}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Arial', sans-serif; 
            line-height: 1.6; 
            color: #333; 
            background: #fff;
            font-size: 12px;
        }
        .statement-container { 
            max-width: 8.5in; 
            margin: 0 auto; 
            padding: 0.5in;
            background: white;
        }
        .header { 
            display: flex; 
            justify-content: space-between; 
            align-items: flex-start;
            margin-bottom: 30px;
            border-bottom: 3px solid #2563eb;
            padding-bottom: 20px;
        }
        .firm-info { flex: 1; }
        .firm-logo { 
            width: 300px; 
            height: 120px; 
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
            margin-bottom: 20px;
            border: 2px solid ${firmInfo.colors?.secondary || '#DAA520'};
            padding: 15px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .firm-logo img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }
        .statement-title { 
            text-align: center; 
            margin: 30px 0;
        }
        .statement-title h1 { 
            font-size: 28px; 
            color: #1f2937;
            margin-bottom: 10px;
            font-weight: 300;
        }
        .statement-period { 
            font-size: 14px; 
            color: #6b7280;
            background: #f3f4f6;
            padding: 8px 16px;
            border-radius: 20px;
            display: inline-block;
        }
        .customer-account-section { 
            display: flex; 
            justify-content: space-between; 
            margin-bottom: 30px;
            background: #f8fafc;
            padding: 20px;
            border-radius: 10px;
        }
        .customer-info, .account-info { 
            flex: 1; 
            margin-right: 20px;
        }
        .section-title { 
            font-size: 16px; 
            font-weight: bold; 
            color: #374151;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 2px solid #e5e7eb;
        }
        .info-line { 
            margin-bottom: 8px; 
            font-size: 13px;
            display: flex;
            justify-content: space-between;
        }
        .summary-grid { 
            display: grid; 
            grid-template-columns: repeat(4, 1fr); 
            gap: 20px; 
            margin-bottom: 40px;
        }
        .summary-card { 
            background: linear-gradient(135deg, #f8fafc, #e2e8f0); 
            padding: 20px; 
            border-radius: 12px;
            border: 1px solid #e5e7eb;
            text-align: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .summary-label { 
            font-size: 12px; 
            color: #6b7280; 
            margin-bottom: 8px;
            text-transform: uppercase;
            font-weight: 600;
        }
        .summary-value { 
            font-size: 20px; 
            font-weight: bold; 
            color: #1f2937;
        }
        .positive { color: #059669; }
        .negative { color: #dc2626; }
        .table { 
            width: 100%; 
            border-collapse: collapse; 
            margin-bottom: 30px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            border-radius: 8px;
            overflow: hidden;
        }
        .table th { 
            background: linear-gradient(135deg, #374151, #4b5563); 
            color: white;
            padding: 15px 10px; 
            text-align: left; 
            font-weight: bold;
            font-size: 12px;
            text-transform: uppercase;
        }
        .table td { 
            padding: 12px 10px; 
            border-bottom: 1px solid #e5e7eb;
            font-size: 12px;
        }
        .table tbody tr:nth-child(even) { 
            background: #f9fafb; 
        }
        .table tbody tr:hover { 
            background: #f3f4f6; 
        }
        .performance-section { 
            margin-bottom: 30px;
            background: #fefefe;
            padding: 25px;
            border-radius: 12px;
            border: 1px solid #e5e7eb;
        }
        .performance-grid { 
            display: grid; 
            grid-template-columns: repeat(3, 1fr); 
            gap: 20px;
        }
        .performance-item { 
            background: white; 
            padding: 18px; 
            border-radius: 8px;
            border-left: 4px solid #2563eb;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .risk-metrics { 
            background: linear-gradient(135deg, #fef7f0, #fed7aa); 
            padding: 25px; 
            border-radius: 12px;
            margin-bottom: 30px;
            border: 1px solid #fed7aa;
        }
        .allocation-section { 
            display: grid; 
            grid-template-columns: repeat(3, 1fr); 
            gap: 25px; 
            margin-bottom: 30px;
        }
        .allocation-card { 
            background: white; 
            padding: 20px; 
            border-radius: 12px;
            border: 1px solid #e2e8f0;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .footer { 
            margin-top: 50px; 
            padding-top: 25px; 
            border-top: 3px solid #e5e7eb;
            font-size: 11px;
            color: #6b7280;
            text-align: center;
        }
        .disclaimer { 
            background: #f3f4f6; 
            padding: 20px; 
            margin-top: 25px;
            border-radius: 8px;
            font-size: 10px;
            line-height: 1.5;
            border-left: 4px solid #fbbf24;
        }
        .watermark {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 100px;
            color: rgba(37, 99, 235, 0.03);
            z-index: -1;
            pointer-events: none;
            font-weight: bold;
        }
        @media print {
            .no-print { display: none !important; }
            .statement-container { 
                max-width: none; 
                margin: 0; 
                padding: 0.25in;
            }
            body { font-size: 11px; }
            .summary-grid { grid-template-columns: repeat(2, 1fr); }
            .performance-grid { grid-template-columns: repeat(2, 1fr); }
            .allocation-section { grid-template-columns: repeat(2, 1fr); }
        }
    </style>
</head>
<body>
    <div class="watermark">${firmInfo.name}</div>
    <div class="statement-container">
        <!-- Header -->
        <div class="header">
            <div class="firm-info">
                <div class="firm-logo">
                    <img src="${firmInfo.logo}" alt="${firmInfo.name}" />
                </div>
                <div class="info-line"><strong>${firmInfo.address}</strong></div>
                <div class="info-line">${firmInfo.city}</div>
                <div class="info-line">📞 ${firmInfo.phone}</div>
                <div class="info-line">✉️ ${firmInfo.email}</div>
                <div class="info-line">🌐 ${firmInfo.website}</div>
            </div>
            <div style="text-align: right;">
                <div style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #374151;">Statement Date</div>
                <div style="font-size: 18px; color: #2563eb; font-weight: bold;">${currentDate}</div>
                <div style="margin-top: 20px; font-size: 11px; color: #6b7280; background: #f3f4f6; padding: 8px; border-radius: 6px;">
                    ${firmInfo.license}
                </div>
            </div>
        </div>

        <!-- Statement Title -->
        <div class="statement-title">
            <h1>📊 Portfolio Account Statement</h1>
            <div class="statement-period">Statement Period: ${getPeriodText()}</div>
        </div>

        <!-- Customer & Account Information -->
        <div class="customer-account-section">
            <div class="customer-info">
                <div class="section-title">👤 Account Holder Information</div>
                <div class="info-line"><span><strong>${customerInfo.name}</strong></span></div>
                <div class="info-line"><span>Address:</span><span>${customerInfo.address}</span></div>
                <div class="info-line"><span>City:</span><span>${customerInfo.city}</span></div>
                <div class="info-line"><span>Phone:</span><span>${customerInfo.phone}</span></div>
                <div class="info-line"><span>Email:</span><span>${customerInfo.email}</span></div>
            </div>
            <div class="account-info">
                <div class="section-title">🏦 Account Information</div>
                <div class="info-line"><span><strong>Account Number:</strong></span><span>${customerInfo.accountNumber}</span></div>
                <div class="info-line"><span><strong>Account Type:</strong></span><span>${portfolioData.accountInfo.accountType}</span></div>
                <div class="info-line"><span><strong>Status:</strong></span><span style="color: #059669; font-weight: bold;">✅ Active</span></div>
                <div class="info-line"><span><strong>IBOSS Integration:</strong></span><span style="color: #059669;">🔗 Connected</span></div>
                <div class="info-line"><span><strong>Last Updated:</strong></span><span>${new Date().toLocaleString()}</span></div>
            </div>
        </div>

        <!-- Account Summary -->
        <div class="section-title">💰 Account Summary</div>
        <div class="summary-grid">
            <div class="summary-card">
                <div class="summary-label">Total Portfolio Value</div>
                <div class="summary-value">$${portfolioData.accountInfo.totalEquity.toLocaleString()}</div>
            </div>
            <div class="summary-card">
                <div class="summary-label">Cash Balance</div>
                <div class="summary-value">$${portfolioData.accountInfo.cashBalance.toLocaleString()}</div>
            </div>
            <div class="summary-card">
                <div class="summary-label">Day P&L</div>
                <div class="summary-value ${portfolioData.performance.daily.value >= 0 ? 'positive' : 'negative'}">
                    ${portfolioData.performance.daily.value >= 0 ? '+' : ''}$${portfolioData.performance.daily.value.toLocaleString()}
                </div>
            </div>
            <div class="summary-card">
                <div class="summary-label">YTD Return</div>
                <div class="summary-value positive">+${portfolioData.performance.yearly.return}%</div>
            </div>
        </div>

        <!-- Holdings Table -->
        <div class="section-title">📈 Current Holdings</div>
        <table class="table">
            <thead>
                <tr>
                    <th>Symbol</th>
                    <th>Description</th>
                    <th>Quantity</th>
                    <th>Avg Cost</th>
                    <th>Current Price</th>
                    <th>Market Value</th>
                    <th>Unrealized P&L</th>
                    <th>% Portfolio</th>
                </tr>
            </thead>
            <tbody>
                ${portfolioData.holdings.map(holding => {
                  const gainLoss = (holding.currentPrice - holding.avgCost) * holding.quantity
                  const gainLossPercent = ((holding.currentPrice - holding.avgCost) / holding.avgCost) * 100
                  const portfolioPercent = (holding.marketValue / portfolioData.accountInfo.totalEquity) * 100
                  return `
                    <tr>
                        <td><strong>${holding.symbol}</strong></td>
                        <td>${holding.description}</td>
                        <td>${holding.quantity.toLocaleString()}</td>
                        <td>$${holding.avgCost.toFixed(2)}</td>
                        <td>$${holding.currentPrice.toFixed(2)}</td>
                        <td><strong>$${holding.marketValue.toLocaleString()}</strong></td>
                        <td class="${gainLoss >= 0 ? 'positive' : 'negative'}">
                            <strong>${gainLoss >= 0 ? '+' : ''}$${gainLoss.toFixed(2)}</strong><br>
                            <small>(${gainLossPercent.toFixed(1)}%)</small>
                        </td>
                        <td>${portfolioPercent.toFixed(1)}%</td>
                    </tr>
                  `
                }).join('')}
            </tbody>
        </table>

        <!-- Performance Analysis -->
        <div class="performance-section">
            <div class="section-title">📊 Performance Analysis</div>
            <div class="performance-grid">
                <div class="performance-item">
                    <div style="font-weight: bold; margin-bottom: 8px; color: #374151;">📅 Daily Performance</div>
                    <div class="positive" style="font-size: 18px;">+${portfolioData.performance.daily.return}%</div>
                    <div style="font-size: 11px; color: #6b7280;">+$${portfolioData.performance.daily.value.toLocaleString()}</div>
                </div>
                <div class="performance-item">
                    <div style="font-weight: bold; margin-bottom: 8px; color: #374151;">📈 Monthly Performance</div>
                    <div class="positive" style="font-size: 18px;">+${portfolioData.performance.monthly.return}%</div>
                    <div style="font-size: 11px; color: #6b7280;">+$${portfolioData.performance.monthly.value.toLocaleString()}</div>
                </div>
                <div class="performance-item">
                    <div style="font-weight: bold; margin-bottom: 8px; color: #374151;">🎯 Yearly Performance</div>
                    <div class="positive" style="font-size: 18px;">+${portfolioData.performance.yearly.return}%</div>
                    <div style="font-size: 11px; color: #6b7280;">+$${portfolioData.performance.yearly.value.toLocaleString()}</div>
                </div>
                <div class="performance-item">
                    <div style="font-weight: bold; margin-bottom: 8px; color: #374151;">📊 3-Year Performance</div>
                    <div class="positive" style="font-size: 18px;">+${portfolioData.performance.threeYear.return}%</div>
                    <div style="font-size: 11px; color: #6b7280;">+$${portfolioData.performance.threeYear.value.toLocaleString()}</div>
                </div>
                <div class="performance-item">
                    <div style="font-weight: bold; margin-bottom: 8px; color: #374151;">🚀 5-Year Performance</div>
                    <div class="positive" style="font-size: 18px;">+${portfolioData.performance.fiveYear.return}%</div>
                    <div style="font-size: 11px; color: #6b7280;">+$${portfolioData.performance.fiveYear.value.toLocaleString()}</div>
                </div>
                <div class="performance-item">
                    <div style="font-weight: bold; margin-bottom: 8px; color: #374151;">⚖️ Sharpe Ratio</div>
                    <div style="font-size: 18px; color: #2563eb;">${portfolioData.riskMetrics.sharpeRatio}</div>
                    <div style="font-size: 11px; color: #6b7280;">Risk-Adjusted Return</div>
                </div>
            </div>
        </div>

        <!-- Risk Metrics -->
        <div class="risk-metrics">
            <div class="section-title" style="margin-bottom: 20px;">⚠️ Risk Analysis</div>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;">
                <div style="text-align: center;">
                    <div style="font-weight: bold; margin-bottom: 5px;">Beta</div>
                    <div style="font-size: 16px; color: #dc2626;">${portfolioData.riskMetrics.beta}</div>
                    <div style="font-size: 10px; color: #6b7280;">Market Sensitivity</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-weight: bold; margin-bottom: 5px;">Alpha</div>
                    <div style="font-size: 16px; color: #059669;">+${portfolioData.riskMetrics.alpha}%</div>
                    <div style="font-size: 10px; color: #6b7280;">Excess Return</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-weight: bold; margin-bottom: 5px;">Std Deviation</div>
                    <div style="font-size: 16px; color: #f59e0b;">${portfolioData.riskMetrics.standardDeviation}%</div>
                    <div style="font-size: 10px; color: #6b7280;">Volatility</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-weight: bold; margin-bottom: 5px;">Max Drawdown</div>
                    <div style="font-size: 16px; color: #dc2626;">${portfolioData.riskMetrics.maxDrawdown}%</div>
                    <div style="font-size: 10px; color: #6b7280;">Largest Decline</div>
                </div>
            </div>
        </div>

        <!-- Allocation Breakdown -->
        <div class="section-title">🎯 Portfolio Allocation</div>
        <div class="allocation-section">
            <div class="allocation-card">
                <div style="font-weight: bold; margin-bottom: 15px; color: #374151;">🏢 Sector Allocation</div>
                ${portfolioData.allocation.sectors.map(sector => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px; padding: 5px 0; border-bottom: 1px solid #f3f4f6;">
                        <span style="font-weight: 500;">${sector.name}</span>
                        <span style="font-weight: bold; color: #2563eb;">${sector.value}%</span>
                    </div>
                `).join('')}
            </div>
            <div class="allocation-card">
                <div style="font-weight: bold; margin-bottom: 15px; color: #374151;">💼 Asset Class</div>
                ${portfolioData.allocation.assetClasses.map(asset => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px; padding: 5px 0; border-bottom: 1px solid #f3f4f6;">
                        <span style="font-weight: 500;">${asset.name}</span>
                        <span style="font-weight: bold; color: #059669;">${asset.value}%</span>
                    </div>
                    <div style="font-size: 11px; color: #6b7280; margin-bottom: 10px;">$${asset.amount.toLocaleString()}</div>
                `).join('')}
            </div>
            <div class="allocation-card">
                <div style="font-weight: bold; margin-bottom: 15px; color: #374151;">🌍 Geographic</div>
                ${portfolioData.allocation.countries.map(country => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px; padding: 5px 0; border-bottom: 1px solid #f3f4f6;">
                        <span style="font-weight: 500;">${country.name}</span>
                        <span style="font-weight: bold; color: #7c3aed;">${country.value}%</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <div style="margin-bottom: 20px; font-size: 12px;">
                <strong>${firmInfo.name}</strong> | ${firmInfo.phone} | ${firmInfo.email} | ${firmInfo.website}
            </div>
            <div style="margin-bottom: 15px; font-weight: bold;">
                ${firmInfo.license}
            </div>
            <div class="disclaimer">
                <strong>⚠️ Important Disclosures:</strong> This statement contains confidential and proprietary information. 
                Past performance does not guarantee future results. All investments involve risk, including potential loss of principal. 
                The information contained herein is for informational purposes only and should not be construed as investment advice. 
                Please consult with your financial advisor before making any investment decisions. Market values are as of market close 
                on the statement date and may not reflect current market conditions. Securities are not FDIC insured and may lose value.
            </div>
        </div>
    </div>
</body>
</html>
    `
  }

  const getPeriodText = () => {
    const endDate = new Date()
    const startDate = new Date()
    
    switch(selectedFrequency) {
      case 'monthly':
        startDate.setMonth(startDate.getMonth() - 1)
        break
      case 'quarterly':
        startDate.setMonth(startDate.getMonth() - 3)
        break
      case 'yearly':
        startDate.setFullYear(startDate.getFullYear() - 1)
        break
      default:
        startDate.setMonth(startDate.getMonth() - 1)
    }
    
    return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
  }

  const handleDownloadStatement = () => {
    const statement = generateComprehensiveStatement()
    const blob = new Blob([statement], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `portfolio-statement-${customerInfo.accountNumber}-${new Date().toISOString().split('T')[0]}.html`
    a.click()
  }

  const handleEmailStatement = () => {
    const subject = `Portfolio Statement - ${customerInfo.accountNumber}`
    const body = `Dear ${customerInfo.name},\n\nPlease find your portfolio statement attached.\n\nAccount Summary:\n• Total Portfolio Value: $${portfolioData.accountInfo.totalEquity.toLocaleString()}\n• YTD Return: +${portfolioData.performance.yearly.return}%\n• Day P&L: +$${portfolioData.performance.daily.value.toLocaleString()}\n\nBest regards,\n${firmInfo.name}\n${firmInfo.phone}`
    window.open(`mailto:${customerInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
  }

  const calculateAllocation = (value, total) => {
    return ((value / total) * 100).toFixed(1)
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-blue-600" />
            </div>
            <CardTitle className="text-2xl text-center">IBOSS Portfolio Tracker</CardTitle>
            <CardDescription className="text-center">
              Secure access to your trading portfolio
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Portfolio Tracker Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Portfolio Tracker Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="iboss-username">IBOSS Username</Label>
                <Input
                  id="iboss-username"
                  type="text"
                  placeholder="Your IBOSS trading username"
                  value={loginData.ibossUsername}
                  onChange={(e) => setLoginData({...loginData, ibossUsername: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="iboss-password">IBOSS Password</Label>
                <Input
                  id="iboss-password"
                  type="password"
                  placeholder="Your IBOSS trading password"
                  value={loginData.ibossPassword}
                  onChange={(e) => setLoginData({...loginData, ibossPassword: e.target.value})}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Connecting to IBOSS...' : 'Login'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">IBOSS Portfolio Tracker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-1" />
                Print
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownloadStatement}>
                <Download className="h-4 w-4 mr-1" />
                Statement
              </Button>
              <Button variant="outline" size="sm" onClick={handleEmailStatement}>
                <Mail className="h-4 w-4 mr-1" />
                Email
              </Button>
              <div className="flex items-center text-sm text-gray-600">
                <User className="h-4 w-4 mr-1" />
                {loginData.username}
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Account Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Equity</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.accountInfo.totalEquity.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Account: {portfolioData.accountInfo.accountNumber}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cash Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.accountInfo.cashBalance.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {calculateAllocation(portfolioData.accountInfo.cashBalance, portfolioData.accountInfo.totalEquity)}% of portfolio
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Day P&L</CardTitle>
              {portfolioData.performance.daily.value >= 0 ? 
                <TrendingUp className="h-4 w-4 text-green-600" /> : 
                <TrendingDown className="h-4 w-4 text-red-600" />
              }
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${portfolioData.performance.daily.value >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${portfolioData.performance.daily.value.toLocaleString()}
              </div>
              <p className={`text-xs ${portfolioData.performance.daily.return >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {portfolioData.performance.daily.return >= 0 ? '+' : ''}{portfolioData.performance.daily.return}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Buying Power</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.accountInfo.dayBuyingPower.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Day trading power
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Performance Period Selector */}
        <div className="mb-6 print:hidden">
          <div className="flex items-center space-x-4">
            <Label>Performance Period:</Label>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1D">Daily</SelectItem>
                <SelectItem value="1M">Monthly</SelectItem>
                <SelectItem value="MTD">MTD</SelectItem>
                <SelectItem value="3M">Quarterly</SelectItem>
                <SelectItem value="1Y">Yearly</SelectItem>
                <SelectItem value="3Y">3 Years</SelectItem>
                <SelectItem value="5Y">5 Years</SelectItem>
              </SelectContent>
            </Select>
            <Label>Frequency:</Label>
            <Select value={selectedFrequency} onValueChange={setSelectedFrequency}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
            <Label>Statement Template:</Label>
            <Select value={selectedStatementTemplate} onValueChange={setSelectedStatementTemplate}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="comprehensive">Comprehensive</SelectItem>
                <SelectItem value="summary">Summary</SelectItem>
                <SelectItem value="performance">Performance Focus</SelectItem>
                <SelectItem value="holdings">Holdings Detail</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Detailed Views */}
        <Tabs defaultValue="performance" className="space-y-4">
          <TabsList className="print:hidden">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
            <TabsTrigger value="allocation">Allocation</TabsTrigger>
            <TabsTrigger value="cashflow">Cash Flow</TabsTrigger>
            <TabsTrigger value="stress">Stress Test</TabsTrigger>
            <TabsTrigger value="statements">Statements</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
          </TabsList>

          <TabsContent value="performance">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Overview</CardTitle>
                  <CardDescription>Portfolio returns across different time periods</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={performanceChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="return" fill="#8884d8" name="Portfolio Return %" />
                      <Bar dataKey="benchmark" fill="#82ca9d" name="Benchmark %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                  <CardDescription>Key performance indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Daily Return</span>
                      <span className="text-green-600 font-semibold">+{portfolioData.performance.daily.return}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Monthly Return</span>
                      <span className="text-green-600 font-semibold">+{portfolioData.performance.monthly.return}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Month to Date</span>
                      <span className="text-green-600 font-semibold">+{portfolioData.performance.monthToDate.return}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Quarterly Return</span>
                      <span className="text-green-600 font-semibold">+{portfolioData.performance.quarterly.return}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Yearly Return</span>
                      <span className="text-green-600 font-semibold">+{portfolioData.performance.yearly.return}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">3-Year Return</span>
                      <span className="text-green-600 font-semibold">+{portfolioData.performance.threeYear.return}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">5-Year Return</span>
                      <span className="text-green-600 font-semibold">+{portfolioData.performance.fiveYear.return}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="holdings">
            <Card>
              <CardHeader>
                <CardTitle>Current Holdings</CardTitle>
                <CardDescription>Your current stock positions with performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {portfolioData.holdings.map((holding, index) => {
                    const gainLoss = (holding.currentPrice - holding.avgCost) * holding.quantity
                    const gainLossPercent = ((holding.currentPrice - holding.avgCost) / holding.avgCost) * 100
                    
                    return (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold">{holding.symbol}</h3>
                            <Badge variant="outline">{holding.quantity} shares</Badge>
                            <Badge variant="secondary">{holding.sector}</Badge>
                          </div>
                          <p className="text-sm text-gray-600">
                            Avg Cost: ${holding.avgCost} | Current: ${holding.currentPrice}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">${holding.marketValue.toLocaleString()}</div>
                          <div className={`text-sm ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {gainLoss >= 0 ? '+' : ''}${gainLoss.toFixed(2)} ({gainLossPercent.toFixed(1)}%)
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="risk">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Metrics</CardTitle>
                  <CardDescription>Modern portfolio theory risk indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Beta</span>
                      <span className="font-semibold">{portfolioData.riskMetrics.beta}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Alpha</span>
                      <span className="font-semibold text-green-600">+{portfolioData.riskMetrics.alpha}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Standard Deviation</span>
                      <span className="font-semibold">{portfolioData.riskMetrics.standardDeviation}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sharpe Ratio</span>
                      <span className="font-semibold">{portfolioData.riskMetrics.sharpeRatio}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Max Drawdown</span>
                      <span className="font-semibold text-red-600">{portfolioData.riskMetrics.maxDrawdown}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Value at Risk (95%)</span>
                      <span className="font-semibold text-red-600">${portfolioData.riskMetrics.valueAtRisk.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Volatility</span>
                      <span className="font-semibold">{portfolioData.riskMetrics.volatility}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment</CardTitle>
                  <CardDescription>Portfolio risk level and recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
                        <span className="font-medium text-yellow-800">Moderate Risk</span>
                      </div>
                      <p className="text-sm text-yellow-700 mt-2">
                        Your portfolio shows moderate risk with a beta of {portfolioData.riskMetrics.beta}, 
                        indicating higher volatility than the market.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-medium">Risk Recommendations:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Consider diversifying across more sectors</li>
                        <li>• Add defensive stocks to reduce volatility</li>
                        <li>• Monitor position sizes to manage concentration risk</li>
                        <li>• Consider adding bonds for stability</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="allocation">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="h-5 w-5 mr-2" />
                    Sector Allocation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={portfolioData.allocation.sectors}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({name, value}) => `${name}: ${value}%`}
                      >
                        {portfolioData.allocation.sectors.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    Country Allocation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {portfolioData.allocation.countries.map((country, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">{country.name}</span>
                          <span className="text-sm">{country.value}%</span>
                        </div>
                        <Progress value={country.value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Asset Class Allocation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {portfolioData.allocation.assetClasses.map((assetClass, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">{assetClass.name}</span>
                          <span className="text-sm">{assetClass.value}%</span>
                        </div>
                        <Progress value={assetClass.value} className="h-2" />
                        <p className="text-xs text-gray-500 mt-1">
                          ${assetClass.amount.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="cashflow">
            <Card>
              <CardHeader>
                <CardTitle>Projected Cash Flow</CardTitle>
                <CardDescription>Expected dividends and interest income</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={portfolioData.projectedCashFlow}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="dividends" stackId="1" stroke="#8884d8" fill="#8884d8" name="Dividends" />
                    <Area type="monotone" dataKey="interest" stackId="1" stroke="#82ca9d" fill="#82ca9d" name="Interest" />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">
                      ${portfolioData.projectedCashFlow.reduce((sum, item) => sum + item.dividends, 0)}
                    </p>
                    <p className="text-sm text-gray-600">Total Dividends (6M)</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                      ${portfolioData.projectedCashFlow.reduce((sum, item) => sum + item.interest, 0)}
                    </p>
                    <p className="text-sm text-gray-600">Total Interest (6M)</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">
                      ${portfolioData.projectedCashFlow.reduce((sum, item) => sum + item.total, 0)}
                    </p>
                    <p className="text-sm text-gray-600">Total Income (6M)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stress">
            <Card>
              <CardHeader>
                <CardTitle>Stress Test Analysis</CardTitle>
                <CardDescription>Portfolio performance under adverse market conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.values(portfolioData.stressTest).map((test, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium">{test.scenario}</h4>
                        <Badge variant="destructive">High Impact</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Impact</p>
                          <p className="text-lg font-semibold text-red-600">
                            ${test.impact.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">New Portfolio Value</p>
                          <p className="text-lg font-semibold">
                            ${test.newValue.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Stress Test Summary</h4>
                    <p className="text-sm text-blue-700">
                      Your portfolio shows resilience to market stress with manageable downside risk. 
                      Consider increasing diversification to further reduce potential losses during market downturns.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statements">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Customer Account Statements
                </CardTitle>
                <CardDescription>
                  Generate professional account statements for printing or sharing with customers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <label className="text-sm font-medium">Template:</label>
                      <Select value={selectedStatementTemplate} onValueChange={setSelectedStatementTemplate}>
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="comprehensive">Comprehensive</SelectItem>
                          <SelectItem value="summary">Summary</SelectItem>
                          <SelectItem value="performance">Performance Focus</SelectItem>
                          <SelectItem value="holdings">Holdings Detail</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <label className="text-sm font-medium">Period:</label>
                      <Select value={selectedFrequency} onValueChange={setSelectedFrequency}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="quarterly">Quarterly</SelectItem>
                          <SelectItem value="yearly">Yearly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button onClick={handlePrint} className="flex items-center">
                      <Printer className="h-4 w-4 mr-1" />
                      Print Statement
                    </Button>
                    <Button onClick={handleDownloadStatement} variant="outline" className="flex items-center">
                      <Download className="h-4 w-4 mr-1" />
                      Download HTML
                    </Button>
                    <Button onClick={handleEmailStatement} variant="outline" className="flex items-center">
                      <Mail className="h-4 w-4 mr-1" />
                      Email Customer
                    </Button>
                    <Button variant="outline" className="flex items-center">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share Link
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Statement Features</h4>
                      <div className="space-y-2 text-sm">
                        <div>✅ Professional branding and layout</div>
                        <div>✅ Complete account summary</div>
                        <div>✅ Detailed holdings with P&L</div>
                        <div>✅ Performance analytics</div>
                        <div>✅ Risk metrics and allocation</div>
                        <div>✅ Regulatory disclaimers</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Customization Options</h4>
                      <div className="space-y-2 text-sm">
                        <div>🎨 Custom firm branding</div>
                        <div>📧 Email integration</div>
                        <div>🖨️ Print-optimized layout</div>
                        <div>🔒 Security watermarks</div>
                        <div>📊 Multiple template styles</div>
                        <div>📅 Flexible reporting periods</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Detailed account data from IBOSS</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Account Number</Label>
                    <div className="p-2 bg-gray-50 rounded">{portfolioData.accountInfo.accountNumber}</div>
                  </div>
                  <div className="space-y-2">
                    <Label>Account Type</Label>
                    <div className="p-2 bg-gray-50 rounded">{portfolioData.accountInfo.accountType}</div>
                  </div>
                  <div className="space-y-2">
                    <Label>Long Market Value</Label>
                    <div className="p-2 bg-gray-50 rounded">${portfolioData.accountInfo.longMarketValue.toLocaleString()}</div>
                  </div>
                  <div className="space-y-2">
                    <Label>Short Market Value</Label>
                    <div className="p-2 bg-gray-50 rounded">${portfolioData.accountInfo.shortMarketValue.toLocaleString()}</div>
                  </div>
                  <div className="space-y-2">
                    <Label>Overnight Buying Power</Label>
                    <div className="p-2 bg-gray-50 rounded">${portfolioData.accountInfo.overnightBuyingPower.toLocaleString()}</div>
                  </div>
                  <div className="space-y-2">
                    <Label>Margin Used</Label>
                    <div className="p-2 bg-gray-50 rounded">${portfolioData.accountInfo.marginUsed.toLocaleString()}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default App
