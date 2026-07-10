import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function ChatBubble({ role, content, icon, name }) {
  const isUser = role === 'user';
  
  return (
    <div className={`flex gap-4 items-start ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 text-lg shadow-sm flex-shrink-0 self-start">
          {icon}
        </div>
      )}
      
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[80%]`}>
        <div className={`
          px-5 py-3.5 rounded-2xl text-sm leading-relaxed prose-custom shadow-sm
          ${isUser 
            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-slate-50 rounded-tr-sm rounded-tl-2xl border border-violet-500/20 font-medium' 
            : 'glass-card border border-slate-800/80 text-slate-200 rounded-tl-sm rounded-tr-2xl'
          }
        `}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{content}</p>
          ) : (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          )}
        </div>
        <span className="text-[10px] text-slate-600 mt-1 px-1">
          {isUser ? 'You' : name.split(' ')[0]}
        </span>
      </div>
    </div>
  );
}
