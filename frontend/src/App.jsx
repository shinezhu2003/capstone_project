<<<<<<< HEAD
import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, Sparkles, TrendingUp, BarChart2, Activity, ArrowUpRight, DollarSign, Clock } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
=======
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, Sparkles, TrendingUp, BarChart2, Activity, ArrowUpRight, DollarSign } from 'lucide-react';
>>>>>>> 73aa21fa369f8d120bafef8a50d53ef1a2183173

function App() {
  const [symbol, setSymbol] = useState('');
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
<<<<<<< HEAD
  const [range, setRange] = useState('7D');
  const [lastUpdate, setLastUpdate] = useState(null);
  const reportRef = useRef(null);

  useEffect(() => {
    let timer;
    if (stockData?.symbol) {
      timer = setInterval(() => fetchData(stockData.symbol, range, true), 10000);
=======

  const handleSearch = async (e) => {
    e.preventDefault(); 
    if (!symbol) return;
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/stock/${symbol}`);
      const data = await response.json();
      setStockData(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
>>>>>>> 73aa21fa369f8d120bafef8a50d53ef1a2183173
    }
    return () => clearInterval(timer);
  }, [stockData?.symbol, range]);

  const fetchData = async (s, r = '7D', silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch(`http://localhost:5001/api/stock/${s}?range=${r}`);
      const data = await res.json();
      const combined = [
        ...data.history.map(h => ({ ...h, type: 'history' })),
        ...data.predictions.map(p => ({ ...p, type: 'prediction' }))
      ];
      setStockData({ ...data, combinedData: combined });
      setLastUpdate(new Date().toLocaleTimeString());
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  // PDF 导出
  const generatePDF = async () => {
    const element = reportRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${stockData.symbol}_AI_Report.pdf`);
  };

  // 辅助函数：将标记文本转换为带加粗的 HTML
  const renderBoldText = (text) => {
    return text.split(/(\*\*.*?\*\*)/).map((part, i) =>
      part.startsWith('**') && part.endsWith('**')
        ? <span key={i} className="font-bold text-white border-b border-gray-600">{part.slice(2, -2)}</span>
        : part
    );
  };

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-[#fafafa] text-[#111827] pb-12 antialiased">
      <header className="h-16 border-b bg-white/80 sticky top-0 z-50 px-6 flex items-center justify-between font-bold backdrop-blur-md">
        <div className="flex items-center gap-2"><TrendingUp className="h-5 w-5" /> SmartFinance.ai</div>
        {lastUpdate && <div className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full"><Clock className="h-3 w-3 inline mr-1" /> UPDATED: {lastUpdate}</div>}
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-5xl font-black mb-8 tracking-tighter">Decode the market with AI.</h1>
          <form onSubmit={(e) => { e.preventDefault(); fetchData(symbol, range); }} className="w-full max-w-2xl relative group">
            <input type="text" value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="Search Ticker..."
              className="w-full pl-6 pr-32 py-4 border-2 border-gray-100 rounded-2xl font-bold uppercase focus:border-black transition-all outline-none" />
            <button type="submit" className="absolute right-2 top-2 bottom-2 px-6 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors">Analyze</button>
          </form>
        </div>

        {stockData && (
          <div ref={reportRef} className="p-2 bg-[#fafafa]">
            <div className="grid grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="col-span-12 flex justify-between items-end mb-4">
                {/* 间距优化：添加了 mt-2 */}
                <div><h2 className="text-6xl font-black tracking-tighter mt-2">{stockData.symbol}</h2><p className="text-xl text-gray-400 font-bold ml-1">{stockData.name}</p></div>
                <div className="text-right">
                  <span className="text-6xl font-black tracking-tighter">${stockData.currentPrice}</span>
                  <div className={`font-black text-xl ${parseFloat(stockData.changePercent) >= 0 ? 'text-green-500' : 'text-red-500'}`}>{stockData.changePercent}%</div>
                </div>
              </div>

              {[ {l:"BETA", v:stockData.beta}, {l:"P/E", v:stockData.peRatio}, {l:"52W HIGH", v:`$${stockData.high52}`}, {l:"52W LOW", v:`$${stockData.low52}`} ].map((s, i) => (
                <div key={i} className="col-span-3 bg-white p-7 rounded-[2rem] border-2 border-gray-50 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-xs font-black text-gray-400 mb-2 tracking-widest uppercase">{s.l}</p><p className="text-4xl font-black">{s.v}</p>
                </div>
              ))}

              <div className="col-span-8 bg-white p-8 rounded-[2rem] border-2 border-gray-50 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                   <div className="flex bg-gray-100 p-1 rounded-xl">
                    {['1D', '7D', '1M'].map(r => (
                      <button key={r} onClick={() => {setRange(r); fetchData(stockData.symbol, r);}}
                        className={`px-6 py-2 text-xs font-black rounded-lg transition-all ${range === r ? 'bg-white shadow-md text-black' : 'text-gray-400'}`}>{r}</button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2"><span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span><span className="text-xs font-bold text-green-500 uppercase tracking-tighter">Live + Predictive</span></div>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stockData.combinedData} margin={{left:-20}}>
                      <XAxis dataKey="date" fontSize={10} fontBold="bold" stroke="#9ca3af" axisLine={false} tickLine={false} />
                      <YAxis domain={['auto', 'auto']} fontSize={10} stroke="#9ca3af" axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <Area type="monotone" dataKey="price" stroke="#000" fill="#000" fillOpacity={0.03} strokeWidth={4} connectNulls activeDot={{ r: 6, fill: '#000' }} />
                      <Area type="monotone" dataKey="predictedPrice" stroke="#000" strokeDasharray="8 8" fill="none" strokeWidth={4} connectNulls />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="col-span-4 bg-black text-white p-9 rounded-[2rem] flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 blur-3xl rounded-full group-hover:bg-white/10 transition-all duration-700"></div>
                <div className="z-10">
                  <div className="flex items-center gap-2 mb-8"><Sparkles className="h-6 w-6 text-yellow-400" /><h3 className="text-xl font-bold tracking-tight">AI INSIGHT</h3></div>
                  {/* 使用辅助函数加粗关键词 */}
                  <p className="text-gray-400 text-sm font-medium leading-loose whitespace-pre-line tracking-wide">
                    {renderBoldText(stockData.aiMessage)}
                  </p>
                </div>
                <button onClick={generatePDF} className="mt-10 w-full py-4 bg-white text-black font-black rounded-2xl z-10 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl">GENERATE REPORT</button>
              </div>
            </div>
=======
    // 最外层：极浅的科技灰背景，全局使用抗锯齿字体
    <div className="min-h-screen bg-[#fafafa] text-[#111827] font-sans antialiased selection:bg-black selection:text-white pb-12">
      
      {/* ================= 极简顶部导航栏 ================= */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-black p-1.5 rounded-md">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">SmartFinance<span className="text-gray-400 font-normal">.ai</span></span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500 hover:text-black cursor-pointer transition-colors">Documentation</span>
            <span className="text-sm font-medium text-gray-500 hover:text-black cursor-pointer transition-colors">API</span>
            <div className="h-8 w-8 rounded-full bg-gray-200 border border-gray-300"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-10">
        
        {/* ================= 居中高级搜索区域 ================= */}
        <div className="flex flex-col items-center justify-center mb-12 mt-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-center mb-6 text-balance">
            Decode the market with <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500">
              institutional-grade AI.
            </span>
          </h1>
          
          <form onSubmit={handleSearch} className="w-full max-w-2xl relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-black transition-colors" />
            </div>
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="Enter ticker (e.g. AAPL, NVDA)..."
              className="w-full pl-12 pr-32 py-4 bg-white border border-gray-200 rounded-2xl text-lg shadow-sm focus:outline-none focus:ring-4 focus:ring-gray-100 focus:border-gray-300 transition-all uppercase placeholder:normal-case placeholder:text-gray-400 font-medium"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute inset-y-2 right-2 px-6 bg-black text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? 'Analyzing...' : <>Analyze <ArrowUpRight className="h-4 w-4" /></>}
            </button>
          </form>
        </div>

        {/* 错误提示 */}
        {stockData && stockData.error && (
          <div className="max-w-2xl mx-auto bg-red-50 text-red-600 p-4 rounded-xl text-center font-medium border border-red-100">
            {stockData.error}
          </div>
        )}

        {/* ================= 核心看板 (Bento Box 网格布局) ================= */}
        {stockData && !stockData.error && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            
            {/* 模块 1：公司头部信息 (占满整行) */}
            <div className="col-span-1 md:col-span-12 flex flex-col md:flex-row md:items-end justify-between items-start gap-4">
              <div>
                <h2 className="text-5xl font-extrabold tracking-tight">{stockData.symbol}</h2>
                <p className="text-xl text-gray-500 font-medium mt-1">{stockData.name}</p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-sm text-gray-400 font-semibold uppercase tracking-widest mb-1">Market Price</p>
                <div className="flex items-center gap-3">
                  <span className="text-5xl font-bold tracking-tight">${stockData.currentPrice}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                    stockData.riskLevel === 'High' ? 'bg-red-50 text-red-600 border-red-200' : 
                    stockData.riskLevel === 'Low' ? 'bg-green-50 text-green-600 border-green-200' : 
                    'bg-yellow-50 text-yellow-600 border-yellow-200'
                  }`}>
                    {stockData.riskLevel} Risk
                  </span>
                </div>
              </div>
            </div>

            {/* 模块 2：四个关键指标小卡片 */}
            {[
              { label: "Beta (Vol.)", value: stockData.beta, icon: Activity },
              { label: "P/E Ratio", value: stockData.peRatio, icon: BarChart2 },
              { label: "52W High", value: `$${stockData.high52}`, icon: ArrowUpRight },
              { label: "52W Low", value: `$${stockData.low52}`, icon: DollarSign },
            ].map((stat, i) => (
              <div key={i} className="col-span-1 md:col-span-3 bg-white p-6 rounded-3xl border border-gray-200/75 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <stat.icon className="h-5 w-5 text-gray-400" />
                </div>
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
              </div>
            ))}

            {/* 模块 3：图表区域 (占 8 列) */}
            <div className="col-span-1 md:col-span-8 bg-white p-6 rounded-3xl border border-gray-200/75 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold tracking-tight">Price Action (Simulated)</h3>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stockData.history} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} stroke="#9ca3af" fontSize={12} dy={10} />
                    <YAxis domain={['dataMin - 5', 'dataMax + 5']} axisLine={false} tickLine={false} stroke="#9ca3af" fontSize={12} />
                    <Tooltip 
                       contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                       itemStyle={{ color: '#000', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="price" stroke="#000000" strokeWidth={2.5} fillOpacity={1} fill="url(#chartGradient)" activeDot={{ r: 6, fill: '#000', stroke: '#fff', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 模块 4：AI 洞察卡片 (占 4 列) - 极具科技感的卡片 */}
            <div className="col-span-1 md:col-span-4 bg-gradient-to-br from-gray-900 to-black text-white p-6 rounded-3xl border border-gray-800 shadow-xl flex flex-col relative overflow-hidden group">
              {/* 背景装饰光晕 */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 blur-3xl rounded-full transition-transform group-hover:scale-150 duration-700"></div>
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="bg-white/10 p-2 rounded-xl backdrop-blur-sm border border-white/5">
                  <Sparkles className="h-5 w-5 text-gray-100" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">AI Insight</h3>
              </div>
              
              <div className="flex-1 relative z-10">
                <p className="text-gray-300 leading-relaxed text-sm whitespace-pre-line font-medium">
                  {stockData.aiMessage.replace(/🤖 SmartFinance AI Analysis for .+?:\n\n/, "")}
                </p>
              </div>
              
              <button className="mt-6 w-full py-3 bg-white text-black text-sm font-semibold rounded-xl hover:bg-gray-100 transition-colors relative z-10 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Generate Full PDF Report
              </button>
            </div>

>>>>>>> 73aa21fa369f8d120bafef8a50d53ef1a2183173
          </div>
        )}
      </main>
    </div>
  );
}

export default App;