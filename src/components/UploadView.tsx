import React from 'react';
import { Upload, FileText, Pause, X, CheckCircle2, Database, Info, ShieldCheck } from 'lucide-react';

export const UploadView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col space-y-1">
        <span className="text-[10px] font-mono text-primary uppercase tracking-[0.3em]">资产导入协议</span>
        <h3 className="text-3xl font-black text-on-surface tracking-tight">模型文件上传</h3>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-6">
          <div className="group relative bg-surface-container/30 p-16 flex flex-col items-center justify-center border-2 border-dashed border-outline-variant hover:border-primary/50 transition-all duration-500 rounded-xl cursor-pointer min-h-[380px]">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center border border-outline-variant/30 group-hover:scale-105 group-hover:border-primary transition-all duration-300">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-3">
                <h4 className="text-xl font-bold">拖拽模型文件至此 或 点击上传</h4>
                <div className="flex items-center justify-center space-x-2 text-on-surface-variant font-mono text-xs uppercase tracking-widest">
                  <span className="opacity-60">支持格式:</span>
                  <span className="text-primary/80">.bin / .safetensors / .pth</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container/20 border border-white/5 p-6 rounded-xl space-y-4">
            <div className="flex justify-between items-center px-1">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">当前上传状态</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">队列: 1/1</span>
            </div>
            
            <div className="bg-surface-container-low p-5 rounded-lg border border-white/5">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <h5 className="text-sm font-bold truncate max-w-[240px]">llama-3-70b-v2.safetensors</h5>
                    <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest mt-1">134.2 GB • 上传中...</p>
                  </div>
                </div>
                <div className="flex space-x-1">
                  <button className="p-1.5 hover:bg-surface-container-high rounded text-on-surface-variant transition-colors"><Pause className="w-4 h-4" /></button>
                  <button className="p-1.5 hover:bg-surface-container-high rounded text-error/80 transition-colors"><X className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="space-y-3">
                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary shadow-[0_0_8px_rgba(175,198,255,0.4)] transition-all duration-300" style={{ width: '64%' }}></div>
                </div>
                <div className="grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <div className="flex flex-col">
                    <span className="text-on-surface-variant mb-0.5">上传进度</span>
                    <span className="text-primary font-bold">64% (85.8 GB)</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-on-surface-variant mb-0.5">上传速度</span>
                    <span className="text-on-surface font-bold">45.2 MB/s</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-on-surface-variant mb-0.5">剩余时间</span>
                    <span className="text-on-surface font-bold">18分 12秒</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-surface-container/50 border border-white/5 p-6 rounded-xl">
            <h4 className="font-bold text-xs mb-5 text-on-surface-variant border-b border-white/5 pb-3">上次上传结果</h4>
            <div className="space-y-5">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-on-surface-variant">状态</p>
                  <p className="text-sm font-bold text-primary">导入完成</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-4 pt-2">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-on-surface-variant mb-1">文件名称</p>
                  <p className="text-xs font-bold truncate">mixtral-8x7b-instruct.bin</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-on-surface-variant mb-1">文件大小</p>
                  <p className="text-xs font-bold">46.5 GB</p>
                </div>
              </div>
              <div className="pt-4 space-y-2">
                <button className="w-full py-3 bg-primary text-on-primary font-bold text-xs font-mono uppercase tracking-widest rounded hover:brightness-110 transition-all">开始量化</button>
                <button className="w-full py-3 border border-outline-variant/30 text-on-surface-variant font-bold text-xs font-mono uppercase tracking-widest rounded hover:text-white hover:border-white/30 transition-all">继续上传</button>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low border border-white/5 p-6 rounded-xl space-y-4">
            <h4 className="font-bold text-[10px] text-primary uppercase tracking-[0.2em]">上传指南</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Info className="w-4 h-4 text-on-surface-variant mt-0.5" />
                <p className="text-[11px] text-on-surface-variant leading-relaxed">确保模型权重为标准的 FP16 或 BF16 精度，以获得最佳量化效果。</p>
              </li>
              <li className="flex items-start space-x-3">
                <ShieldCheck className="w-4 h-4 text-on-surface-variant mt-0.5" />
                <p className="text-[11px] text-on-surface-variant leading-relaxed">所有资产在存储时均已加密，并在隔离的量化环境中处理。</p>
              </li>
            </ul>
          </div>

          <div className="bg-surface-container-high rounded-xl p-5 border border-white/5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-1">存储容量</p>
              <p className="text-xl font-black tracking-tighter">1.2 PB <span className="text-[10px] font-normal text-on-surface-variant">/ 2.5 PB</span></p>
            </div>
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-white/5">
              <Database className="w-5 h-5 text-primary/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
