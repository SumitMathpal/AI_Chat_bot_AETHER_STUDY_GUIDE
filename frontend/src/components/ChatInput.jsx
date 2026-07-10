import { useRef, useEffect } from 'react'
import { Send } from 'lucide-react'

export default function ChatInput({ inputVal, setInputVal, onSendAction, activePersona, isLoading }) {
  const textareaRef = useRef(null);

  // Automatically adjust height based on contents
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [inputVal]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!inputVal.trim() || isLoading) return;
    onSendAction();
  };

  const handleKeyDown = (e) => {
    // Send message on Enter without shift key
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <footer className="w-full bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4 md:p-6 sticky bottom-0 z-20 flex-shrink-0">
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="flex gap-2 md:gap-3 items-center bg-slate-900/80 backdrop-blur-md p-2 rounded-2xl border border-slate-800/80 shadow-2xl focus-within:border-violet-500/80 focus-within:ring-2 focus-within:ring-violet-500/20 transition-all">
          <div className="flex-1 relative flex items-center">
            <textarea
              ref={textareaRef}
              rows={1}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Ask ${activePersona.name.split(' ')[0]} anything...`}
              disabled={isLoading}
              className="flex-1 bg-transparent pl-3 pr-12 py-2 text-xs md:text-sm text-slate-100 placeholder-slate-500 focus:outline-none resize-none max-h-40 min-h-[36px] md:min-h-[40px] scrollbar-thin self-center"
              style={{ height: 'auto' }}
            />
            {/* Enter Badge */}
            <div className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hidden sm:block pointer-events-none font-mono text-[9px] bg-slate-950/60 px-1.5 py-0.5 rounded border border-slate-800 select-none">
              Enter
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading || !inputVal.trim()}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center shadow-lg shadow-violet-600/10 hover:shadow-violet-500/20 transition-all flex-shrink-0 active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
        <p className="text-[9px] md:text-[10px] text-center text-slate-500 mt-2">
          Aether AI utilizes Mistral Small. Responses can sometimes be inaccurate, please cross-verify critical ideas.
        </p>
      </div>
    </footer>
  );
}
