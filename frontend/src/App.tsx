import { useState } from "react";
import { runAutoCode } from "./services/api";
import IssueCard from "./components/IssueCard";

function App() {
  const [repo, setRepo] = useState("");
  const [question, setQuestion] = useState("");
  const [useExisting, setUseExisting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [issues, setIssues] = useState<any[]>([]);

  const handleSubmit = async () => {
    if (!repo || !question) return;

    setLoading(true);
    setIssues([]);

    try {
      const data = await runAutoCode({
        repo_link: repo,
        user_question: question,
        use_existing: useExisting,
      });

      setIssues(data.issues || []);
    } catch (err) {
      console.error(err);
      alert("Error fetching response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-900 text-white font-sans selection:bg-blue-500/30 pb-20">
      {/* Navbar / Header */}
      <header className="border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 ring-1 ring-white/10">
              <span className="text-xl">🚀</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              AutoCode Nexus
            </h1>
          </div>
          <div className="text-xs font-semibold text-indigo-300 border border-indigo-500/20 px-4 py-1.5 rounded-full bg-indigo-500/10 shadow-inner">
            AI Assistant V2
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Input Section - Hero */}
        <div className="mb-14 text-center space-y-5">
          <h2 className="text-5xl font-black tracking-tighter mt-4 leading-tight">
            Elevate <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Your Code</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
            Link a repository and ask our advanced AI agents to securely analyze, review, and generate hyper-optimized solutions.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl space-y-8 relative overflow-hidden transition-all duration-500 hover:border-white/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider text-xs">Repository URL</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-blue-400">
                  <svg className="h-5 w-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                </div>
                <input
                  className="w-full pl-12 pr-4 py-4 bg-black/50 border border-white/5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-white placeholder-gray-500 font-medium text-sm md:text-base"
                  placeholder="https://github.com/username/project"
                  value={repo}
                  onChange={(e) => setRepo(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider text-xs">Task or Question</label>
              <textarea
                className="w-full p-5 bg-black/50 border border-white/5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-white placeholder-gray-500 resize-none h-36 font-medium text-sm md:text-base leading-relaxed"
                placeholder="What exactly should the AI investigate or modify? (ex: 'Optimize rendering loop', 'Write tests for utils')"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>
            
            <div className="flex items-center justify-between pt-2">
              <div 
                className="flex items-center gap-4 cursor-pointer group"
                onClick={() => setUseExisting(!useExisting)}
              >
                <div 
                  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-offset-gray-900 shadow-inner ${useExisting ? 'bg-gradient-to-r from-blue-500 to-indigo-500' : 'bg-gray-800'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-sm ${useExisting ? 'translate-x-8' : 'translate-x-1'}`} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">Target Existing Workspace</span>
                  <span className="text-xs text-gray-400 mt-0.5">Skip repository initialization for much faster iterations</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !repo || !question}
            className={`w-full py-4 rounded-xl font-extrabold text-lg shadow-xl outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-300 ${loading || !repo || !question ? 'bg-gray-800/50 text-gray-500 cursor-not-allowed border border-white/5 shadow-none' : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-size-200 hover:bg-right text-white transform hover:-translate-y-1 active:translate-y-0.5 border border-white/10 hover:shadow-blue-500/25'}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5 text-blue-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Processing AI Tasks...
              </span>
            ) : "Execute AI Analysis ✨"}
          </button>
        </div>

        {/* Results */}
        <div className="mt-20 space-y-8">
          {issues.length > 0 && (
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Analysis Results</h3>
              <span className="px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-sm font-bold border border-blue-500/20 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                {issues.length} {issues.length === 1 ? 'Optimization' : 'Optimizations'} Proposed
              </span>
            </div>
          )}
          
          {issues.length === 0 && !loading && (
            <div className="py-24 text-center border-2 border-dashed border-white/5 rounded-3xl bg-black/20 flex flex-col items-center justify-center">
              <div className="text-6xl mb-6 opacity-30 drop-shadow-2xl filter grayscale">🔮</div>
              <h3 className="text-2xl font-bold text-gray-400">Awaiting Submissions</h3>
              <p className="text-gray-500 mt-2 max-w-sm">Provide a repository and query to unveil intelligent code recommendations.</p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8">
            {issues.map((issue, index) => (
              <IssueCard key={index} issue={issue} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;