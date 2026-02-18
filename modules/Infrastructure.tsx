
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';
import { InfrastructureConfig } from '../types';
import { 
  Cloud, Code2, Server, Globe, CheckCircle2, 
  Copy, Download, Loader2, Sparkles, AlertCircle 
} from 'lucide-react';

const Infrastructure: React.FC = () => {
  const [config, setConfig] = useState<InfrastructureConfig>({
    provider: 'aws',
    serviceType: 'EKS Cluster with Managed Node Groups',
    requirements: 'Highly available across 3 AZs, encrypted at rest, public load balancer.',
    scale: 'medium'
  });
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const code = await GeminiService.generateInfrastructure(config);
      setGeneratedCode(code);
    } catch (err) {
      setError('Failed to generate code. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Cloud className="text-indigo-400" /> Infrastructure Architect
          </h1>
          <p className="text-gray-400 text-lg">AI-powered Terraform & IaC generation for modern cloud workloads.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Sparkles className="text-amber-400" size={18} /> Configuration Parameters
            </h2>
            
            <div className="grid grid-cols-3 gap-3">
              {(['aws', 'azure', 'gcp'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setConfig({ ...config, provider: p })}
                  className={`py-3 rounded-lg border-2 transition-all capitalize font-medium
                    ${config.provider === p 
                      ? 'border-indigo-600 bg-indigo-600/10 text-indigo-400' 
                      : 'border-gray-800 bg-gray-800/50 text-gray-400 hover:border-gray-700'}
                  `}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Target Service / Pattern</label>
              <input 
                type="text" 
                value={config.serviceType}
                onChange={(e) => setConfig({...config, serviceType: e.target.value})}
                placeholder="e.g., S3 Bucket with CloudFront"
                className="w-full bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Scale / Environment</label>
              <div className="grid grid-cols-3 gap-3">
                {(['small', 'medium', 'large'] as const).map(s => (
                  <button
                    key={s}
                    onClick={() => setConfig({ ...config, scale: s })}
                    className={`py-2 px-3 rounded-lg border transition-all capitalize text-sm
                      ${config.scale === s 
                        ? 'border-indigo-500 bg-indigo-500 text-white' 
                        : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'}
                    `}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Detailed Requirements</label>
              <textarea 
                rows={4}
                value={config.requirements}
                onChange={(e) => setConfig({...config, requirements: e.target.value})}
                placeholder="Include compliance, networking, or sizing details..."
                className="w-full bg-gray-800 border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold text-white transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Code2 size={20} />}
              Generate Terraform Module
            </button>
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl flex items-center gap-3">
              <AlertCircle size={20} />
              <p className="text-sm">{error}</p>
            </div>
          )}
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl flex flex-col h-full overflow-hidden min-h-[500px]">
          <div className="bg-gray-800 px-6 py-4 border-b border-gray-700 flex justify-between items-center">
            <span className="text-sm font-mono text-gray-300">main.tf</span>
            <div className="flex gap-2">
              <button 
                onClick={() => navigator.clipboard.writeText(generatedCode)}
                className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400" title="Copy Code"
              >
                <Copy size={16} />
              </button>
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400" title="Download Code">
                <Download size={16} />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-6 font-mono text-sm leading-relaxed text-indigo-100 bg-black/40">
            {generatedCode ? (
              <pre className="whitespace-pre-wrap">{generatedCode.replace(/```(terraform|hcl)?/g, '')}</pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-600 text-center px-8">
                <Code2 size={48} className="mb-4 opacity-20" />
                <p>Generate high-level cloud architecture blueprints instantly using advanced AI reasoning.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Infrastructure;
