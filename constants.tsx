
import { Project } from './types';

export const COLORS = {
  primary: '#003B5C', // Petroleum Blue
  secondary: '#FF6B00', // Safety Orange
  concrete: '#7F8C8D', // Concrete Gray
  background: '#FFFFFF',
};

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Edifício Horizon Blue',
    client: 'Incorporadora Skyline',
    clientEmail: 'contato@skyline.com.br',
    completion: 65,
    status: 'NO_PRAZO',
    location: 'Av. Paulista, 1000 - São Paulo, SP',
    lat: -23.5614,
    lng: -46.6559,
    startDate: '2023-10-01',
    estimatedEndDate: '2025-06-30',
    estimatedCost: 15000000,
    tasks: [
      { 
        id: 't1', 
        name: 'Fundação', 
        startDate: '2023-10-01', 
        endDate: '2023-12-15', 
        progress: 100, 
        status: 'COMPLETED', 
        responsible: 'Eng. Roberto',
        checklist: [
          { id: 'c1', text: 'Escavação concluída', completed: true },
          { id: 'c2', text: 'Armação de sapatas', completed: true },
          { id: 'c3', text: 'Concretagem das bases', completed: true }
        ]
      },
      { 
        id: 't2', 
        name: 'Estrutura', 
        startDate: '2023-12-16', 
        endDate: '2024-05-30', 
        progress: 100, 
        status: 'COMPLETED', 
        responsible: 'Eng. Roberto',
        checklist: [
          { id: 'c4', text: 'Lajes do 1º ao 5º andar', completed: true },
          { id: 'c5', text: 'Pilares centrais', completed: true }
        ]
      },
      { 
        id: 't3', 
        name: 'Alvenaria', 
        startDate: '2024-06-01', 
        endDate: '2024-10-20', 
        progress: 45, 
        status: 'IN_PROGRESS', 
        responsible: 'Eng. Sarah',
        checklist: [
          { id: 'c6', text: 'Levantamento 1º andar', completed: true },
          { id: 'c7', text: 'Levantamento 2º andar', completed: true },
          { id: 'c8', text: 'Vergas e contravergas', completed: false }
        ]
      },
      { id: 't4', name: 'Elétrica', startDate: '2024-09-15', endDate: '2024-12-15', progress: 10, status: 'IN_PROGRESS', responsible: 'Tec. Marcos' },
      { id: 't5', name: 'Hidráulica', startDate: '2024-09-20', endDate: '2024-12-30', progress: 5, status: 'IN_PROGRESS', responsible: 'Tec. Marcos' },
      { id: 't6', name: 'Acabamento', startDate: '2025-01-01', endDate: '2025-06-30', progress: 0, status: 'PENDING', responsible: 'Arq. Julia' },
    ],
    photos: [
      { 
        id: 'ph1', 
        url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop', 
        date: '2024-10-25', 
        stage: 'Alvenaria', 
        description: 'Levantamento de paredes do 4º pavimento concluído.', 
        technicalNotes: 'Verificada prumo e nível em todas as fiadas. Argamassa de assentamento dentro do tempo de pega.',
        responsible: 'Mestre Gilberto',
        lat: -23.5615,
        lng: -46.6560
      }
    ],
    notes: [
      {
        id: 'n1',
        title: 'Atraso na entrega de cimento',
        content: 'Fornecedor informou que o lote de 200 sacos chegará apenas na quarta-feira devido a problemas na logística.',
        date: '2024-10-26',
        category: 'MATERIAL',
        author: 'Mestre Gilberto'
      }
    ],
    staff: [
      { id: 'w1', name: 'Gilberto Santos', role: 'Mestre de Obras', type: 'EMPREITEIRA', company: 'Construtora Rocha', phone: '(11) 98888-7777', status: 'ATIVO', entryDate: '2023-10-01' },
      { id: 'w2', name: 'Marcos Oliveira', role: 'Eletricista', type: 'AVULSO', phone: '(11) 97777-6666', status: 'ATIVO', entryDate: '2024-09-15' },
      { id: 'w3', name: 'Ricardo Lima', role: 'Servente', type: 'EMPREITEIRA', company: 'LocaServ', status: 'ATIVO', entryDate: '2024-06-01' },
    ],
    risks: [
      {
        id: 'r1',
        title: 'Instabilidade de Talude Lateral',
        description: 'Risco de deslizamento parcial após chuvas intensas na face oeste.',
        category: 'ESTRUTURAL',
        level: 'ALTO',
        mitigationPlan: 'Reforço de contenção e drenagem superficial imediata.',
        status: 'ATIVO',
        identifiedAt: '2024-10-15',
        identifiedBy: 'Eng. Roberto'
      },
      {
        id: 'r2',
        title: 'Ausência de EPC em vãos de elevador',
        description: 'Vãos de elevador desprotegidos no 5º pavimento.',
        category: 'SEGURANCA',
        level: 'CRITICO',
        mitigationPlan: 'Instalação imediata de guarda-corpo e sinalização de isolamento.',
        status: 'ATIVO',
        identifiedAt: '2024-10-20',
        identifiedBy: 'Tec. Segurança Marcos'
      }
    ],
    files: [
      {
        id: 'f1',
        name: 'Projeto_Estrutural_Final.pdf',
        category: 'PROJETOS',
        uploadDate: '2023-11-10',
        size: '12.4 MB',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        author: 'Eng. Roberto'
      },
      {
        id: 'f2',
        name: 'Contrato_Skyline_Horizon.pdf',
        category: 'ADMINISTRACAO',
        uploadDate: '2023-10-05',
        size: '2.1 MB',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        author: 'Adm. Luana'
      }
    ]
  },
  {
    id: 'p2',
    name: 'Residencial Vila Verde',
    client: 'Guto & Família',
    clientEmail: 'guto.verde@gmail.com',
    completion: 12,
    status: 'EM_ATRASO',
    location: 'R. Joaquim Villac, 100 - Campinas, SP',
    lat: -22.9099,
    lng: -47.0626,
    startDate: '2024-08-10',
    estimatedEndDate: '2025-12-15',
    estimatedCost: 850000,
    tasks: [],
    photos: [],
    notes: [],
    staff: [],
    risks: [],
    files: []
  }
];
