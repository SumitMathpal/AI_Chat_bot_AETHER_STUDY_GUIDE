import { useRef, useEffect } from 'react'
import { Trash2, AlertCircle } from 'lucide-react'
import ChatBubble from './ChatBubble'
import WelcomeScreen from './WelcomeScreen'

export default function ChatArea({ 
  activePersona, 
  activeHistory, 
  isLoading, 
  errorText, 
  onSendAction, 
  onResetAction 
}) {
  const chatEndRef = useRef(null);

  // Auto-scroll on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeHistory, isLoading]);

  return (
    <main className="flex-1 flex flex-col overflow-hidden bg-slate-950/20">
      
      {/* Active Context Header */}
      <div className="glass-panel border-b border-slate-800/50 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl bg-slate-900/60 w-10 h-10 rounded-lg flex items-center justify-center border border-slate-800">
            {activePersona.icon}
          </span>
          <div>
            <h2 className="font-semibold text-sm text-slate-200 leading-snug">{activePersona.name}</h2>
            <p className="text-xs text-slate-400 line-clamp-1">{activePersona.description}</p>
          </div>
        </div>
        <div>
          <button 
            onClick={onResetAction}
            disabled={activeHistory.length === 0}
            className="text-xs text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 px-3 py-1.5 rounded-lg border border-slate-800/80 transition-colors flex items-center gap-1.5 focus:outline-none disabled:opacity-40 disabled:pointer-events-none"
          >
            <Trash2 className="w-3.5 h-3.5" /> Reset Chat
          </button>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        
        {activeHistory.length === 0 ? (
          <WelcomeScreen activePersona={activePersona} onSendAction={onSendAction} />
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {activeHistory.map((msg, index) => (
              <ChatBubble 
                key={index} 
                role={msg.role} 
                content={msg.content} 
                icon={activePersona.icon} 
                name={activePersona.name} 
              />
            ))}
          </div>
        )}

        {/* Dynamic Typing Loader bubble */}
        {isLoading && (
          <div className="max-w-3xl mx-auto flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 text-lg shadow">
              {activePersona.icon}
            </div>
            <div className="glass-card px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5 border border-slate-800/80">
              <span className="w-2 h-2 bg-violet-400 rounded-full typing-dot"></span>
              <span className="w-2 h-2 bg-violet-400 rounded-full typing-dot"></span>
              <span className="w-2 h-2 bg-violet-400 rounded-full typing-dot"></span>
            </div>
          </div>
        )}

        {/* Error notification banner */}
        {errorText && (
          <div className="max-w-xl mx-auto text-center py-3.5 px-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs rounded-xl flex items-center justify-center gap-2 shadow-inner">
            <AlertCircle className="w-4 h-4 text-rose-400" />
            <span className="font-semibold">{errorText}</span>
          </div>
        )}
        
        <div ref={chatEndRef} />
      </div>

      {/* Quick suggestions shortcut layout */}
      {activeHistory.length > 0 && (
        <div className="px-6 py-2 bg-slate-950/20 border-t border-slate-900/40 hidden md:block">
          <div className="max-w-3xl mx-auto flex gap-2 overflow-x-auto py-1 whitespace-nowrap scrollbar-none">
            {activePersona.suggestions.map((suggest, idx) => (
              <button
                key={idx}
                onClick={() => onSendAction(suggest)}
                className="bg-slate-900 hover:bg-violet-950 hover:text-violet-300 border border-slate-850 hover:border-violet-550/40 px-3.5 py-1.5 rounded-full text-slate-300 transition-colors text-[11px] font-medium focus:outline-none"
              >
                {suggest}
              </button>
            ))}
          </div>
        </div>
      )}

    </main>
  );
}
