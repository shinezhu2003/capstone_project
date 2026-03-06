// 引入必需的库
// Import required libraries
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 开启跨域允许前端访问
// Enable cross-domain access for frontend
app.use(cors());

// 允许接收 JSON 格式的数据
// Allow parsing JSON formatted data
app.use(express.json());

// 根目录测试接口
// Root directory test endpoint
app.get('/', (req, res) => {
    res.send('SmartFinance API is running successfully! 🚀');
});

// ==========================================
// 新增：股票数据模拟接口 (包含历史图表数据)
// New: Stock data mock API endpoint (with history for charts)
// ==========================================
app.get('/api/stock/:symbol', (req, res) => {
    // 获取网址里传来的股票代码，并自动转换成大写
    // Get the stock symbol from URL parameters and convert to uppercase
    const symbol = req.params.symbol.toUpperCase();

    // 模拟返回一份 JSON 格式的股票风险数据与历史走势
    // Return a mocked JSON object containing stock risk data and historical prices
    res.json({
        symbol: symbol,
        currentPrice: 150.25,
        riskLevel: "High",
        volatility: "2.8%",
        beta: 1.5,
        aiMessage: "This stock shows high volatility compared to the market average. / 相比市场平均水平，该股票波动性较高。",
        // 新增：模拟过去 6 个月的价格走势用于图表渲染
        // New: Mock past 6 months price trend for chart rendering
        history: [
            { date: 'Jan', price: 120 },
            { date: 'Feb', price: 135 },
            { date: 'Mar', price: 125 },
            { date: 'Apr', price: 145 },
            { date: 'May', price: 140 },
            { date: 'Jun', price: 150.25 }
        ]
    });
}); //注意括号别漏

// 监听 5000 端口
// Listen on port 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});