import { useState } from 'react'
import { GraduationCap, Menu } from 'lucide-react'
import confetti from 'canvas-confetti'

import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import ChatInput from './components/ChatInput'
import { PERSONAS } from './config/personas'

export default function App() {
  const [currentMode, setCurrentMode] = useState('teacher');
  const [messages, setMessages] = useState({
    teacher: [],
    friend: [],
    counselor: [],
    sarcastic_mentor: [],
    zen: []
  });
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Switch persona handler
  const handleSelectPersona = (key) => {
    setCurrentMode(key);
    setSidebarOpen(false);
    setErrorText('');
    
    // Trigger confetti on switching to zen for a nice micro-interaction
    if (key === 'zen') {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#a78bfa', '#38bdf8', '#818cf8']
      });
    }
  };

  // Submit Handler
  const handleSend = async (textToSend) => {
    const prompt = (textToSend || inputVal).trim();
    if (!prompt) return;

    if (!textToSend) {
      setInputVal('');
    }

    const currentHistory = [...(messages[currentMode] || [])];
    const newHistory = [...currentHistory, { role: 'user', content: prompt }];

    // Update state instantly for user bubble
    setMessages(prev => ({
      ...prev,
      [currentMode]: newHistory
    }));
    
    setIsLoading(true);
    setErrorText('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: currentMode,
          messages: newHistory
        })
      });

      const data = await response.json();
      setIsLoading(false);

      if (data.status === 'success') {
        setMessages(prev => ({
          ...prev,
          [currentMode]: [...newHistory, { role: 'assistant', content: data.message }]
        }));

        // Special fun interaction: if S.A.M. (Sarcastic Mentor) replies, show custom effect!
        if (currentMode === 'sarcastic_mentor') {
          confetti({
            particleCount: 15,
            spread: 50,
            origin: { y: 0.8 },
            colors: ['#ef4444', '#f59e0b', '#3b82f6']
          });
        }
      } else {
        setErrorText(data.message || 'API connection returned an error.');
      }
    } catch (err) {
      setIsLoading(false);
      setErrorText('Could not reach the server API. Verify if your python server is running on port 5000.');
      console.error(err);
    }
  };

  const activePersona = PERSONAS[currentMode];
  const activeHistory = messages[currentMode] || [];

  const handleReset = () => {
    setMessages(prev => ({
      ...prev,
      [currentMode]: []
    }));
    setErrorText('');
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-glow-1 rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-glow-2 rounded-full pointer-events-none z-0"></div>

      {/* Main Header */}
      <header className="glass-panel border-b border-slate-800/80 px-6 py-4 flex items-center justify-between z-10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-sky-500 flex items-center justify-center shadow-lg shadow-violet-500/20 flex-shrink-0">
            <GraduationCap className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-violet-300 bg-clip-text text-transparent leading-none mb-1">
              Aether Study Guide
            </h1>
            <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              React + Mistral Active
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-2 text-xs bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="text-slate-500">Service:</span>
            <span className="font-mono text-violet-400">vite-proxy</span>
          </div>
          {/* Mobile menu picker */}
          <button 
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 text-slate-400 hover:text-white glass-card rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Workspace Area */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        <Sidebar 
          currentMode={currentMode} 
          onSelectPersona={handleSelectPersona} 
          sidebarOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />
        
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <ChatArea 
            activePersona={activePersona} 
            activeHistory={activeHistory} 
            isLoading={isLoading} 
            errorText={errorText} 
            onSendAction={handleSend} 
            onResetAction={handleReset} 
          />
          
          <ChatInput 
            inputVal={inputVal} 
            setInputVal={setInputVal} 
            onSendAction={handleSend} 
            activePersona={activePersona} 
            isLoading={isLoading} 
          />
        </div>
      </div>
    </div>
  );
}
