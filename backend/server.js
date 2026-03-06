// 引入必需的库
// Import required libraries
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// ==========================================
// 1. 模拟的股票数据库 (Mock Database)
// ==========================================
const stockDatabase = {
    'AAPL': { price: 150.25, beta: 1.1, vol: 1.8, history: [{ date: 'Jan', price: 120 }, { date: 'Mar', price: 135 }, { date: 'Jun', price: 150.25 }] },
    'TSLA': { price: 205.10, beta: 2.1, vol: 4.5, history: [{ date: 'Jan', price: 180 }, { date: 'Mar', price: 150 }, { date: 'Jun', price: 205.10 }] },
    'KO':   { price: 60.50,  beta: 0.6, vol: 1.1, history: [{ date: 'Jan', price: 58 }, { date: 'Mar', price: 59 }, { date: 'Jun', price: 60.50 }] }
};

// ==========================================
// 2. 核心：基于规则的 AI 分析引擎！ (Rule-based AI Engine)
// ==========================================
function generateAIReport(beta, volatility) {
    if (beta >= 1.5 || volatility >= 3.0) {
        return {
            level: "High",
            message: "⚠️ WARNING: This asset is highly volatile. Significant price swings are expected. Not suitable for conservative portfolios. / ⚠️ 警告：该资产波动剧烈，预期会有大幅价格震荡，不适合保守型投资者。"
        };
    } else if (beta <= 0.8 && volatility <= 1.5) {
        return {
            level: "Low",
            message: "✅ SAFE: This is a defensive stock with low volatility. Good for long-term stability. / ✅ 安全：这只是一只低波动的防守型股票，适合追求长期稳定的投资者。"
        };
    } else {
        return {
            level: "Medium",
            message: "ℹ️ MODERATE: This stock follows general market trends with average risk. / ℹ️ 适中：该股票波动与大盘基本一致，风险中等。"
        };
    }
}

// ==========================================
// 3. API 接口：接收请求 -> 处理逻辑 -> 返回结果
// ==========================================
app.get('/api/stock/:symbol', (req, res) => {
    const symbol = req.params.symbol.toUpperCase();
    const stock = stockDatabase[symbol];

    // 容错处理：如果搜不到这只股票
    if (!stock) {
        return res.status(404).json({ error: "Stock not found. Try AAPL, TSLA, or KO. / 找不到该股票，请尝试输入 AAPL, TSLA 或 KO。" });
    }

    // 调用我们的 AI 引擎生成分析报告！
    // Call our AI engine to generate the analysis report!
    const aiAnalysis = generateAIReport(stock.beta, stock.vol);

    res.json({
        symbol: symbol,
        currentPrice: stock.price,
        beta: stock.beta,
        volatility: stock.vol + "%",
        riskLevel: aiAnalysis.level,
        aiMessage: aiAnalysis.message,
        history: stock.history
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SmartFinance AI Backend running on port ${PORT}`));