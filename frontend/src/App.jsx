import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, Sparkles, TrendingUp, BarChart2, Activity, ArrowUpRight, DollarSign, Clock } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function App() {
  const [symbol, setSymbol] = useState('');
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState('7D');
  const [lastUpdate, setLastUpdate] = useState(null);
  const reportRef = useRef(null);

  // 10秒自动更新逻辑
  useEffect(() => {
    let timer;
    if (stockData?.symbol) {
      timer = setInterval(() => fetchData(stockData.symbol, range, true), 10000);
    }
    return () => clearInterval(timer);
  }, [stockData?.symbol, range]);

  const fetchData = async (s, r = '7D', silent = false) => {
    if (!silent) setLoading(true);
    try {
      // 统一使用 5001 端口
      const res = await fetch(`http://localhost:5001/api/stock/${s}?range=${r}`);
      const data = await res.json();

      // 合并数据防止图表连线错误
      const combined = [
        ...data.history.map(h => ({ ...h, type: 'history' })),
        ...data.predictions.map(p => ({ ...p, type: 'prediction' }))
      ];

      setStockData({ ...data, combinedData: combined });
      setLastUpdate(new Date().toLocaleTimeString());
    } catch (e) {
      console.error("Fetch Error:", e);
    } finally {
      setLoading(false);
    }
  };

  // PDF 报告生成功能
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

  // 辅助函数：渲染加粗的 AI 文本
  const renderBoldText = (text) => {
    if (!text) return "";
    return text.split(/(\*\*.*?\*\*)/).map((part, i) =>
      part.startsWith('**') && part.endsWith('**')
        ? <span key={i} className="font-bold text-white border-b border-gray-600">{part.slice(2, -2)}</span>
        : part
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111827] pb-12 antialiased selection:bg-black selection:text-white">
      <header className="h-16 border-b bg-white/80 sticky top-0 z-50 px-6 flex items-center justify-between font-bold backdrop-blur-md">
        <div className="flex items-center gap-2"><TrendingUp className="h-5 w-5" /> SmartFinance.ai</div>
        {lastUpdate && (
          <div className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
            <Clock className="h-3 w-3 inline mr-1" /> UPDATED: {lastUpdate}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-5xl font-black mb-8 tracking-tighter">Decode the market with AI.</h1>
          <form onSubmit={(e) => { e.preventDefault(); fetchData(symbol, range); }} className="w-full max-w-2xl relative group">
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="Search Ticker (e.g. AAPL, GOLD)..."
              className="w-full pl-6 pr-32 py-4 border-2 border-gray-100 rounded-2xl font-bold uppercase focus:border-black transition-all outline-none"
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 px-6 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors">
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
          </form>
        </div>

        {stockData && (
          <div ref={reportRef} className="p-2 bg-[#fafafa]">
            <div className="grid grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">

              {/* Ticker Heading - 优化字号与间距 */}
              <div className="col-span-12 flex justify-between items-end mb-4">
                <div>
                  <h2 className="text-6xl font-black tracking-tighter mt-4 ml-1">{stockData.symbol}</h2>
                  <p className="text-xl text-gray-400 font-bold ml-2">{stockData.name}</p>
                </div>
                <div className="text-right">
                  <span className="text-6xl font-black tracking-tighter">${stockData.currentPrice}</span>
                  <div className={`font-black text-xl ${parseFloat(stockData.changePercent) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {stockData.changePercent}%
                  </div>
                </div>
              </div>

              {/* Stats Cards */}
              {[
                {l:"BETA", v:stockData.beta},
                {l:"P/E", v:stockData.peRatio},
                {l:"52W HIGH", v:`$${stockData.high52}`},
                {l:"52W LOW", v:`$${stockData.low52}`}
              ].map((s, i) => (
                <div key={i} className="col-span-3 bg-white p-7 rounded-[2rem] border-2 border-gray-50 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-xs font-black text-gray-400 mb-2 tracking-widest uppercase">{s.l}</p>
                  <p className="text-4xl font-black">{s.v}</p>
                </div>
              ))}

              {/* Chart Section */}
              <div className="col-span-8 bg-white p-8 rounded-[2rem] border-2 border-gray-50 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                   <div className="flex bg-gray-100 p-1 rounded-xl">
                    {['1D', '7D', '1M'].map(r => (
                      <button key={r} onClick={() => {setRange(r); fetchData(stockData.symbol, r);}}
                        className={`px-6 py-2 text-xs font-black rounded-lg transition-all ${range === r ? 'bg-white shadow-md text-black' : 'text-gray-400'}`}>{r}</button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-xs font-bold text-green-500 uppercase tracking-tighter">Live + Predictive</span>
                  </div>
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

              {/* AI Insight Card */}
              <div className="col-span-4 bg-black text-white p-9 rounded-[2rem] flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 blur-3xl rounded-full group-hover:bg-white/10 transition-all duration-700"></div>
                <div className="z-10">
                  <div className="flex items-center gap-2 mb-8"><Sparkles className="h-6 w-6 text-yellow-400" /><h3 className="text-xl font-bold tracking-tight">AI INSIGHT</h3></div>
                  <p className="text-gray-400 text-sm font-medium leading-loose whitespace-pre-line tracking-wide">
                    {renderBoldText(stockData.aiMessage)}
                  </p>
                </div>
                <button onClick={generatePDF} className="mt-10 w-full py-4 bg-white text-black font-black rounded-2xl z-10 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl">
                  GENERATE REPORT
                </button>
              </div>

            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
