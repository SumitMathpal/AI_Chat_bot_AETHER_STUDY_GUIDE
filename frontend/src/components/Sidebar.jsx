import { Sparkles, X } from 'lucide-react'
import { PERSONAS } from '../config/personas'

export default function Sidebar({ currentMode, onSelectPersona, sidebarOpen, onClose }) {
  return (
    <>
      <aside className={`
        fixed md:relative inset-y-0 left-0 w-80 glass-panel border-r border-slate-800/80 flex flex-col z-40 h-full
        transition-transform duration-300 md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center justify-between border-b border-slate-800/60">
          <h2 className="font-semibold text-slate-200 tracking-wide uppercase text-xs flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" /> Select Companion Mode
          </h2>
          <button 
            onClick={onClose}
            className="md:hidden text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 p-1.5 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {Object.entries(PERSONAS).map(([key, item]) => {
            const isActive = key === currentMode;
            return (
              <button
                key={key}
                onClick={() => onSelectPersona(key)}
                className={`
                  w-full text-left p-4 rounded-xl flex gap-4 items-start focus:outline-none relative overflow-hidden group
                  transition-all duration-300
                  ${isActive 
                    ? 'border border-violet-500/80 bg-violet-600/10 ring-1 ring-violet-500/30' 
                    : 'glass-card hover:bg-slate-800/40'
                  }
                `}
              >
                <div className={`
                  absolute inset-0 bg-gradient-to-r from-violet-600/10 to-sky-500/10 transition-opacity duration-300
                  ${isActive ? 'opacity-100' : 'opacity-0'}
                `}></div>
                <div className="text-3xl bg-slate-900/90 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-800/80 group-hover:scale-105 transition-transform flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0 z-10">
                  <h3 className="font-semibold text-sm text-slate-200 group-hover:text-violet-300 transition-colors flex items-center gap-1.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-violet-400 font-medium mb-1 truncate">{item.tagline}</p>
                  <p className="text-xs text-slate-405 line-clamp-2 leading-relaxed">{item.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-800/60 bg-slate-950/40 text-xs text-slate-400 flex flex-col gap-2">
          <div className="flex justify-between items-center text-slate-500">
            <span>Environment</span>
            <span className="text-emerald-400 font-medium">React Enabled</span>
          </div>
          <div className="text-[11px] leading-relaxed text-slate-500">
            💡 Type naturally or click any suggestion tags to automatically get feedback!
          </div>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-30 md:hidden"
        ></div>
      )}
    </>
  );
}
