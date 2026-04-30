/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar, ViewType } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardView } from './components/DashboardView';
import { UploadView } from './components/UploadView';
import { ConfigView } from './components/ConfigView';
import { MonitorView } from './components/MonitorView';
import { ResultsView } from './components/ResultsView';
import { HistoryView } from './components/HistoryView';
import { SettingsView } from './components/SettingsView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'upload':
        return <UploadView />;
      case 'config':
        return <ConfigView />;
      case 'monitor':
        return <MonitorView />;
      case 'results':
        return <ResultsView />;
      case 'history':
        return <HistoryView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-primary selection:text-on-primary">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="pl-64 flex flex-col min-h-screen">
        <TopBar />
        
        <main className="flex-1 mt-16 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
        
        <footer className="px-8 py-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">
          <div className="flex gap-6">
            <span>© 2024 Editorial Intelligence</span>
            <span>v2.1.0-beta.4</span>
          </div>
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              系统状态: 正常
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              节点连接: 12/12
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
