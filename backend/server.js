const express = require('express');
const cors = require('cors');
const YahooFinance = require('yahoo-finance2').default;
const yahooFinance = new YahooFinance();
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// 线性回归预测 - 标签优化为 Forecast
function predictTrend(data, steps = 5) {
    const n = data.length;
    if (n < 2) return [];
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (let i = 0; i < n; i++) {
        sumX += i; sumY += data[i].price;
        sumXY += i * data[i].price; sumX2 += i * i;
    }
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    const predictions = [];
    for (let i = 1; i <= steps; i++) {
        predictions.push({
            date: `Forecast ${i}`,
            predictedPrice: parseFloat((slope * (n + i - 1) + intercept).toFixed(2))
        });
    }
    return predictions;
}

// 详细分析逻辑 - 添加标记以便前端加粗
function generateDetailedReport(name, beta, peRatio, currentPrice, high52) {
    let report = `🤖 SmartFinance AI Analysis for ${name}:\n\n`;
    if (beta >= 1.5) report += `⚠️ **Volatility: High**. With a **Beta of ${beta}**, it moves more than the market. `;
    else if (beta <= 0.8) report += `✅ **Volatility: Low**. A **Beta of ${beta}** indicates stability. `;
    else report += `ℹ️ **Volatility: Moderate**. Following market trends. `;

    if (peRatio && peRatio !== 'N/A') {
        report += `Its **P/E ratio of ${peRatio}** is noteworthy. `;
    }

    if (high52 && currentPrice) {
        const drop = (((high52 - currentPrice) / high52) * 100).toFixed(1);
        if (drop > 20) report += `Currently **down ${drop}%** from its peak, showing a **bearish trend**.`;
        else report += `Trading near its **52-week high**, showing **strong momentum**.`;
    }
    return report;
}

app.get('/api/stock/:symbol', async (req, res) => {
    try {
        const symbol = req.params.symbol.toUpperCase();
        const range = req.query.range || '7D';
        const quote = await yahooFinance.quote(symbol);

        let period1 = new Date();
        let interval = '1d';
        if (range === '1D') { period1.setDate(period1.getDate() - 1); interval = '15m'; }
        else if (range === '1M') { period1.setMonth(period1.getMonth() - 1); }
        else { period1.setDate(period1.getDate() - 7); }

        const chartData = await yahooFinance.chart(symbol, { period1, interval });
        const history = chartData.quotes
            .filter(q => q && q.close != null)
            .map(q => ({
                date: new Date(q.date).toLocaleTimeString('en-US',
                    range === '1D' ? { hour: '2-digit', minute: '2-digit', hour12: false } : { month: 'short', day: 'numeric' }),
                price: parseFloat(q.close.toFixed(2))
            }));

        const aiMessage = generateDetailedReport(quote.shortName || symbol, quote.beta, quote.trailingPE, quote.regularMarketPrice, quote.fiftyTwoWeekHigh);

        res.json({
            symbol,
            name: quote.shortName || symbol,
            currentPrice: quote.regularMarketPrice.toFixed(2),
            changePercent: quote.regularMarketChangePercent?.toFixed(2) || '0.0',
            beta: (quote.beta || 1.0).toFixed(2),
            peRatio: quote.trailingPE ? quote.trailingPE.toFixed(2) : 'N/A',
            high52: quote.fiftyTwoWeekHigh || 'N/A',
            low52: quote.fiftyTwoWeekLow || 'N/A',
            riskLevel: (quote.beta || 1.0) > 1.2 ? "High" : "Medium",
            aiMessage,
            history,
            predictions: predictTrend(history, 5)
        });
    } catch (e) { res.status(404).json({ error: "Failed" }); }
});

const PORT = 5001;
app.listen(PORT, () => console.log(`SmartFinance API running on port ${PORT}`));