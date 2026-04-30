import React from 'react';
import { 
  Download, 
  Eye, 
  XOctagon, 
  Check, 
  RefreshCw, 
  Timer, 
  Save, 
  Terminal as TerminalIcon 
} from 'lucide-react';
import { cn } from '../lib/utils';

export const MonitorView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <p className="text-xs font-bold text-primary tracking-wide">任务实时执行中</p>
          </div>
          <h3 className="text-4xl font-black text-on-surface tracking-tight uppercase">QTZ-8842-X</h3>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-surface-container text-on-surface-variant text-sm font-medium rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-all flex items-center gap-2">
            <Download className="w-4 h-4" /> 下载日志
          </button>
          <button className="px-5 py-2.5 bg-surface-container text-on-surface-variant text-sm font-medium rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-all flex items-center gap-2">
            <Eye className="w-4 h-4" /> 查看结果
          </button>
          <button className="px-5 py-2.5 bg-error/10 text-error text-sm font-medium rounded-lg border border-error/30 hover:bg-error/20 transition-all flex items-center gap-2">
            <XOctagon className="w-4 h-4" /> 停止任务
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-5 space-y-8">
          <div className="bg-surface-container-low rounded-xl p-8 space-y-8">
            <div>
              <div className="flex justify-between items-end mb-4">
                <h4 className="text-sm font-bold text-on-surface-variant">总体进度</h4>
                <span className="text-3xl font-black text-primary">64%</span>
              </div>
              <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full tech-gradient shadow-[0_0_15px_rgba(175,198,255,0.3)]" style={{ width: '64%' }}></div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-outline uppercase tracking-widest pb-2 border-b border-white/5">当前阶段</h4>
              
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Check className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-on-surface">加载模型权重</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">已完成</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Check className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-on-surface">检测网络层级</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">已完成</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-on-surface">执行量化处理</span>
                    <span className="text-[10px] font-bold text-primary">进行中 (42%)</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '42%' }}></div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 opacity-40">
                <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-outline">
                  <Timer className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-on-surface">校准误差分析</span>
                    <span className="text-[10px] font-bold">等待中</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 opacity-40">
                <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-outline">
                  <Save className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-on-surface">保存 GGUF 文件</span>
                    <span className="text-[10px] font-bold">等待中</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-6 border border-white/5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-outline uppercase font-bold mb-1">模型名称</p>
                <p className="text-sm font-bold truncate">LLaMA-3-70B-Instruct</p>
              </div>
              <div>
                <p className="text-[10px] text-outline uppercase font-bold mb-1">量化级别</p>
                <p className="text-sm font-bold text-primary">4-bit INT4</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col">
          <div className="bg-surface-container-lowest flex-1 rounded-xl flex flex-col overflow-hidden border border-white/5">
            <div className="bg-surface-container-low px-6 py-4 flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-3">
                <TerminalIcon className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-bold text-on-surface-variant">系统实时日志</h4>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-outline flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> 4 警告
                </span>
                <span className="text-[10px] font-bold text-outline flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> 128 信息
                </span>
              </div>
            </div>
            <div className="flex-1 p-6 font-mono text-xs overflow-y-auto space-y-1 leading-relaxed bg-surface-container-lowest">
              <p className="text-outline/60"><span className="text-primary/60">[14:30:05]</span> INFO: 正在初始化量化内核...</p>
              <p className="text-outline/60"><span className="text-primary/60">[14:30:07]</span> INFO: 模型结构检测完成，共计 70.6B 参数。</p>
              <p className="text-primary"><span className="text-primary/60">[14:30:45]</span> SUCCESS: 权重加载成功，已占用 128.4 GB 显存。</p>
              <p className="text-outline/60"><span className="text-primary/60">[14:31:00]</span> INFO: 开始 K-Quants 第一轮扫描...</p>
              <p className="text-tertiary"><span className="text-primary/60">[14:32:15]</span> WARNING: 检测到层 'model.layers.14.mlp.down_proj' 存在离群值，正在归一化...</p>
              <p className="text-outline/60"><span className="text-primary/60">[14:32:18]</span> INFO: 正在量化网络层 model.layers.15/80...</p>
              <p className="text-outline/60"><span className="text-primary/60">[14:33:12]</span> INFO: 正在量化网络层 model.layers.17/80...</p>
              <p className="text-outline/60"><span className="text-primary/60">[14:34:55]</span> INFO: 正在量化网络层 model.layers.20/80...</p>
              <p className="text-primary"><span className="text-primary/60">[14:35:48]</span> INFO: 已在第 21 层创建检查点。</p>
              <p className="text-outline/60"><span className="text-primary/60">[14:37:12]</span> INFO: 正在量化网络层 model.layers.24/80...</p>
              <p className="text-outline italic opacity-60">扫描新日志中...</p>
              <div className="h-3 w-1.5 bg-primary inline-block ml-1 animate-pulse"></div>
            </div>
            <div className="bg-surface-container-high px-4 py-2 border-t border-white/5 flex justify-between items-center">
              <span className="text-[9px] text-outline uppercase tracking-widest font-bold">已锁定底部滚动</span>
              <div className="flex gap-4">
                <button className="text-[10px] text-primary hover:underline font-bold">清除控制台</button>
                <button className="text-[10px] text-primary hover:underline font-bold">导出 .LOG</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
