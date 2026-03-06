import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [symbol, setSymbol] = useState('');
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false); // 新增：加载动画状态

  const handleSearch = async () => {
    if (!symbol) return;
    setLoading(true); // 开始加载
    try {
      const response = await fetch(`http://localhost:5000/api/stock/${symbol}`);
      const data = await response.json();
      setStockData(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false); // 结束加载
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center font-sans">
      <h1 className="text-4xl font-extrabold text-blue-700 mb-2">SmartFinance AI Dashboard</h1>
      <p className="text-gray-500 mb-8">Professional Risk Analysis & Market Insights</p>

      {/* 搜索栏 */}
      <div className="flex gap-4 mb-8 w-full max-w-2xl">
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          placeholder="Search global stocks (e.g., NVDA, AAPL, TSLA)..."
          className="flex-1 px-5 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg uppercase"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 text-white font-bold px-8 py-3 rounded-xl shadow-md hover:bg-blue-700 transition disabled:bg-blue-300"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      {/* 错误提示框 */}
      {stockData && stockData.error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg font-bold">
          {stockData.error}
        </div>
      )}

      {/* 核心数据展示面板 */}
      {stockData && !stockData.error && (
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-4xl">
          
          {/* 头部：公司名称与价格 */}
          <div className="flex justify-between items-end border-b pb-4 mb-6">
            <div>
              <h2 className="text-4xl font-bold text-gray-800">{stockData.symbol}</h2>
              <h3 className="text-xl text-gray-500 mt-1">{stockData.name}</h3>
            </div>
            <div className="text-right">
              <span className="text-4xl font-extrabold text-green-600">${stockData.currentPrice}</span>
              <p className="text-sm text-gray-400 font-bold mt-1 tracking-wider uppercase">Risk: {stockData.riskLevel}</p>
            </div>
          </div>

          {/* 数据网格 (Grid)：展示丰富指标 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-center">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Beta (Volatility)</p>
              <p className="text-2xl font-bold text-gray-800">{stockData.beta}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-center">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">P/E Ratio</p>
              <p className="text-2xl font-bold text-gray-800">{stockData.peRatio}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-center">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">52-Wk High</p>
              <p className="text-2xl font-bold text-gray-800">${stockData.high52}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-center">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">52-Wk Low</p>
              <p className="text-2xl font-bold text-gray-800">${stockData.low52}</p>
            </div>
          </div>
          
          {/* 动态 AI 分析报告区块 */}
          <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500 mb-8">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center">
              <span className="text-xl mr-2">🤖</span> AI Risk Assessment
            </h4>
            {/* 保留文本中的换行符 */}
            <p className="text-blue-900 leading-relaxed whitespace-pre-line">
              {stockData.aiMessage}
            </p>
          </div>

          {/* 走势图表 */}
          <div className="h-64 w-full">
            <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-4 text-center">
              Simulated 6-Month Trend
            </h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stockData.history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                <YAxis domain={['dataMin - 5', 'dataMax + 5']} stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '8px', borderColor: '#e5e7eb' }} />
                <Line type="monotone" dataKey="price" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}
    </div>
  );
}

export default App;