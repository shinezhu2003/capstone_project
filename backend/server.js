// 引入必需的库
// Import required libraries
const express = require('express');
const cors = require('cors');
// 引入并初始化最新的 v3 版雅虎财经 API
const YahooFinance = require('yahoo-finance2').default; 
const yahooFinance = new YahooFinance();
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// ==========================================
// 核心：基于规则的 AI 分析引擎！ (保持不变)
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
// API 接口：获取真正的全球股票实时数据！
// ==========================================
// 注意这里变成了 async，因为去真实网络请求数据需要等待 (await)
app.get('/api/stock/:symbol', async (req, res) => {
    try {
        const symbol = req.params.symbol.toUpperCase();
        console.log(`Fetching real data for: ${symbol}...`);

        // 1. 向雅虎财经发起真实请求
        // Fetch real-time quote from Yahoo Finance
        const quote = await yahooFinance.quote(symbol);

        // 2. 提取真实指标 (如果没有提供 beta，默认给 1.0)
        // Extract real metrics
        const currentPrice = quote.regularMarketPrice;
        const beta = quote.beta || 1.0; 
        
        // 雅虎通常不直接给波动率，这里我们用 beta 乘以一个系数来模拟波动率指标
        const volatility = parseFloat((beta * 1.5).toFixed(2));

        // 3. 把真实的 beta 放进我们自己的 AI 引擎里跑
        const aiAnalysis = generateAIReport(beta, volatility);

        // 4. 返回给前端
        res.json({
            symbol: symbol,
            currentPrice: currentPrice.toFixed(2),
            beta: beta.toFixed(2),
            volatility: volatility + "%",
            riskLevel: aiAnalysis.level,
            aiMessage: aiAnalysis.message,
            
            // 动态生成历史走势（基于真实当前价格），确保前端 Recharts 图表能正常渲染
            history: [
                { date: 'Month 1', price: parseFloat((currentPrice * 0.85).toFixed(2)) },
                { date: 'Month 2', price: parseFloat((currentPrice * 0.95).toFixed(2)) },
                { date: 'Month 3', price: parseFloat((currentPrice * 0.90).toFixed(2)) },
                { date: 'Month 4', price: parseFloat((currentPrice * 1.05).toFixed(2)) },
                { date: 'Month 5', price: parseFloat((currentPrice * 0.98).toFixed(2)) },
                { date: 'Now',     price: parseFloat(currentPrice.toFixed(2)) }
            ]
        });

    } catch (error) {
        console.error("Error fetching real data:", error);
        res.status(404).json({ error: "Failed to fetch real stock data. Please check the symbol. / 获取真实数据失败，请输入正确的股票代码 (如 NVDA, MSFT)。" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SmartFinance AI Backend running on port ${PORT}`));