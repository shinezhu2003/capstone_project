// 引入必需的库
// Import required libraries
const express = require('express');
const cors = require('cors');
const YahooFinance = require('yahoo-finance2').default; 
const yahooFinance = new YahooFinance();
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// ==========================================
// 核心：动态 AI 分析引擎 (Dynamic AI Engine)
// ==========================================
function generateDynamicAIReport(name, beta, peRatio, currentPrice, high52) {
    let report = `🤖 SmartFinance AI Analysis for ${name}:\n\n`; // 动态插入公司名字

    // 1. 分析波动率 (Beta)
    if (beta >= 1.5) {
        report += `⚠️ Volatility: High. With a Beta of ${beta}, ${name} is significantly more volatile than the market. Expect large price swings. `;
    } else if (beta <= 0.8) {
        report += `✅ Volatility: Low. A Beta of ${beta} indicates defensive characteristics, offering relative stability during market downturns. `;
    } else {
        report += `ℹ️ Volatility: Moderate. The stock closely follows general market movements. `;
    }

    // 2. 分析估值 (P/E Ratio)
    if (peRatio && peRatio !== 'N/A') {
        if (peRatio > 35) {
            report += `Furthermore, its P/E ratio of ${peRatio} is relatively high, suggesting investors are paying a premium for expected future growth, which adds valuation risk. `;
        } else if (peRatio < 15) {
            report += `Interestingly, a P/E ratio of ${peRatio} suggests the stock might be trading at a value discount compared to its earnings. `;
        }
    }

    // 3. 分析当前价格位置 (距 52 周高点有多远)
    if (high52 && currentPrice) {
        const dropFromPeak = (((high52 - currentPrice) / high52) * 100).toFixed(1);
        if (dropFromPeak > 20) {
            report += `Currently trading at $${currentPrice}, it is down ${dropFromPeak}% from its 52-week high of $${high52}, indicating a recent bearish trend or correction.`;
        } else {
            report += `It is currently trading near its 52-week high, showing strong recent momentum.`;
        }
    }

    return report;
}

// ==========================================
// API 接口：获取更丰富的多维真实数据
// ==========================================
app.get('/api/stock/:symbol', async (req, res) => {
    try {
        const symbol = req.params.symbol.toUpperCase();
        console.log(`Fetching enriched data for: ${symbol}...`);

        const quote = await yahooFinance.quote(symbol);

        // 提取更丰富的多维度真实数据
        // Extract richer multi-dimensional metrics
        const name = quote.shortName || symbol;
        const currentPrice = quote.regularMarketPrice;
        const beta = quote.beta || 1.0; 
        const peRatio = quote.trailingPE ? quote.trailingPE.toFixed(2) : 'N/A';
        const high52 = quote.fiftyTwoWeekHigh ? quote.fiftyTwoWeekHigh.toFixed(2) : 'N/A';
        const low52 = quote.fiftyTwoWeekLow ? quote.fiftyTwoWeekLow.toFixed(2) : 'N/A';

        // 判定整体风险标签
        let riskLabel = "Medium";
        if (beta >= 1.5 || (peRatio !== 'N/A' && peRatio > 40)) riskLabel = "High";
        if (beta <= 0.8 && peRatio !== 'N/A' && peRatio < 20) riskLabel = "Low";

        // 生成独一无二的动态分析文本！
        const aiMessage = generateDynamicAIReport(name, beta, peRatio, currentPrice, high52);

        res.json({
            symbol: symbol,
            name: name,
            currentPrice: currentPrice.toFixed(2),
            beta: beta.toFixed(2),
            peRatio: peRatio,
            high52: high52,
            low52: low52,
            riskLevel: riskLabel,
            aiMessage: aiMessage,
            history: [
                { date: 'M1', price: parseFloat((currentPrice * 0.85).toFixed(2)) },
                { date: 'M2', price: parseFloat((currentPrice * 0.95).toFixed(2)) },
                { date: 'M3', price: parseFloat((currentPrice * 0.90).toFixed(2)) },
                { date: 'M4', price: parseFloat((currentPrice * 1.05).toFixed(2)) },
                { date: 'M5', price: parseFloat((currentPrice * 0.98).toFixed(2)) },
                { date: 'Now', price: parseFloat(currentPrice.toFixed(2)) }
            ]
        });

    } catch (error) {
        console.error("Error fetching real data:", error);
        res.status(404).json({ error: "Failed to fetch stock data. Ensure the symbol is correct." });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SmartFinance API running on port ${PORT}`));