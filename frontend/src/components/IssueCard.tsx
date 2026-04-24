import CodeBlock from "./CodeBlock";

interface Issue {
  file: string;
  issue: string;
  fix: string;
  updated_code: string;
}

export default function IssueCard({ issue }: { issue: Issue }) {
  return (
    <div className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-2xl transition-all hover:border-white/20 group">
      {/* Header */}
      <div className="bg-white/[0.03] px-6 py-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold border border-blue-500/20">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
          </div>
          <h2 className="text-lg font-mono font-bold text-gray-200">
            {issue.file}
          </h2>
        </div>
        <span className="px-3 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-bold border border-red-500/20 uppercase tracking-wider shadow-inner">
          Needs Fix
        </span>
      </div>

      <div className="p-6 space-y-6">
        {/* Issue Description */}
        <div className="space-y-4 relative">
          <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-red-500/50 via-white/5 to-green-500/50 hidden md:block"></div>
          
          <div className="pl-0 md:pl-10 space-y-2 relative">
            <div className="hidden md:flex absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            <h4 className="text-xs uppercase font-bold text-red-400 tracking-wider">Current Issue</h4>
            <p className="text-gray-300 bg-red-500/5 border border-red-500/10 p-4 rounded-xl leading-relaxed text-sm">
              {issue.issue}
            </p>
          </div>

          <div className="pl-0 md:pl-10 space-y-2 relative">
            <div className="hidden md:flex absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
            <h4 className="text-xs uppercase font-bold text-green-400 tracking-wider mt-4">Proposed Solution</h4>
            <p className="text-gray-300 bg-green-500/5 border border-green-500/10 p-4 rounded-xl leading-relaxed text-sm">
              {issue.fix}
            </p>
          </div>
        </div>

        {/* Code Diff area */}
        <div className="pt-4 border-t border-white/5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
              Updated Code
            </h4>
          </div>
          <div className="rounded-xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
            <CodeBlock code={issue.updated_code} />
          </div>
        </div>
      </div>
    </div>
  );
}