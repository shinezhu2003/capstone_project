Here is the updated, full English version of your README.md. It incorporates the new features (Predictive Analytics, PDF Export) and the updated backend configuration (Port 5001).

SmartFinance AI 📈
Empowering Gen Z to invest smarter by translating complex risk metrics into plain English.

Welcome to the SmartFinance AI Capstone Project repository! This application is designed to tackle the financial literacy gap among young retail investors by providing automated, easy-to-understand risk assessments and predictive insights for global stocks.

✨ Core Features
🔍 Stock Search: Look up real-time and historical data for global stocks.

📊 Interactive Charting: Visualize price trends with clean charts and 1D, 7D, or 1M timeframe toggles.

📉 Predictive Analytics: Future price trends visualized using linear regression algorithms (displayed as dashed lines).

📄 PDF Report Export: Generate and download professional investment reports containing AI insights and high-fidelity charts.

🚦 Risk Traffic Lights: Instantly identify if a stock is low, medium, or high risk based on market volatility.

🤖 AI Insights: Automatically translates intimidating metrics like Beta and P/E ratio into human-readable warnings and noteworthy trends.

🧠 Algorithm Details: Predictive Logic
The application implements a Linear Regression algorithm in the backend to provide users with data-driven foresight.

Methodology: The system analyzes the last 10-30 historical data points within the selected timeframe to project the next 5 intervals.

Visualization: To ensure clarity and maintain institutional-grade standards, historical data is rendered as a solid line, while the AI forecast is plotted as a dashed line.

🛠️ Tech Stack
This project uses a modern JavaScript Full-Stack architecture:

Frontend: React (powered by Vite), Tailwind CSS, Recharts (data visualization), Lucide-React (icons), jsPDF, and html2canvas (PDF generation).

Backend: Node.js, Express.js, CORS, dotenv.

Data Provider: Yahoo Finance API.

📂 Project Structure
Plaintext
SmartFinance_Capstone/
├── frontend/      # React UI, components, and report export logic
├── backend/       # Node.js server, API routes, and predictive algorithms
├── .gitignore     # Security and dependency exclusion
└── README.md      # Project documentation
🚀 Getting Started (Local Development)
1. Clone the Repository
Bash
git clone https://github.com/FanYi-Wu/capstone.git
cd capstone
2. Setup Backend
Bash
cd backend
npm install
node server.js
# The server will run on http://localhost:5001
Note: Port 5001 is used to avoid common system service conflicts (e.g., AirPlay on macOS).

3. Setup Frontend
Open a new terminal window:

Bash
cd frontend
npm install
# Install additional dependencies for PDF export
npm install jspdf html2canvas
npm run dev
# The React app will run on http://localhost:5173

🔧 Troubleshooting
Backend Port Conflict (macOS): If you cannot start the server on Port 5000, we have defaulted the app to Port 5001 to avoid conflicts with macOS AirPlay services。

Missing Dependencies: If the PDF export button fails or charts do not render correctly, ensure you have run npm install jspdf html2canvas in the frontend folder.

👥 Team Members
Project Manager: Yifan Wu

Frontend Developers: Xingyu Ren, Yuesi Wang

Backend Developers: Jian Zhu, Yilang Huang

Developed for the 2026 Capstone Project.
