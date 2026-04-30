import React from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Trash2,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';

const historyData = [
  { id: 'QTZ-8824-X', name: 'Llama-3-70B-Instruct', level: '4-bit NF4', date: '2024-07-20 14:30', status: '已完成', ppl: '12.42', size: '38.2 GB' },
  { id: 'QTZ-8821-A', name: 'Mistral-Large-v0.3', level: '8-bit INT8', date: '2024-07-19 09:15', status: '已完成', ppl: '8.15', size: '42.1 GB' },
  { id: 'QTZ-8819-B', name: 'Gemma-2-9b-it', level: '4-bit GGUF', date: '2024-07-18 16:45', status: '失败', ppl: '-', size: '-' },
  { id: 'QTZ-8815-C', name: 'Qwen2-72B-Chat', level: '4-bit AWQ', date: '2024-07-17 11:20', status: '已完成', ppl: '14.02', size: '40.5 GB' },
  { id: 'QTZ-8812-D', name: 'Llama-2-13B', level: '2-bit EXL2', date: '2024-07-16 13:10', status: '已完成', ppl: '22.10', size: '4.8 GB' },
  { id: 'QTZ-8808-E', name: 'Phi-3-Mini', level: '4-bit NF4', date: '2024-07-15 10:05', status: '已完成', ppl: '18.45', size: '2.2 GB' },
];

export const HistoryView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black tracking-tight">历史任务记录</h2>
          <p className="text-on-surface-variant mt-1">管理与回顾过往的所有量化实验与产出模型。</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <input 
              className="bg-surface-container border border-outline-variant/30 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary w-64" 
              placeholder="搜索任务或模型..." 
              type="text"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
          </div>
          <button className="p-2 bg-surface-container border border-outline-variant/30 rounded-lg hover:bg-surface-container-high transition-all">
            <Filter className="w-5 h-5 text-on-surface-variant" />
          </button>
          <button className="px-4 py-2 bg-primary text-on-primary font-bold text-sm rounded-lg hover:brightness-110 transition-all flex items-center gap-2">
            <Download className="w-4 h-4" /> 导出 CSV
          </button>
        </div>
      </div>

      <div className="bg-surface-container rounded-xl border border-white/5 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] font-mono uppercase text-on-surface-variant tracking-widest border-b border-white/5">
              <th className="px-6 py-5 font-normal">任务 ID</th>
              <th className="px-6 py-5 font-normal">模型名称</th>
              <th className="px-6 py-5 font-normal">量化配置</th>
              <th className="px-6 py-5 font-normal">完成时间</th>
              <th className="px-6 py-5 font-normal">PPL 精度</th>
              <th className="px-6 py-5 font-normal">文件大小</th>
              <th className="px-6 py-5 font-normal">状态</th>
              <th className="px-6 py-5 font-normal text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {historyData.map((item, i) => (
              <tr key={i} className="text-sm hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4 font-mono text-xs text-primary">{item.id}</td>
                <td className="px-6 py-4 font-bold">{item.name}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-mono border border-white/5">{item.level}</span>
                </td>
                <td className="px-6 py-4 text-xs text-on-surface-variant">{item.date}</td>
                <td className="px-6 py-4 font-mono text-xs">{item.ppl}</td>
                <td className="px-6 py-4 font-mono text-xs">{item.size}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full", 
                      item.status === '已完成' ? 'bg-primary' : 'bg-error'
                    )} />
                    <span className={cn("text-xs", item.status === '失败' && "text-error")}>{item.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-surface-container-high rounded text-on-surface-variant hover:text-primary transition-all"><Eye className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-surface-container-high rounded text-on-surface-variant hover:text-primary transition-all"><Download className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-surface-container-high rounded text-on-surface-variant hover:text-error transition-all"><Trash2 className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-surface-container-high rounded text-on-surface-variant transition-all"><MoreHorizontal className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="p-6 border-t border-white/5 flex justify-between items-center">
          <p className="text-xs text-on-surface-variant font-mono">显示 1-6 条，共 142 条记录</p>
          <div className="flex gap-2">
            <button className="p-2 border border-outline-variant/30 rounded hover:bg-surface-container-high disabled:opacity-30" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded text-xs font-bold">1</button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-surface-container-high rounded text-xs font-bold">2</button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-surface-container-high rounded text-xs font-bold">3</button>
            <span className="flex items-center px-1">...</span>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-surface-container-high rounded text-xs font-bold">24</button>
            <button className="p-2 border border-outline-variant/30 rounded hover:bg-surface-container-high">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
