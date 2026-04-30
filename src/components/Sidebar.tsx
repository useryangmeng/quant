import React from 'react';
import { 
  LayoutDashboard, 
  CloudUpload, 
  Settings2, 
  Activity, 
  BarChart3, 
  History, 
  Settings,
  Terminal
} from 'lucide-react';
import { cn } from '../lib/utils';

export type ViewType = 'dashboard' | 'upload' | 'config' | 'monitor' | 'results' | 'history' | 'settings';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: '工作台', icon: LayoutDashboard },
    { id: 'upload', label: '模型上传', icon: CloudUpload },
    { id: 'config', label: '量化配置', icon: Settings2 },
    { id: 'monitor', label: '任务监控', icon: Activity },
    { id: 'results', label: '量化结果', icon: BarChart3 },
    { id: 'history', label: '历史记录', icon: History },
  ] as const;

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container-low shadow-2xl shadow-black/50 flex flex-col py-6 z-50">
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-8 h-8 tech-gradient rounded-sm flex items-center justify-center">
          <Terminal className="w-5 h-5 text-on-primary" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-on-surface leading-none">Editorial Intelligence</h1>
          <p className="text-[10px] font-mono uppercase tracking-wider text-on-surface-variant opacity-70 mt-1">量化工作坊</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={cn(
              "w-full flex items-center px-6 py-3 transition-all duration-200 group relative",
              currentView === item.id 
                ? "bg-surface-container-high text-primary border-l-4 border-primary-container" 
                : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
            )}
          >
            <item.icon className={cn("mr-3 w-5 h-5", currentView === item.id ? "text-primary" : "group-hover:text-primary")} />
            <span className="font-mono text-xs uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
        
        <button
          onClick={() => onViewChange('settings')}
          className={cn(
            "w-full flex items-center px-6 py-3 transition-all duration-200 group mt-auto",
            currentView === 'settings' 
              ? "bg-surface-container-high text-primary border-l-4 border-primary-container" 
              : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          )}
        >
          <Settings className={cn("mr-3 w-5 h-5", currentView === 'settings' ? "text-primary" : "group-hover:text-primary")} />
          <span className="font-mono text-xs uppercase tracking-wider">系统设置</span>
        </button>
      </nav>

      <div className="px-6 mt-auto">
        <div className="bg-surface-container p-4 rounded-lg flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-container/20 overflow-hidden">
            <img 
              alt="User Avatar" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgLqQp0xh0kcgU1h5Z7LbJyONFnYVDbNZehfn96c1XvNLPfDa8HTf3KVqQh0cpjCGAw8cgqwnvm553TdAxTYtutjeCMvWuxTOIWIE-ZtUpEw3Nggro5HyNOvIrCWwVZx-LFEvNhW4Zj46vuavRpe_9xM6kWfUOEEYJQtblbEhY_RrIoJJb1z_cvkIAvqCpTfpuJjuCsLxrhVA7h4oiBGjJ52nISylWscgGts8rGfRPr_wbvEaOqime7V0B1PIQ9IZ4lUuZJXgrBw"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">系统管理员</p>
            <p className="text-[10px] text-on-surface-variant font-mono uppercase tracking-tighter">标准节点</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
