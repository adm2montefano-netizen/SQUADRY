
export type ProjectStatus = 'NO_PRAZO' | 'EM_ATRASO' | 'ADIANTADA';

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Task {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  progress: number;
  dependencies?: string[];
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELAYED';
  responsible: string;
  checklist?: ChecklistItem[];
}

export interface PhotoEntry {
  id: string;
  url: string;
  date: string;
  stage: string;
  description: string;
  technicalNotes?: string;
  responsible: string;
  lat?: number;
  lng?: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'GERAL' | 'URGENTE' | 'MATERIAL' | 'REUNIAO';
  author: string;
}

export type WorkerType = 'EMPREITEIRA' | 'AVULSO';

export interface Worker {
  id: string;
  name: string;
  role: string;
  type: WorkerType;
  company?: string;
  document?: string;
  phone?: string;
  status: 'ATIVO' | 'INATIVO';
  entryDate: string;
}

export type RiskLevel = 'BAIXO' | 'MEDIO' | 'ALTO' | 'CRITICO';
export type RiskCategory = 'ESTRUTURAL' | 'SEGURANCA' | 'AMBIENTAL' | 'FINANCEIRO';

export interface Risk {
  id: string;
  title: string;
  description: string;
  category: RiskCategory;
  level: RiskLevel;
  mitigationPlan: string;
  status: 'ATIVO' | 'MITIGADO';
  identifiedAt: string;
  identifiedBy: string;
}

export type FileCategory = 'PROJETOS' | 'ADMINISTRACAO';

export interface ProjectFile {
  id: string;
  name: string;
  category: FileCategory;
  uploadDate: string;
  size: string;
  url: string;
  author: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  clientEmail?: string;
  completion: number;
  status: ProjectStatus;
  location: string;
  lat?: number;
  lng?: number;
  startDate: string;
  estimatedEndDate: string;
  estimatedCost?: number;
  tasks: Task[];
  photos: PhotoEntry[];
  notes: Note[];
  staff: Worker[];
  risks: Risk[];
  files: ProjectFile[];
}

export type ViewType = 'WELCOME' | 'PROJECTS' | 'NEW_PROJECT' | 'DASHBOARD' | 'PHOTOS' | 'GANTT' | 'STAGES' | 'REPORTS' | 'AI_LOG' | 'NOTES' | 'COMPASS' | 'STAFF' | 'RISKS' | 'MAP' | 'FILES' | 'CALC';
