import { ChevronRight } from 'lucide-react'

export default function WelcomeScreen({ activePersona, onSendAction }) {
  return (
    <div className="max-w-2xl mx-auto my-8 space-y-8 py-10">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 mx-auto text-5xl bg-slate-900/60 rounded-2xl flex items-center justify-center border border-slate-800 shadow-xl">
          {activePersona.icon}
        </div>
        <h3 className="text-xl font-bold tracking-tight text-slate-100">
          Talk to {activePersona.name}
        </h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
          {activePersona.welcome}
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest text-center">Suggested Topics</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
          {activePersona.suggestions.map((suggest, idx) => (
            <button
              key={idx}
              onClick={() => onSendAction(suggest)}
              className="text-left p-3.5 rounded-xl border border-slate-800 bg-slate-900/30 hover:bg-violet-900/20 hover:border-violet-500/40 text-xs text-slate-300 hover:text-violet-300 transition-all font-medium flex justify-between items-center group"
            >
              <span>"{suggest}"</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-violet-500 group-hover:translate-x-0.5 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
