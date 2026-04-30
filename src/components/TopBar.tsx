import React from 'react';
import { Search, Moon, Bell, HelpCircle } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 z-40 bg-background/80 backdrop-blur-md flex justify-between items-center px-8 border-b border-white/5">
      <div className="flex items-center">
        <h2 className="text-xl font-bold text-on-surface tracking-tight">大模型低比特量化管理平台</h2>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <input 
            className="bg-surface-container-low border-none rounded-sm px-4 py-1.5 text-xs font-mono text-primary focus:ring-1 focus:ring-primary w-64 placeholder:text-on-surface-variant/30" 
            placeholder="全局搜索..." 
            type="text"
          />
          <Search className="absolute right-3 top-1.5 w-4 h-4 text-on-surface-variant/50" />
        </div>
        
        <div className="flex items-center gap-4 text-on-surface-variant">
          <button className="hover:text-on-surface transition-colors">
            <Moon className="w-5 h-5" />
          </button>
          <button className="hover:text-on-surface transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          <button className="hover:text-on-surface transition-colors">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
