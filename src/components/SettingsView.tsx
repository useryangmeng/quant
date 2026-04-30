import React from 'react';
import { 
  User, 
  Shield, 
  Database, 
  Cpu, 
  Bell, 
  Globe, 
  Lock,
  Save,
  RefreshCw
} from 'lucide-react';
import { cn } from '../lib/utils';

export const SettingsView: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-black tracking-tight">系统设置</h2>
        <p className="text-on-surface-variant mt-1">管理平台全局配置、节点资源与安全策略。</p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-3 space-y-1">
          {[
            { label: '个人资料', icon: User, active: true },
            { label: '节点管理', icon: Cpu },
            { label: '存储策略', icon: Database },
            { label: '安全审计', icon: Shield },
            { label: '通知提醒', icon: Bell },
            { label: '网络代理', icon: Globe },
          ].map((item, i) => (
            <button 
              key={i} 
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                item.active ? "bg-primary/10 text-primary" : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>

        <div className="col-span-9 space-y-8">
          <section className="bg-surface-container p-6 rounded-xl border border-white/5 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-4">基本信息</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-outline uppercase tracking-wider">用户名</label>
                <input className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-2.5 text-sm focus:ring-1 focus:ring-primary" defaultValue="Admin_Root_01" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-outline uppercase tracking-wider">电子邮箱</label>
                <input className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-2.5 text-sm focus:ring-1 focus:ring-primary" defaultValue="admin@editorial.ai" />
              </div>
              <div className="col-span-2 space-y-2">
                <label className="text-xs font-mono text-outline uppercase tracking-wider">API 访问令牌</label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <input className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-2.5 text-sm font-mono focus:ring-1 focus:ring-primary pr-10" type="password" defaultValue="sk-************************" readOnly />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-white transition-colors">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="px-4 py-2.5 border border-outline-variant rounded-lg text-xs font-bold hover:bg-white/5 transition-all">重新生成</button>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-surface-container p-6 rounded-xl border border-white/5 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-4">安全设置</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">双重身份验证 (2FA)</h4>
                    <p className="text-xs text-on-surface-variant">通过手机验证码或身份验证器增强账户安全。</p>
                  </div>
                </div>
                <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none bg-primary">
                  <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-on-primary shadow ring-0 transition duration-200 ease-in-out"></span>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-tertiary/10 rounded-full flex items-center justify-center text-tertiary">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">会话自动超时</h4>
                    <p className="text-xs text-on-surface-variant">闲置 30 分钟后自动登出当前会话。</p>
                  </div>
                </div>
                <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none bg-outline-variant">
                  <span className="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                </button>
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-4">
            <button className="px-8 py-3 bg-primary text-on-primary font-black text-xs uppercase tracking-widest rounded-lg hover:brightness-110 transition-all flex items-center gap-2">
              <Save className="w-4 h-4" /> 保存所有更改
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
