import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Architecture } from './components/Architecture';
import { BottomNav } from './components/BottomNav';
import { TodayView } from './components/TodayView';
import { GlobalTasks } from './components/GlobalTasks';
import { TwoWeekCalendar } from './components/TwoWeekCalendar';
import { Dashboard } from './components/Dashboard';
import { FinanceView } from './components/FinanceView'; // Import new view
import { projects as initialProjects, tasks as initialTasks, schedule as initialSchedule, financeData } from './data';
import { Task } from './types';

// Updated States for the new flow
export type ViewState = 'today' | 'global' | 'global_detail' | 'finance' | 'calendar' | 'dashboard' | 'architecture' | 'settings' | 'project';

function App() {
  // Mobile default is 'today'
  const [currentView, setCurrentView] = useState<ViewState>('today');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  
  const projects = initialProjects;
  const schedule = initialSchedule;

  const handleToggleTaskStatus = (id: string) => {
    setTasks(prevTasks => prevTasks.map(task => {
      if (task.id === id) {
        const newStatus = task.status === 'completed' ? 'pending' : 'completed';
        return { ...task, status: newStatus };
      }
      return task;
    }));
  };

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    if (view !== 'global' && view !== 'global_detail' && view !== 'project') {
      setActiveProjectId(null);
    }
  };

  const handleSidebarNavigate = (view: any, projectId: string | null) => {
    setCurrentView(view);
    setActiveProjectId(projectId);
    // If selecting a project from sidebar, we treat it as Global Detail view logic for reusing components or Dashboard filter
    if (view === 'project' && projectId) {
       // On desktop 'project' view might show dashboard filtered by project
       // or we can reuse GlobalTasks in detail mode. 
       // For this app structure, let's map 'project' to 'global_detail' or 'dashboard' with activeID
       // Let's use Dashboard with activeProjectId for desktop view consistency
       setCurrentView('dashboard');
    }
  };

  const handleSelectProject = (projectId: string | null) => {
    if (projectId) {
      setActiveProjectId(projectId);
      setCurrentView('global_detail');
    } else {
      setActiveProjectId(null);
      setCurrentView('global');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      // --- Mobile Main Screens ---
      case 'today':
        return <TodayView tasks={tasks} schedule={schedule} projects={projects} onToggleTaskStatus={handleToggleTaskStatus} />;
      
      case 'global':
      case 'global_detail':
        return (
          <GlobalTasks 
            projects={projects} 
            tasks={tasks} 
            activeProjectId={activeProjectId} 
            onSelectProject={handleSelectProject}
            onToggleTaskStatus={handleToggleTaskStatus}
          />
        );

      case 'finance':
        return <FinanceView data={financeData} />;

      case 'calendar':
        return <TwoWeekCalendar schedule={schedule} tasks={tasks} />;

      // --- Desktop / Legacy Screens ---
      case 'dashboard':
      case 'project': // Reuse dashboard for project view
        return (
          <Dashboard 
            activeProjectId={activeProjectId}
            projects={projects}
            tasks={tasks}
            schedule={schedule}
            onToggleTaskStatus={handleToggleTaskStatus}
          />
        );
      case 'architecture':
        return <Architecture />;
      default:
        return <TodayView tasks={tasks} schedule={schedule} projects={projects} onToggleTaskStatus={handleToggleTaskStatus} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <div className="flex h-screen overflow-hidden">
        
        {/* Desktop Sidebar */}
        <Sidebar 
          projects={projects}
          activeProjectId={activeProjectId}
          currentView={currentView as any} 
          onNavigate={handleSidebarNavigate}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          
          {/* Mobile Header (Hidden in Today view for cleaner look, handled inside components) */}
          <div className="hidden lg:flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950">
             <span className="font-bold text-zinc-100">KIRA CORE DESKTOP</span>
          </div>

          <main className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            {renderContent()}
          </main>

          {/* Mobile Bottom Navigation - Now with Finance */}
          <BottomNav currentView={currentView} onNavigate={handleNavigate} />
        </div>
      </div>
    </div>
  );
}

export default App;
