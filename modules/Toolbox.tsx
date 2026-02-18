import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';
import { 
  Wrench, FileCode, Box, GitMerge, Hash, 
  RefreshCw, Copy, Download, Search, 
  Terminal, ShieldCheck, ChevronRight, Zap,
  Loader2, AlertCircle
} from 'lucide-react';

const ToolCard = ({ title, icon: Icon, description, isActive, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-xl border text-left transition-all duration-300 group ${
      isActive 
        ? 'bg-indigo-600/10 border-indigo-500 shadow-lg shadow-indigo-500/10' 
        : 'bg-gray-900 border-gray-800 hover:border-gray-700'
    }`}
  >
    <div className={`p-3 rounded-lg w-fit mb-3 transition-colors ${
      isActive ? 'bg-indigo-500 text-white' : 'bg-gray-800 text-gray-400 group-hover:text-white'
    }`}>
      <Icon size={20} />
    </div>
    <h3 className={`font-semibold text-sm mb-1 ${isActive ? 'text-white' : 'text-gray-200'}`}>{title}</h3>
    <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
  </button>
);

const Toolbox: React.FC = () => {
  const [activeTool, setActiveTool] = useState('yaml');
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const tools = [
    { id: 'yaml', title: 'YAML / K8s Gen', icon: Box, desc: 'Kubernetes manifests & YAML configurations.' },
    { id: 'docker', title: 'Dockerfile Gen', icon: Terminal, desc: 'Optimized container definitions.' },
    { id: 'ci', title: 'Pipeline Gen', icon: GitMerge, desc: 'GitHub Actions & GitLab CI workflows.' },
    { id: 'policy', title: 'Policy (OPA)', icon: ShieldCheck, desc: 'Rego policies and security rules.' },
    { id: 'converter', title: 'JSON ↔ YAML', icon: RefreshCw, desc: 'Local structural format conversion.' },
    { id: 'regex', title: 'Regex Wizard', icon: Hash, desc: 'Explain or generate complex patterns.' },
  ];

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setError(null);
    try {
      const result = await GeminiService.generateDevOpsArtifact(
        tools.find(t => t.id === activeTool)?.title || 'Config', 
        prompt
      );
      setOutput(result);
    } catch (err) {
      setError('Generation failed. Ensure your connection and keys are valid.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Wrench className="text-indigo-400" /> Engineer's Multi-Tool
          </h1>
          <p className="text-gray-400 text-lg">Instant artifacts, configurations, and conversions for DevOps workflows.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-gray-500 bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-full">
          <Zap size={12} className="text-amber-500" /> Powered by Gemini Ultra-Reasoning
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Tools Selection */}
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
            <input 
              type="text" 
              placeholder="Search tools..." 
              className="w-full bg-gray-900 border-gray-800 border rounded-lg py-2 pl-9 pr-4 text-xs focus:ring-1 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
            {tools.map(tool => (
              <ToolCard 
                key={tool.id}
                isActive={activeTool === tool.id}
                onClick={() => setActiveTool(tool.id)}
                {...tool}
              />
            ))}
          </div>
        </div>

        {/* Main Interface Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden flex flex-col min-h-[600px] shadow-2xl">
            {/* Control Header */}
            <div className="p-6 border-b border-gray-800 bg-gray-800/30">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-lg flex items-center gap-2">
                    {tools.find(t => t.id === activeTool)?.title} Architect
                  </h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={copyToClipboard}
                      disabled={!output}
                      className="p-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 rounded-lg transition-colors text-gray-400" title="Copy"
                    >
                      <Copy size={16} />
                    </button>
                    <button 
                      className="p-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 rounded-lg transition-colors text-gray-400" title="Download"
                    >
                      <Download size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="relative group">
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe what you want to generate (e.g., 'A Kubernetes deployment for a Node.js app with 3 replicas and a LoadBalancer service')"
                    rows={3}
                    className="w-full bg-black/40 border border-gray-700 rounded-xl p-4 text-sm text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-gray-600"
                  />
                  <button 
                    onClick={handleGenerate}
                    disabled={loading || !prompt}
                    className="absolute bottom-4 right-4 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-gray-700 text-white rounded-lg shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} />}
                    <span className="text-sm font-bold pr-2">Generate</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Output Panel */}
            <div className="flex-1 flex flex-col relative bg-black/50">
              {error && (
                <div className="m-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-400 animate-in fade-in zoom-in-95">
                  <AlertCircle size={20} />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}
              
              <div className="flex-1 overflow-auto p-6 font-mono text-sm leading-relaxed text-indigo-100">
                {output ? (
                  <pre className="whitespace-pre-wrap selection:bg-indigo-500/30">
                    {output.replace(/```[a-z]*\n/g, '').replace(/```/g, '')}
                  </pre>
                ) : !loading && (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-20">
                    <FileCode size={48} className="mb-4" />
                    <p className="max-w-xs text-xs font-sans">
                      Start by typing your requirements above. <br/>
                      The AI will architect the precise configuration following modern standards.
                    </p>
                  </div>
                )}

                {loading && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4 animate-in fade-in duration-300">
                    <div className="relative">
                      <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                      <Zap className="absolute inset-0 m-auto text-indigo-400 animate-pulse" size={20} />
                    </div>
                    <div className="text-center space-y-1">
                      <p className="text-indigo-200 font-semibold tracking-wide uppercase text-[10px]">Processing Request</p>
                      <p className="text-gray-400 text-xs">Generating high-quality {activeTool.toUpperCase()} artifact...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contextual Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl flex items-start gap-3">
              <div className="mt-1 text-emerald-400"><ShieldCheck size={18} /></div>
              <div>
                <h4 className="text-xs font-bold text-gray-300 uppercase mb-1">Security First</h4>
                <p className="text-[10px] text-gray-500 leading-normal">Every generated artifact includes non-root execution patterns and minimal attack vectors.</p>
              </div>
            </div>
            <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl flex items-start gap-3">
              <div className="mt-1 text-amber-400"><Box size={18} /></div>
              <div>
                <h4 className="text-xs font-bold text-gray-300 uppercase mb-1">Production Ready</h4>
                <p className="text-[10px] text-gray-500 leading-normal">Optimized for resource limits, labels, and standard cloud-native naming conventions.</p>
              </div>
            </div>
            <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl flex items-start gap-3">
              <div className="mt-1 text-indigo-400"><RefreshCw size={18} /></div>
              <div>
                <h4 className="text-xs font-bold text-gray-300 uppercase mb-1">Always Current</h4>
                <p className="text-[10px] text-gray-500 leading-normal">Gemini uses the latest API versions (v1, stable) for all cloud provider resources.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolbox;