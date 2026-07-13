import { useState } from 'react';
import { Menu, Copy, ChevronRight, RotateCcw, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  // Calculator 1 State: What is X% of Y?
  const [c1X, setC1X] = useState<string>('850');
  const [c1Y, setC1Y] = useState<string>('20');
  const [c1Result, setC1Result] = useState<string>('170');

  // Calculator 2 State: X is what percent of Y?
  const [c2X, setC2X] = useState<string>('');
  const [c2Y, setC2Y] = useState<string>('');
  const [c2Result, setC2Result] = useState<string>('');

  // Calculator 3 State: % increase/decrease from X to Y?
  const [c3X, setC3X] = useState<string>('');
  const [c3Y, setC3Y] = useState<string>('');
  const [c3Result, setC3Result] = useState<string>('');

  // Calculator 4 State: Amount + Percentage% = Result
  const [c4X, setC4X] = useState<string>('');
  const [c4Y, setC4Y] = useState<string>('');
  const [c4Result, setC4Result] = useState<string>('');

  const resetAll = () => {
    setC1X('');
    setC1Y('');
    setC1Result('');
    setC2X('');
    setC2Y('');
    setC2Result('');
    setC3X('');
    setC3Y('');
    setC3Result('');
    setC4X('');
    setC4Y('');
    setC4Result('');
  };

  const calculateC1 = () => {
    const x = parseFloat(c1X);
    const y = parseFloat(c1Y);
    if (!isNaN(x) && !isNaN(y)) {
      setC1Result(((x / 100) * y).toString());
    }
  };

  const calculateC2 = () => {
    const x = parseFloat(c2X);
    const y = parseFloat(c2Y);
    if (!isNaN(x) && !isNaN(y) && y !== 0) {
      setC2Result(((x / y) * 100).toFixed(2).replace(/\.00$/, ''));
    }
  };

  const calculateC3 = () => {
    const x = parseFloat(c3X);
    const y = parseFloat(c3Y);
    if (!isNaN(x) && !isNaN(y) && x !== 0) {
      const res = ((y - x) / x) * 100;
      setC3Result(res.toFixed(2).replace(/\.00$/, ''));
    }
  };

  const calculateC4 = () => {
    const amt = parseFloat(c4X);
    const pct = parseFloat(c4Y);
    if (!isNaN(amt) && !isNaN(pct)) {
      const res = amt + (amt * pct / 100);
      setC4Result(res.toFixed(2).replace(/\.00$/, ''));
    }
  };

  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-indigo-500/30 overflow-x-hidden relative transition-colors duration-500 ${isDarkMode ? 'bg-[#0a0c10] text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      {/* Background Glow Effects */}
      <AnimatePresence>
        {isDarkMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"
          ></motion.div>
        )}
      </AnimatePresence>
      <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[150px] pointer-events-none ${isDarkMode ? 'bg-purple-600/5' : 'bg-indigo-600/5'}`}></div>

      {/* Header */}
      <nav className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-500 ${isDarkMode ? 'border-white/5 bg-[#0a0c10]/50' : 'border-slate-200 bg-white/80'}`}>
        <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1">
              <img src="/logo.png" alt="Logo" className="w-12 h-12 object-contain" />
            </div>
            <h1 className={`text-xl md:text-2xl font-bold tracking-tight uppercase ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              naaz<span className="text-indigo-600">calc</span>
            </h1>
          </div>
          <div className={`hidden md:flex items-center gap-8 text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <a href="#" className="hover:text-indigo-600 transition-colors">Solutions</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Enterprise</a>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full transition-all active:scale-95 ${isDarkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-indigo-600 hover:bg-slate-200'}`}
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className={`${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'} transition-colors`}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
          <div className="flex iems-center gap-4">
            <button className={`px-5 py-2.5 rounded-full text-sm font-bold shadow-lg transition-all active:scale-95 ${isDarkMode ? 'bg-white text-slate-950 shadow-white/10 hover:bg-indigo-50' : 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700'}`}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-5xl mx-auto px-4 pt-12 pb-8 flex flex-col items-center">
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-8 text-[10px] font-semibold uppercase tracking-widest transition-colors duration-500 ${isDarkMode ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isDarkMode ? 'bg-indigo-400' : 'bg-indigo-600'}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isDarkMode ? 'bg-indigo-500' : 'bg-indigo-600'}`}></span>
          </span>
          Pro tools for precise calculations
        </div>
        <h2 className={`text-4xl md:text-6xl font-bold text-center leading-[1.1] mb-6 tracking-tight transition-colors duration-500 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          Precision <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Percentage</span> Engineering
        </h2>
        <p className={`text-center max-w-2xl text-lg leading-relaxed transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          The next generation of financial and mathematical orchestration. Build your business on solid numbers with millisecond updates.
        </p>
        <button 
          onClick={resetAll}
          className={`mt-8 flex items-center gap-2 px-6 py-3 border rounded-xl font-bold backdrop-blur-sm transition-all active:scale-95 group ${isDarkMode ? 'bg-slate-800/50 border-slate-700 text-white hover:bg-slate-700/50' : 'bg-white border-slate-200 text-slate-900 shadow-sm hover:bg-slate-50'}`}
        >
          <RotateCcw className={`w-4 h-4 group-hover:rotate-[-45deg] transition-transform ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
          Reset All Modules
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-8 relative z-10">
        
        {/* Calculator 4 - Amount + Percentage */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`backdrop-blur-sm p-6 rounded-2xl border shadow-2xl transition-all duration-500 ${isDarkMode ? 'bg-slate-900/40 border-slate-800/50' : 'bg-white border-slate-200'}`}
        >
          <div className="space-y-4">
            <h3 className={`text-xs font-bold uppercase tracking-widest italic transition-colors ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>Capital Accumulation (Amount + %)</h3>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className={`flex items-center gap-3 text-lg w-full md:w-auto transition-colors ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                <span className="text-[10px] uppercase font-bold text-slate-500">What is</span>
                <input 
                  type="number" 
                  placeholder="Amt"
                  value={c4X}
                  onChange={(e) => setC4X(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && calculateC4()}
                  className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800 placeholder:text-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200 placeholder:text-slate-300'}`}
                />
                <span className="text-[10px] uppercase font-bold text-slate-500">+</span>
                <input 
                  type="number"
                  placeholder="%"
                  value={c4Y}
                  onChange={(e) => setC4Y(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && calculateC4()}
                  className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800 placeholder:text-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200 placeholder:text-slate-300'}`}
                />
                <span className="text-[10px] uppercase font-bold text-slate-500">% ?</span>
              </div>
              
              <button 
                onClick={calculateC4}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-500/20 transition-all active:scale-95 w-full md:w-auto"
              >
                CALCULATE
              </button>

              <div className="flex items-center gap-2 ml-auto w-full md:w-auto">
                <div className="relative flex-1">
                  <input 
                    type="text" 
                    readOnly 
                    value={c4Result}
                    className={`w-full border p-2.5 rounded-xl font-bold text-center outline-none ring-1 ring-white/5 transition-all ${isDarkMode ? 'bg-slate-950/50 border-slate-800 text-indigo-400' : 'bg-slate-100 border-slate-200 text-indigo-600'}`}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">=</span>
                </div>
                <button 
                  onClick={() => copyToClipboard(c4Result)}
                  className={`p-3 rounded-xl transition-colors border ${isDarkMode ? 'bg-slate-800/50 text-slate-400 hover:text-white border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-400 hover:text-slate-900 border-slate-200 hover:bg-slate-50'}`}
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Calculator 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`backdrop-blur-sm p-6 rounded-2xl border shadow-2xl transition-all duration-500 ${isDarkMode ? 'bg-slate-900/40 border-slate-800/50' : 'bg-white border-slate-200'}`}
        >
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className={`flex items-center gap-3 text-lg w-full md:w-auto transition-colors ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">What is</span>
              <input 
                type="number" 
                value={c1X}
                onChange={(e) => setC1X(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && calculateC1()}
                className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800 placeholder:text-slate-700' : 'bg-slate-50 text-slate-900 border-slate-200'}`}
              />
              <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">% of</span>
              <input 
                type="number"
                value={c1Y}
                onChange={(e) => setC1Y(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && calculateC1()}
                className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800 placeholder:text-slate-700' : 'bg-slate-50 text-slate-900 border-slate-200'}`}
              />
              <span>?</span>
            </div>
            
            <button 
              onClick={calculateC1}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-500/20 transition-all active:scale-95 w-full md:w-auto"
            >
              CALCULATE
            </button>

            <div className="flex items-center gap-2 ml-auto w-full md:w-auto">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  readOnly 
                  value={c1Result}
                  className={`w-full border p-2.5 rounded-xl font-bold text-center outline-none ring-1 ring-white/5 transition-all ${isDarkMode ? 'bg-slate-950/50 border-slate-800 text-indigo-400' : 'bg-slate-100 border-slate-200 text-indigo-600'}`}
                />
              </div>
              <button 
                onClick={() => copyToClipboard(c1Result)}
                className={`p-3 rounded-xl transition-colors border ${isDarkMode ? 'bg-slate-800/50 text-slate-400 hover:text-white border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-400 hover:text-slate-900 border-slate-200 hover:bg-slate-50'}`}
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Calculator 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`backdrop-blur-sm p-6 rounded-2xl border shadow-2xl transition-all duration-500 ${isDarkMode ? 'bg-slate-900/40 border-slate-800/50' : 'bg-white border-slate-200'}`}
        >
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className={`flex items-center gap-3 text-lg w-full md:w-auto transition-colors ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <input 
                type="number" 
                value={c2X}
                onChange={(e) => setC2X(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && calculateC2()}
                className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'}`}
              />
              <span className="whitespace-nowrap uppercase text-[10px] font-bold tracking-widest text-slate-500">is what percent of</span>
              <input 
                type="number"
                value={c2Y}
                onChange={(e) => setC2Y(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && calculateC2()}
                className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'}`}
              />
              <span>?</span>
            </div>
            
            <button 
              onClick={calculateC2}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-500/20 transition-all active:scale-95 w-full md:w-auto"
            >
              CALCULATE
            </button>

            <div className="flex items-center gap-2 ml-auto w-full md:w-auto">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  readOnly 
                  value={c2Result}
                  className={`w-full border p-2.5 rounded-xl font-bold text-center outline-none ring-1 ring-white/5 transition-all ${isDarkMode ? 'bg-slate-950/50 border-slate-800 text-indigo-400' : 'bg-slate-100 border-slate-200 text-indigo-600'}`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">%</span>
              </div>
              <button 
                onClick={() => copyToClipboard(c2Result)}
                className={`p-3 rounded-xl transition-colors border ${isDarkMode ? 'bg-slate-800/50 text-slate-400 hover:text-white border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-400 hover:text-slate-900 border-slate-200 hover:bg-slate-50'}`}
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Calculator 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`backdrop-blur-sm p-6 rounded-2xl border shadow-2xl transition-all duration-500 ${isDarkMode ? 'bg-slate-900/40 border-slate-800/50' : 'bg-white border-slate-200'}`}
        >
          <div className="space-y-4">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest text-slate-500">Percentage Increase/Decrease Delta</h3>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className={`flex items-center gap-3 text-lg w-full md:w-auto transition-colors ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                <span className="text-[10px] uppercase font-bold text-slate-500">from</span>
                <input 
                  type="number" 
                  value={c3X}
                  onChange={(e) => setC3X(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && calculateC3()}
                  className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'}`}
                />
                <span className="text-[10px] uppercase font-bold text-slate-500">to</span>
                <input 
                  type="number"
                  value={c3Y}
                  onChange={(e) => setC3Y(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && calculateC3()}
                  className={`w-24 border p-2.5 rounded-xl font-medium text-center focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${isDarkMode ? 'bg-slate-950 text-white border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'}`}
                />
                <span>?</span>
              </div>
              
              <button 
                onClick={calculateC3}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-500/20 transition-all active:scale-95 w-full md:w-auto"
              >
                CALCULATE
              </button>

              <div className="flex items-center gap-2 ml-auto w-full md:w-auto">
                <div className="relative flex-1">
                  <input 
                    type="text" 
                    readOnly 
                    value={c3Result}
                    className={`w-full border p-2.5 rounded-xl font-bold text-center outline-none ring-1 ring-white/5 transition-all ${isDarkMode ? 'bg-slate-950/50 border-slate-800 text-indigo-400' : 'bg-slate-100 border-slate-200 text-indigo-600'}`}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">%</span>
                </div>
                <button 
                  onClick={() => copyToClipboard(c3Result)}
                  className={`p-3 rounded-xl transition-colors border ${isDarkMode ? 'bg-slate-800/50 text-slate-400 hover:text-white border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-400 hover:text-slate-900 border-slate-200 hover:bg-slate-50'}`}
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tips Bar */}
        <div className={`border rounded-xl py-4 px-6 text-center text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 ${isDarkMode ? 'border-slate-800/50 bg-slate-900/20 text-slate-500' : 'border-slate-200 bg-white text-slate-500'}`}>
          Efficiency: Use tab for navigation. Shift-tab to Reverse. Enter to Resolve.
        </div>

        {/* Advertisement Placeholder */}
        <div className={`py-12 border-y relative group transition-colors duration-500 ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}>
          <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex flex-col items-center gap-4 relative z-10 transition-transform group-hover:scale-[1.02]">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold transition-colors text-slate-600">SPONSORED BY NAAZ LABS</span>
            <div className={`w-full h-24 border rounded-2xl flex items-center justify-center font-black italic tracking-widest text-4xl overflow-hidden relative transition-all ${isDarkMode ? 'bg-slate-950/50 border-slate-800 text-slate-800' : 'bg-slate-100 border-slate-200 text-slate-300'}`}>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
              728 x 90
            </div>
          </div>
        </div>

        {/* Related Calculators */}
        <section className="space-y-8 !mt-24">
          <div className="flex items-center justify-between">
            <h2 className={`text-2xl font-bold tracking-tight transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Advanced Modules</h2>
            <div className={`h-px flex-1 ml-6 transition-colors ${isDarkMode ? 'bg-slate-800/50' : 'bg-slate-200'}`}></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CalculatorCard title="Discount Engineering" desc="Optimized markdown analysis" isDarkMode={isDarkMode} />
            <CalculatorCard title="Fiscal Tax Engine" desc="Multi-jurisdiction compliant" isDarkMode={isDarkMode} />
            <CalculatorCard title="VAT Orchestration" desc="Real-time value added tracking" isDarkMode={isDarkMode} />
          </div>
        </section>
      </main>

    </div>
  );
}

function CalculatorCard({ title, desc, isDarkMode }: { title: string; desc: string; isDarkMode: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -8, borderColor: 'rgba(99, 102, 241, 0.5)' }}
      className={`backdrop-blur-sm p-6 rounded-2xl border flex flex-col gap-4 group cursor-pointer transition-all shadow-xl relative overflow-hidden ${isDarkMode ? 'bg-slate-900/40 border-slate-800/50' : 'bg-white border-slate-200'}`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
        <ChevronRight className="w-5 h-5 text-indigo-500" />
      </div>
      <div>
        <h4 className={`font-bold mb-1 transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{title}</h4>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">{desc}</p>
      </div>
      <div className={`w-8 h-1 transition-all duration-500 group-hover:w-full group-hover:bg-indigo-500 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}></div>
    </motion.div>
  );
}
