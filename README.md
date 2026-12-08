# Smart Business Analytics – Built to Solve Real Business Challenges

## 🚀 Overview
🚀 **Smart Business Analytics – Built to Solve Real Business Challenges** is an AI-powered business intelligence platform designed to help Small and Medium Enterprises (SMEs) make smarter, faster, and data-driven business decisions. 📊💡

💻 The project combines the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** with Python-based Machine Learning to transform business data into meaningful insights. It provides interactive dashboards, sales forecasting, inventory analysis, anomaly detection, and intelligent business recommendations. 🤖📈

🎯 The platform aims to simplify business operations, reduce manual effort, improve inventory management, and enhance overall business performance. It supports data integration through CSV files, Google Sheets, and REST APIs, making business data management more flexible and efficient. 📦⚡
## ✨ Features
🔐 Secure Authentication and Role-Based Access
📊 Interactive Business Analytics Dashboard
🤖 AI-Powered Business Intelligence
📈 Sales Forecasting and Predictive Analytics
📦 Inventory Analysis and Stock Optimization
🔍 Anomaly Detection for Unusual Business Patterns
💡 Intelligent Business Recommendations
📁 Business Data Integration through CSV, Google Sheets, and REST APIs
📉 Data Visualization and Performance Monitoring
🎯 Data-Driven Decision Support System

## 🛠️ Tech Stack
### Backend
- Node.js + Express.js
- MongoDB
- JWT Authentication

### ML Service
- Python + Flask
- XGBoost, Random Forest
- Scikit-learn, Pandas

### Frontend
React.js
HTML5
CSS3
JavaScript
Interactive Data Visualization

###🎯 Project Objectives

Transform raw business data into actionable insights.
Improve sales forecasting and business planning.
Optimize inventory and stock management.
Reduce manual data analysis and reporting efforts.
Support smarter and faster business decisions.
Provide affordable and scalable analytics solutions for SMEs.

##💼 Applications

- Retail and Small Businesses
- E-commerce Platforms
- Inventory and Supply Chain Management
- Sales and Business Performance Analysis
- Small and Medium Enterprises (SMEs)

  ##🌟 Key Benefits

-Improved Business Decision-Making
-Enhanced Operational Efficiency
-Reduced Manual Effort
-Better Inventory Management
-Intelligent Predictive Insights
-Scalable and User-Friendly Analytics

###🔮 Future Scope

-Real-Time Business Data Monitoring
-Deep Learning-Based Predictions
-Natural Language Business Queries
-Automated Business Report Generation
-ERP and CRM System Integration
-Advanced AI-Powered Decision Support

## 📁 Project Structure


```text
PRISMORA/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── analyticsController.js
│   │   ├── alertController.js
│   │   ├── insightsController.js
│   │   ├── uploadController.js
│   │   ├── reportsController.js
│   │   ├── profileController.js
│   │   ├── activityController.js
│   │   └── chatController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── validateMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Sales.js
│   │   ├── Product.js
│   │   ├── Customer.js
│   │   ├── Alert.js
│   │   ├── Insight.js
│   │   ├── AnalyticsSummary.js
│   │   └── ActivityLog.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── analyticsRoutes.js
│   │   ├── alertRoutes.js
│   │   ├── uploadRoutes.js
│   │   ├── reportRoutes.js
│   │   ├── insightsRoutes.js
│   │   ├── profileRoutes.js
│   │   ├── activityRoutes.js
│   │   └── chatRoutes.js
│   │
│   ├── services/
│   │   ├── aiService.js
│   │   ├── mlService.js
│   │   ├── chatService.js
│   │   ├── alertService.js
│   │   ├── reportService.js
│   │   ├── pdfReportService.js
│   │   └── activityService.js
│   │
│   ├── sockets/
│   │   └── realtimeSocket.js
│   │
│   ├── utils/
│   │   ├── csvParser.js
│   │   ├── dataCleaner.js
│   │   └── logger.js
│   │
│   ├── uploads/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── ml-service/
│   ├── api/
│   │   ├── routes.py
│   │   └── __init__.py
│   │
│   ├── data/
│   │   └── ecommerce_data.csv
│   │
│   ├── insights/
│   │   └── insight_generator.py
│   │
│   ├── models/
│   │   ├── sales_model.pkl
│   │   ├── anomaly_model.pkl
│   │   └── churn_model.pkl
│   │
│   ├── services/
│   │   ├── sales_service.py
│   │   ├── anomaly_service.py
│   │   ├── churn_service.py
│   │   └── recommendation_service.py
│   │
│   ├── training/
│   │   ├── train_sales.py
│   │   ├── train_anomaly.py
│   │   ├── train_churn.py
│   │   └── generate_dataset.py
│   │
│   ├── app.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── dashboard/
│   │   │   ├── sales-analytics/
│   │   │   ├── customer-analytics/
│   │   │   ├── ai-insights/
│   │   │   ├── ai-chat/
│   │   │   ├── alerts/
│   │   │   ├── reports/
│   │   │   ├── upload-data/
│   │   │   ├── profile/
│   │   │   ├── activity/
│   │   │   ├── team/
│   │   │   ├── settings/
│   │   │   ├── auth/
│   │   │   └── home/
│   │   │
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── charts/
│   │   │   ├── cards/
│   │   │   ├── home/
│   │   │   ├── layout/
│   │   │   ├── tables/
│   │   │   └── ui/
│   │   │
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── animations/
│   │   ├── App.jsx
│   │   ├── routes.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── README.md
│   └── .env
│
├── docker-compose.yml
├── README.md
└── .gitignore
```
## 📸 Project Screenshots
<img width="1313" height="635" alt="image" src="https://github.com/user-attachments/assets/fd6bc7d3-b520-483d-8140-566f83822fbb" />

<img width="1306" height="626" alt="image" src="https://github.com/user-attachments/assets/efdad9ee-fbb6-4359-acbf-9a4a4cc2227f" />

<img width="1322" height="619" alt="image" src="https://github.com/user-attachments/assets/46936bc2-84c7-4ee7-9d33-4701f8ea741e" />

<img width="1323" height="637" alt="image" src="https://github.com/user-attachments/assets/e7af66df-5faa-4831-af0b-727a59a200a0" />

<img width="1299" height="621" alt="image" src="https://github.com/user-attachments/assets/b87b921a-5a1e-4d64-bf21-1a10e79049f6" />







