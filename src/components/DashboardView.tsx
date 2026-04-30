import React from 'react';
import { 
  BarChart, 
  CheckCircle2, 
  Clock, 
  Upload, 
  Plus, 
  List, 
  PieChart,
  ChevronRight,
  Eye,
  Download
} from 'lucide-react';
import { 
  BarChart as ReBarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: '周一', value: 400 },
  { name: '周二', value: 300 },
  { name: '周三', value: 350 },
  { name: '周四', value: 500 },
  { name: '周五', value: 320 },
  { name: '周六', value: 280 },
  { name: '周日', value: 550 },
];

export const DashboardView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-surface-container p-6 rounded-xl border border-white/5 flex justify-between items-center">
          <div>
            <p className="text-xs font-mono text-on-surface-variant uppercase tracking-widest mb-1">任务总数</p>
            <h3 className="text-3xl font-black font-sans tracking-tight">1,284</h3>
          </div>
          <div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center">
            <BarChart className="w-5 h-5 text-primary" />
          </div>
        </div>
        <div className="bg-surface-container p-6 rounded-xl border border-white/5 flex justify-between items-center">
          <div>
            <p className="text-xs font-mono text-on-surface-variant uppercase tracking-widest mb-1">成功率</p>
            <h3 className="text-3xl font-black font-sans tracking-tight">98.2%</h3>
          </div>
          <div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>
        </div>
        <div className="bg-surface-container p-6 rounded-xl border border-white/5 flex justify-between items-center">
          <div>
            <p className="text-xs font-mono text-on-surface-variant uppercase tracking-widest mb-1">平均耗时</p>
            <h3 className="text-3xl font-black font-sans tracking-tight">14.5m</h3>
          </div>
          <div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-6">
        {[
          { label: '模型上传', desc: '导入原始模型参数', icon: Upload },
          { label: '新建任务', desc: '配置 PrefixQuant 运行', icon: Plus },
          { label: '任务列表', desc: '监控活动流水线', icon: List },
          { label: '实验结果', desc: '分析 PPL 与各项指标', icon: PieChart },
        ].map((action, i) => (
          <button key={i} className="bg-surface-container/50 p-6 rounded-xl border border-white/5 hover:bg-surface-container-high transition-all text-left group">
            <action.icon className="w-6 h-6 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold mb-1">{action.label}</h4>
            <p className="text-xs text-on-surface-variant">{action.desc}</p>
          </button>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4 bg-surface-container p-6 rounded-xl border border-white/5">
          <h4 className="font-bold mb-6">模型分布</h4>
          <div className="relative h-48 flex items-center justify-center">
            <div className="w-32 h-32 rounded-xl border-4 border-primary/20 flex flex-col items-center justify-center">
              <span className="text-2xl font-black">142</span>
              <span className="text-[10px] uppercase text-on-surface-variant">模型总数</span>
            </div>
          </div>
          <div className="space-y-3 mt-6">
            <div className="flex justify-between text-xs">
              <span className="text-on-surface-variant">Llama-3 (70B)</span>
              <span className="font-bold">42%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-on-surface-variant">Mistral-v0.3</span>
              <span className="font-bold">35%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-on-surface-variant">其他</span>
              <span className="font-bold">23%</span>
            </div>
          </div>
        </div>

        <div className="col-span-8 bg-surface-container p-6 rounded-xl border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold">量化耗时趋势 (ms/token)</h4>
            <div className="flex gap-4 text-[10px] font-mono uppercase text-on-surface-variant">
              <span className="text-primary">7天</span>
              <span>30天</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#c1c6d7', fontSize: 10 }} 
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#171f33', border: '1px solid #ffffff10', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 6 ? '#afc6ff' : '#afc6ff33'} />
                  ))}
                </Bar>
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-surface-container rounded-xl border border-white/5 overflow-hidden">
        <div className="p-6 flex justify-between items-center border-b border-white/5">
          <h4 className="font-bold">最近任务流水</h4>
          <button className="text-xs text-primary flex items-center gap-1 hover:underline">
            查看全部 <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] font-mono uppercase text-on-surface-variant tracking-widest">
              <th className="px-6 py-4 font-normal">任务ID</th>
              <th className="px-6 py-4 font-normal">模型名称</th>
              <th className="px-6 py-4 font-normal">量化等级</th>
              <th className="px-6 py-4 font-normal">状态</th>
              <th className="px-6 py-4 font-normal">进度</th>
              <th className="px-6 py-4 font-normal text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {[
              { id: 'TASK-9421', name: 'Llama-3-70b-instruct', level: 'W4A4', status: '处理中', progress: 64 },
              { id: 'TASK-9419', name: 'Mistral-v0.3-Large', level: 'W8A8', status: '已完成', progress: 100 },
            ].map((task, i) => (
              <tr key={i} className="text-sm hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-on-surface-variant">{task.id}</td>
                <td className="px-6 py-4 font-bold">{task.name}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-mono">{task.level}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-1.5 h-1.5 rounded-full", task.status === '已完成' ? 'bg-primary' : 'bg-on-surface-variant animate-pulse')} />
                    <span className="text-xs">{task.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="w-24 h-1 bg-surface-container-high rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${task.progress}%` }} />
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2 text-on-surface-variant">
                    <button className="hover:text-primary transition-colors"><Eye className="w-4 h-4" /></button>
                    <button className="hover:text-primary transition-colors"><Download className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
