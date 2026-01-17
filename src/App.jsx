import React, { useState, useEffect, useRef } from 'react';

const App = () => {
  // --- CORE PORTAL STATE ---
  const [view, setView] = useState('home'); 
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(false);

  // --- YVONNE AI STATE ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am YvonneAI. How can I assist you with our Solutions or Pricing today?' }
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // --- AI HANDLER ---
  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { role: 'user', text: chatInput };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const input = chatInput.toLowerCase();
      let response = "As YvonneAI, I recommend checking our Solutions tab for technical details or our Pricing tab for plan comparisons.";

      if (input.includes("who") || input.includes("name")) response = "I am YvonneAI, your dedicated portal assistant.";
      if (input.includes("price") || input.includes("cost")) response = "YvonneAI suggests our Pro plan at $29/mo for the best value.";
      if (input.includes("solution")) response = "We offer Cloud, Security, and UI Architecture. Which interests you?";

      setMessages(prev => [...prev, { role: 'ai', text: response }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''} min-h-screen transition-colors duration-500`}>
      <div className="bg-gray-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-gray-100 min-h-screen selection:bg-blue-100">
        
        {/* 1. NAVIGATION */}
        <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md sticky top-0 z-50 border-none">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between h-20 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setView('home')}>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-3 shadow-lg">Y</div>
              <span className="text-2xl font-black tracking-tighter dark:text-white uppercase">YVONNE<span className="text-blue-600"></span></span>
            </div>
            
            <div className="hidden md:flex space-x-10 font-bold text-gray-500 dark:text-gray-400 items-center text-xs uppercase tracking-widest">
              <button onClick={() => setView('home')} className={view === 'home' ? 'text-blue-600' : ''}>Home</button>
              <button onClick={() => setView('solutions')} className={view === 'solutions' ? 'text-blue-600' : ''}>Solutions</button>
              <button onClick={() => setView('pricing')} className={view === 'pricing' ? 'text-blue-600' : ''}>Pricing</button>
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-lg transition-transform hover:scale-110">{isDarkMode ? '☀️' : '🌙'}</button>
              <button onClick={() => {setIsLoginMode(false); setShowAuth(true);}} className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition shadow-xl shadow-blue-200 dark:shadow-none">Sign Up</button>
            </div>
          </div>
        </nav>

        {/* 2. YVONNE AI CHAT */}
        <div className="fixed bottom-8 right-8 z-[200]">
          {!isChatOpen ? (
            <button onClick={() => setIsChatOpen(true)} className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all">
               <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500"></span>
              </span>
              AI
            </button>
          ) : (
            <div className="bg-white dark:bg-gray-900 w-80 md:w-96 h-[500px] rounded-[2.5rem] shadow-2xl flex flex-col border border-gray-100 dark:border-gray-800 animate-in slide-in-from-bottom-5">
              <div className="bg-blue-600 p-6 rounded-t-[2.5rem] flex justify-between items-center text-white">
                <span className="font-bold">YvonneAI Assistant</span>
                <button onClick={() => setIsChatOpen(false)}>✕</button>
              </div>
              <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 dark:text-gray-300'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && <div className="text-xs text-gray-400 animate-pulse">YvonneAI is typing...</div>}
              </div>
              <form onSubmit={handleChatSubmit} className="p-4 border-t border-gray-100 dark:border-gray-800 flex gap-2">
                <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Ask YvonneAI..." className="flex-grow bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-xl outline-none text-sm dark:text-white" />
                <button type="submit" className="bg-blue-600 text-white p-2 rounded-xl">➤</button>
              </form>
            </div>
          )}
        </div>

        {/* 3. DYNAMIC CONTENT */}
        <main>
          {view === 'home' && (
            <div className="animate-in fade-in duration-700">
              <header className="pt-24 pb-32 px-6 text-center">
                <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter dark:text-white leading-none">YVONNE <span className="text-blue-600">PORTAL.</span></h1>
                <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">Modern architecture with YvonneAI integration.</p>
                <button onClick={() => setView('solutions')} className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold shadow-xl">Explore Now</button>
              </header>
              <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {['Responsivity', 'UX Polish', 'Grid Flow'].map(item => (
                  <div key={item} className="bg-white dark:bg-gray-900 p-12 rounded-[3rem] shadow-sm border border-gray-100 dark:border-gray-800">
                    <h3 className="text-2xl font-bold mb-4 dark:text-white">{item}</h3>
                    <p className="text-gray-400">High-speed delivery and pixel-perfect results.</p>
                  </div>
                ))}
              </section>
            </div>
          )}

          {view === 'solutions' && (
            <section className="py-24 px-6 max-w-7xl mx-auto animate-in slide-in-from-bottom-8">
              <div className="text-center mb-16">
                <h2 className="text-5xl font-black mb-4 dark:text-white">Our Solutions</h2>
                <p className="text-gray-500 text-lg">Advanced technology for scalable growth.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { t: 'Cloud Architecture', d: 'Enterprise-grade cloud solutions for modern apps.' },
                  { t: 'UI Design Systems', d: 'Scalable design systems built with Tailwind and React.' },
                  { t: 'Data Analytics', d: 'Transform your raw data into actionable insights.' },
                  { t: 'API Integration', d: 'Connect your portal to thousands of third-party tools.' }
                ].map((s, i) => (
                  <div key={i} className="bg-white dark:bg-gray-900 p-12 rounded-[3.5rem] shadow-sm border border-gray-100 dark:border-gray-800">
                    <h3 className="text-3xl font-bold mb-4 dark:text-white">{s.t}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-lg">{s.d}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {view === 'pricing' && (
            <section className="py-24 px-6 max-w-7xl mx-auto animate-in slide-in-from-bottom-8">
              <h2 className="text-5xl font-black mb-16 text-center dark:text-white">Simple Pricing</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { n: 'Starter', p: '$0', f: ['3 Projects', 'Basic SEO', 'Community Support'] },
                  { n: 'Pro', p: '$29', f: ['Unlimited Projects', 'Custom Domains', 'Priority AI Support'], pop: true },
                  { n: 'Elite', p: '$99', f: ['Custom Branding', 'API Access', '24/7 Dedicated Support'] }
                ].map((tier, i) => (
                  <div key={i} className={`p-10 rounded-[3.5rem] flex flex-col ${tier.pop ? 'bg-blue-600 text-white shadow-2xl scale-105' : 'bg-white dark:bg-gray-900 border dark:border-gray-800'}`}>
                    <h3 className="text-xl font-bold mb-2 uppercase opacity-80">{tier.n}</h3>
                    <div className="text-5xl font-black mb-8">{tier.p}<span className="text-lg opacity-60">/mo</span></div>
                    <ul className="space-y-4 mb-10 flex-grow">
                      {tier.f.map(item => <li key={item}>✓ {item}</li>)}
                    </ul>
                    <button onClick={() => setShowAuth(true)} className={`w-full py-4 rounded-2xl font-bold ${tier.pop ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}`}>Get Started</button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        {/* 4. SMALL ENDING */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto bg-blue-600 dark:bg-blue-700 rounded-[3.5rem] p-16 text-center text-white shadow-2xl relative overflow-hidden">
             <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
             <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Ready to build?</h2>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={() => setShowAuth(true)} className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold shadow-xl">Start Free Trial</button>
                <button onClick={() => setView('solutions')} className="bg-transparent border-2 border-white/40 text-white px-10 py-4 rounded-full font-bold">Learn More</button>
              </div>
             </div>
          </div>
        </section>

        {/* 5. FOOTER */}
        <footer className="pb-12 px-6">
          <div className="max-w-7xl mx-auto pt-10 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs font-bold gap-6 uppercase tracking-widest">
            <div>YVONNE STUDIO</div>
            <div>© 2026 YvonneAi PORTAL PROJECT</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-blue-600">Privacy</a>
              <a href="#" className="hover:text-blue-600">Terms</a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default App;