
import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import PhotoLog from './components/PhotoLog';
import GanttChart from './components/GanttChart';
import AIDailyLog from './components/AIDailyLog';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import StagesControl from './components/StagesControl';
import ReportsGenerator from './components/ReportsGenerator';
import Notes from './components/Notes';
import Compass from './components/Compass';
import StaffControl from './components/StaffControl';
import RiskManagement from './components/RiskManagement';
import WelcomeScreen from './components/WelcomeScreen';
import MapControl from './components/MapControl';
import FileManagement from './components/FileManagement';
import CalculatorComponent from './components/Calculator';
import { ViewType, Project, PhotoEntry, Task, Note, Worker, Risk, ProjectFile } from './types';
import { MOCK_PROJECTS } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('WELCOME');
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const activeProject = useMemo(() => 
    projects.find(p => p.id === selectedProjectId) || projects[0]
  , [projects, selectedProjectId]);

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    setActiveView('DASHBOARD');
  };

  const handleUpdateTasks = (projectId: string, tasks: Task[]) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        // Recalculate overall completion based on tasks
        const avgProgress = tasks.length > 0 
          ? Math.round(tasks.reduce((acc, t) => acc + t.progress, 0) / tasks.length) 
          : 0;
        return { ...p, tasks, completion: avgProgress };
      }
      return p;
    }));
  };

  const handleAddPhoto = (projectId: string, photo: PhotoEntry) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, photos: [photo, ...p.photos] };
      }
      return p;
    }));
  };

  const handleAddNote = (projectId: string, note: Note) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, notes: [note, ...p.notes] };
      }
      return p;
    }));
  };

  const handleDeleteNote = (projectId: string, noteId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, notes: p.notes.filter(n => n.id !== noteId) };
      }
      return p;
    }));
  };

  const handleAddWorker = (projectId: string, worker: Worker) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, staff: [...(p.staff || []), worker] };
      }
      return p;
    }));
  };

  const handleAddRisk = (projectId: string, risk: Risk) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, risks: [...(p.risks || []), risk] };
      }
      return p;
    }));
  };

  const handleUpdateRiskStatus = (projectId: string, riskId: string, status: 'ATIVO' | 'MITIGADO') => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { 
          ...p, 
          risks: (p.risks || []).map(r => r.id === riskId ? { ...r, status } : r) 
        };
      }
      return p;
    }));
  };

  const handleAddFile = (projectId: string, file: ProjectFile) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, files: [...(p.files || []), file] };
      }
      return p;
    }));
  };

  const handleDeleteFile = (projectId: string, fileId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, files: (p.files || []).filter(f => f.id !== fileId) };
      }
      return p;
    }));
  };

  const handleSaveNewProject = (projectData: Partial<Project>) => {
    const newProject: Project = {
      ...projectData as Project,
      id: 'p' + (projects.length + 1),
      completion: 0,
      status: 'NO_PRAZO',
      tasks: [
        { id: 't-new-1', name: 'Mobilização', startDate: new Date().toISOString(), endDate: new Date().toISOString(), progress: 0, status: 'PENDING', responsible: 'Engenheiro Responsável' },
        { id: 't-new-2', name: 'Fundação', startDate: new Date().toISOString(), endDate: new Date().toISOString(), progress: 0, status: 'PENDING', responsible: 'Engenheiro Responsável' }
      ],
      photos: [],
      notes: [],
      staff: [],
      risks: [],
      files: []
    };
    setProjects([newProject, ...projects]);
    setSelectedProjectId(newProject.id);
    setActiveView('DASHBOARD');
  };

  const renderView = () => {
    switch (activeView) {
      case 'WELCOME':
        return <WelcomeScreen onLogin={() => setActiveView('PROJECTS')} />;
      case 'PROJECTS':
        return (
          <ProjectList 
            projects={projects} 
            onSelectProject={handleSelectProject} 
            onNewProject={() => setActiveView('NEW_PROJECT')} 
          />
        );
      case 'NEW_PROJECT':
        return (
          <ProjectForm 
            onSave={handleSaveNewProject} 
            onCancel={() => setActiveView('PROJECTS')} 
          />
        );
      case 'DASHBOARD':
        return <Dashboard project={activeProject} />;
      case 'PHOTOS':
        return <PhotoLog project={activeProject} onAddPhoto={(photo) => handleAddPhoto(activeProject.id, photo)} />;
      case 'GANTT':
        return <GanttChart project={activeProject} />;
      case 'AI_LOG':
        return <AIDailyLog project={activeProject} />;
      case 'STAGES':
        return <StagesControl project={activeProject} onUpdateTasks={(tasks) => handleUpdateTasks(activeProject.id, tasks)} />;
      case 'FILES':
        return (
          <FileManagement 
            project={activeProject} 
            onAddFile={(file) => handleAddFile(activeProject.id, file)} 
            onDeleteFile={(id) => handleDeleteFile(activeProject.id, id)}
          />
        );
      case 'CALC':
        return <CalculatorComponent />;
      case 'RISKS':
        return (
          <RiskManagement 
            project={activeProject} 
            onAddRisk={(risk) => handleAddRisk(activeProject.id, risk)}
            onUpdateRiskStatus={(id, status) => handleUpdateRiskStatus(activeProject.id, id, status)}
          />
        );
      case 'STAFF':
        return (
          <StaffControl 
            project={activeProject} 
            onAddWorker={(worker) => handleAddWorker(activeProject.id, worker)}
            onUpdateWorkerStatus={() => {}} 
          />
        );
      case 'MAP':
        return <MapControl project={activeProject} />;
      case 'NOTES':
        return (
          <Notes 
            project={activeProject} 
            onAddNote={(note) => handleAddNote(activeProject.id, note)} 
            onDeleteNote={(id) => handleDeleteNote(activeProject.id, id)}
          />
        );
      case 'COMPASS':
        return <Compass />;
      case 'REPORTS':
        return <ReportsGenerator project={activeProject} />;
      default:
        return <ProjectList projects={projects} onSelectProject={handleSelectProject} onNewProject={() => setActiveView('NEW_PROJECT')} />;
    }
  };

  // Do not wrap in Layout if it's the welcome screen
  if (activeView === 'WELCOME') {
    return renderView();
  }

  return (
    <Layout 
      activeView={activeView} 
      setActiveView={setActiveView}
      projectName={activeProject?.name}
      onGoToProjects={() => setActiveView('PROJECTS')}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
