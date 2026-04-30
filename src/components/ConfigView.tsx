import React from 'react';
import { 
  Database, 
  Settings2, 
  Cpu, 
  Zap, 
  ChevronDown, 
  Terminal as TerminalIcon,
  Save,
  Play
} from 'lucide-react';

export const ConfigView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <nav className="flex text-[10px] font-mono uppercase tracking-widest text-on-surface-variant mb-2">
          <span className="hover:text-primary cursor-pointer">项目 Alpha</span>
          <span className="mx-2">/</span>
          <span className="text-primary">任务参数配置</span>
        </nav>
        <h2 className="text-3xl font-extrabold tracking-tighter text-on-surface">任务参数配置</h2>
        <p className="text-on-surface-variant mt-1">配置模型优化所需的比特精度与目标硬件参数。</p>
      </div>

      <div className="space-y-6">
        <section className="bg-surface-container rounded-xl p-8 border border-white/5">
          <div className="flex items-center gap-2 mb-6">
            <Database className="w-5 h-5 text-primary" />
            <h3 className="font-mono text-sm font-bold tracking-wider text-on-surface">模型选择</h3>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <label className="block text-xs font-mono text-outline mb-2">主模型来源</label>
              <div className="relative">
                <select className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-3 px-4 text-on-surface focus:ring-1 focus:ring-primary appearance-none transition-all">
                  <option>Llama-3-70B-Instruct-v1.0.safetensors</option>
                  <option>Mistral-Large-2407-F16.bin</option>
                  <option>Gemma-2-9b-it-Base</option>
                  <option>Qwen2-72B-Chat-HF</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline w-5 h-5" />
              </div>
            </div>
            <div className="flex items-end">
              <div className="w-full grid grid-cols-2 gap-3">
                <div className="bg-surface-container-lowest p-3 rounded border-l-2 border-primary">
                  <p className="text-[10px] text-outline uppercase">参数量</p>
                  <p className="text-sm font-bold">70.6B</p>
                </div>
                <div className="bg-surface-container-lowest p-3 rounded border-l-2 border-tertiary">
                  <p className="text-[10px] text-outline uppercase">源格式</p>
                  <p className="text-sm font-bold">BF16</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container rounded-xl p-8 border border-white/5">
          <div className="flex items-center gap-2 mb-6">
            <Settings2 className="w-5 h-5 text-primary" />
            <h3 className="font-mono text-sm font-bold tracking-wider text-on-surface">量化参数</h3>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-mono text-outline">量化位宽</label>
              <div className="grid grid-cols-1 gap-2">
                <button className="py-2.5 px-4 rounded border-2 border-primary text-primary font-bold text-xs bg-primary/5">W4A4KV4</button>
                <button className="py-2.5 px-4 rounded border border-outline-variant/40 text-on-surface-variant font-bold text-xs hover:bg-surface-container-high">W8A8KV8</button>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-mono text-outline">Prefix Token 数量</label>
              <div className="relative">
                <input className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2.5 px-4 text-on-surface focus:ring-1 focus:ring-primary" type="number" defaultValue="1024"/>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-outline uppercase">Tokens</span>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-mono text-outline">校准数据集</label>
              <div className="relative">
                <select className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2.5 px-4 text-on-surface focus:ring-1 focus:ring-primary appearance-none">
                  <option>WikiText-2-Raw-v1</option>
                  <option>Pile-10k-Validation</option>
                  <option>C4-RealNew-Like</option>
                  <option>自定义上传...</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-mono text-outline">硬件平台</label>
              <div className="flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-lowest border-2 border-primary rounded-lg">
                  <Cpu className="w-5 h-5 text-primary" />
                  <span className="text-xs font-bold font-mono">NVIDIA</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-low border border-outline-variant/30 rounded-lg hover:border-primary transition-colors">
                  <Zap className="w-5 h-5 text-outline" />
                  <span className="text-xs font-bold font-mono">昇腾 NPU</span>
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-mono text-outline">异常值检测</label>
              <div className="flex items-center justify-between bg-surface-container-low border border-outline-variant/30 rounded-lg py-3 px-4">
                <span className="text-xs text-on-surface-variant font-medium">开启增强敏感度模式</span>
                <button className="relative inline-flex h-5 w-10 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none bg-primary">
                  <span className="translate-x-5 pointer-events-none inline-block h-4 w-4 transform rounded-full bg-on-primary shadow ring-0 transition duration-200 ease-in-out"></span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-end items-center gap-4 py-4">
          <button className="px-6 py-2.5 text-xs font-bold text-outline hover:text-on-surface transition-colors">重置</button>
          <button className="px-6 py-2.5 text-xs font-bold border border-outline-variant rounded-lg hover:bg-white/5 transition-all text-on-surface flex items-center gap-2">
            <Save className="w-4 h-4" /> 保存配置
          </button>
          <button className="px-10 py-3 tech-gradient text-on-primary font-black text-xs uppercase tracking-widest rounded-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2">
            <Play className="w-4 h-4 fill-current" /> 提交任务
          </button>
        </div>

        <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-white/5">
          <div className="p-3 bg-surface-container flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TerminalIcon className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-outline">系统配置日志</span>
            </div>
          </div>
          <div className="p-4 font-mono text-[10px] leading-relaxed text-outline-variant h-28 overflow-y-auto">
            <p className="text-primary"><span className="text-outline">[10:24:02]</span> 系统: 正在初始化量化工作站核心 v2.1.0-beta...</p>
            <p><span className="text-outline">[10:24:06]</span> 加载器: 找到 4 个有效的模型权重文件。</p>
            <p className="text-tertiary"><span className="text-outline">[10:24:12]</span> 警告: Node_04 上的 VRAM 可用性接近峰值阈值 (92%)。</p>
            <p><span className="text-outline">[10:24:15]</span> 就绪: 等待参数提交。</p>
          </div>
        </div>
      </div>
    </div>
  );
};
