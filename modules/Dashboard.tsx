
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import { MOCK_CHART_DATA } from '../constants';
import { 
  TrendingUp, TrendingDown, Server, Cpu, Database, 
  Activity, ArrowUpRight, Shield, Terminal
} from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg shadow-black/20 hover:border-gray-700 transition-colors">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg bg-${color}-500/10 text-${color}-400`}>
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${change.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
        {change}
        <ArrowUpRight size={14} />
      </div>
    </div>
    <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2">Platform Overview</h1>
        <p className="text-gray-400">Real-time performance metrics across all Nexus nodes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Infrastructure Cost" value="$12,450.22" change="+12.5%" icon={Database} color="indigo" />
        <StatCard title="Average Node Latency" value="24ms" change="-4.2%" icon={Activity} color="emerald" />
        <StatCard title="Security Score" value="98.2" change="+0.1%" icon={Shield} color="blue" />
        <StatCard title="Active Deployments" value="142" change="+22" icon={Server} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Cpu className="text-indigo-400" size={20} /> Compute Resources & AI Usage
            </h2>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-3 h-3 rounded-full bg-indigo-500"></span> Token Usage
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span> Cost Efficiency
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#f3f4f6' }} 
                  itemStyle={{ color: '#f3f4f6' }}
                />
                <Area type="monotone" dataKey="tokens" stroke="#6366f1" fillOpacity={1} fill="url(#colorTokens)" strokeWidth={2} />
                <Area type="monotone" dataKey="efficiency" stroke="#10b981" fillOpacity={1} fill="url(#colorEff)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl flex flex-col">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Terminal className="text-amber-400" size={20} /> System Logs Activity
          </h2>
          <div className="flex-1 space-y-4">
            {[
              { type: 'ERROR', msg: 'DB connection timeout in node us-east-1', time: '2m ago' },
              { type: 'INFO', msg: 'Successful deployment of nexus-v2.1', time: '12m ago' },
              { type: 'WARN', msg: 'High CPU usage on sentinel-proxy-04', time: '45m ago' },
              { type: 'SUCCESS', msg: 'Certificates renewed for *.nexus.ai', time: '1h ago' },
              { type: 'INFO', msg: 'New evaluation pipeline started', time: '3h ago' },
            ].map((log, i) => (
              <div key={i} className="flex gap-3 text-sm p-3 rounded-lg bg-black/20 border border-gray-800/50 hover:bg-black/30 transition-colors">
                <span className={`font-bold text-[10px] px-2 py-0.5 rounded h-fit
                  ${log.type === 'ERROR' ? 'bg-red-500/10 text-red-500' : 
                    log.type === 'WARN' ? 'bg-amber-500/10 text-amber-500' : 
                    log.type === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'}
                `}>
                  {log.type}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-gray-300">{log.msg}</p>
                  <p className="text-[10px] text-gray-500">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
            View All Logs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
