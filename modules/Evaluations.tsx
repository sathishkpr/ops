
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';
import { EvaluationResponse } from '../types';
import { 
  ShieldCheck, ListChecks, MessageSquare, 
  BarChart3, RefreshCw, Star, Info, CheckCircle
} from 'lucide-react';

const Evaluations: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [evalResult, setEvalResult] = useState<EvaluationResponse | null>(null);

  const handleEvaluate = async () => {
    if (!prompt || !response) return;
    setLoading(true);
    try {
      const res = await GeminiService.evaluateOutput(
        prompt, 
        response, 
        ['Accuracy', 'Professional Tone', 'Security/Safety', 'Conciseness', 'Reasoning Depth']
      );
      setEvalResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <ShieldCheck className="text-emerald-400" /> AI Eval Engine
        </h1>
        <p className="text-gray-400 text-lg">Benchmark LLM outputs against production-grade quality and safety heuristics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <MessageSquare className="text-indigo-400" size={18} /> Input Context
            </h2>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">System/User Prompt</label>
              <textarea 
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-black/40 border border-gray-800 rounded-lg p-3 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none"
                placeholder="Paste the original prompt here..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Model Response</label>
              <textarea 
                rows={8}
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                className="w-full bg-black/40 border border-gray-800 rounded-lg p-3 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none"
                placeholder="Paste the response to evaluate..."
              />
            </div>

            <button 
              onClick={handleEvaluate}
              disabled={loading || !prompt || !response}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-white transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <BarChart3 size={18} />}
              Run Evaluation Suite
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {evalResult ? (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl animate-in zoom-in-95 duration-300">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Star className="text-amber-400 fill-amber-400" size={20} /> Results
                </h2>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400 text-sm">Overall Health</span>
                  <div className="text-3xl font-black text-emerald-400">{evalResult.totalScore}/100</div>
                </div>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-lg mb-8">
                <p className="text-sm text-emerald-100 leading-relaxed italic">"{evalResult.summary}"</p>
              </div>

              <div className="space-y-6">
                {evalResult.evaluations.map((evalItem, idx) => (
                  <div key={idx} className="space-y-2 group">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-200">{evalItem.metric}</h4>
                      <div className="flex items-center gap-4">
                        <div className="w-32 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${evalItem.score > 80 ? 'bg-emerald-500' : evalItem.score > 60 ? 'bg-amber-500' : 'bg-rose-500'}`} 
                            style={{ width: `${evalItem.score}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold w-6">{evalItem.score}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{evalItem.explanation}</p>
                    <div className="flex items-start gap-2 text-[10px] bg-indigo-500/5 p-2 rounded border border-indigo-500/10">
                      <Info size={12} className="text-indigo-400 mt-0.5" />
                      <span className="text-indigo-300">Recommendation: {evalItem.recommendation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full border-2 border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center p-12 text-center text-gray-600">
              <ListChecks size={64} className="mb-4 opacity-10" />
              <h3 className="text-lg font-medium mb-2">Ready for Analysis</h3>
              <p className="max-w-xs">Input your data and Nexus will perform a multi-dimensional analysis using Gemini's high-reasoning capabilities.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Evaluations;
