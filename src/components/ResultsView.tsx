import React from 'react';
import { 
  FileText, 
  RefreshCw, 
  Download, 
  ChevronRight,
  Search
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  Tooltip, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn } from '../lib/utils';

const pplData = [
  { name: 'Layer 1', value: 98 },
  { name: 'Layer 2', value: 97 },
  { name: 'Layer 3', value: 96 },
  { name: 'Layer 4', value: 94 },
  { name: 'Layer 5', value: 98.5 },
  { name: 'Layer 6', value: 95 },
  { name: 'Layer 7', value: 92 },
  { name: 'Layer 8', value: 89 },
];

const bitData = [
  { name: '4-bit NF4', value: 88.4 },
  { name: '16-bit LN', value: 9.2 },
  { name: 'Outlier', value: 2.4 },
];

const heatmapData = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  value: Math.random()
}));

export const ResultsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-on-surface-variant mb-2">
            <span>Llama-3-70B-Instruct</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">量化 ID: 8824-X</span>
          </nav>
          <h2 className="text-4xl font-extrabold tracking-tighter text-on-surface">实验运行: 4-Bit NF4</h2>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-2.5 bg-surface-container-high border border-outline/20 rounded-lg text-sm font-mono uppercase tracking-wider hover:bg-surface-bright transition-all flex items-center gap-2">
            <FileText className="w-4 h-4" /> 实验报告
          </button>
          <button className="px-6 py-2.5 bg-surface-container-high border border-outline/20 rounded-lg text-sm font-mono uppercase tracking-wider hover:bg-surface-bright transition-all flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> 重新量化
          </button>
          <button className="px-8 py-2.5 tech-gradient text-on-primary font-bold rounded-lg text-sm font-mono uppercase tracking-wider hover:opacity-90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
            <Download className="w-4 h-4 fill-current" /> 下载模型
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {[
          { label: '精度损失 (PPL)', value: '0.12%', sub: '↓ 极低', color: 'text-primary' },
          { label: '压缩率', value: '3.8x', sub: 'vs FP16', color: 'text-on-surface' },
          { label: '推理提速', value: '+210%', sub: 'TOK/S', color: 'text-primary' },
          { label: '内存节省', value: '42GB', sub: '现占用 14GB', color: 'text-on-surface' },
        ].map((metric, i) => (
          <div key={i} className="bg-surface-container-low p-6 rounded-xl border border-white/5 group hover:border-primary/20 transition-all">
            <p className="text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-1">{metric.label}</p>
            <div className="flex items-baseline gap-2">
              <span className={cn("text-4xl font-black", metric.color)}>{metric.value}</span>
              <span className={cn("text-xs font-mono opacity-60")}>{metric.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 bg-surface-container p-8 rounded-xl border border-white/5">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-lg font-bold mb-1">精度对比 (分层保留率)</h3>
              <p className="text-sm text-on-surface-variant font-mono">各 Transformer 层在量化前后的性能表现</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary/40"></span>
                <span className="text-[10px] font-mono uppercase tracking-tighter text-outline">FP16 基准</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="text-[10px] font-mono uppercase tracking-tighter text-outline">NF4 量化</span>
              </div>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pplData} barGap={0}>
                <Bar dataKey="value" fill="#afc6ff" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-[10px] font-mono text-outline uppercase tracking-widest px-4 pt-2 border-t border-white/5">
            <span>输入层</span>
            <span>中间区块</span>
            <span>输出头</span>
          </div>
        </div>

        <div className="col-span-4 bg-surface-container p-8 rounded-xl border border-white/5">
          <h3 className="text-lg font-bold mb-1">体积对比 (位宽分配)</h3>
          <p className="text-sm text-on-surface-variant font-mono mb-8">模型组件位深度分配分布</p>
          <div className="relative h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bitData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {bitData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={['#afc6ff', '#528dff', '#ffb695'][index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black">4.2</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-outline">平均位宽</span>
            </div>
          </div>
          <div className="space-y-3 mt-4">
            {bitData.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-xs">
                <span className="text-on-surface-variant">{item.name}</span>
                <span className="font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-surface-container p-8 rounded-xl border border-white/5">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-xl font-bold text-on-surface">异常值分布图 (热力图)</h3>
            <p className="text-sm text-on-surface-variant font-mono">可视化各注意力头的量化噪声与异常饱和度</p>
          </div>
          <div className="flex bg-surface-container-low p-1 rounded-lg">
            <button className="px-4 py-1.5 bg-surface-container-high rounded-md text-[10px] font-bold font-mono uppercase tracking-widest">自注意力层</button>
            <button className="px-4 py-1.5 hover:text-primary transition-colors text-[10px] font-bold font-mono uppercase tracking-widest">前馈网络层</button>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-1 h-64">
          {heatmapData.map((cell) => (
            <div 
              key={cell.id} 
              className={cn(
                "rounded-sm transition-all hover:scale-110 hover:shadow-lg cursor-pointer",
                cell.value > 0.8 ? "bg-primary" : 
                cell.value > 0.6 ? "bg-primary/80" :
                cell.value > 0.4 ? "bg-primary/60" :
                cell.value > 0.2 ? "bg-primary/40" : "bg-primary/10"
              )}
            />
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-outline">低误差</span>
            <div className="flex h-1.5 w-32 bg-gradient-to-r from-primary/5 to-primary rounded-full"></div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-outline">高饱和</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono italic text-on-surface-variant">检测到 42 个离群点 (共 2,400 个张量)</span>
            <button className="text-primary text-[10px] font-bold uppercase font-mono tracking-widest hover:underline decoration-2 underline-offset-4">查看详细清单</button>
          </div>
        </div>
      </div>
    </div>
  );
};
