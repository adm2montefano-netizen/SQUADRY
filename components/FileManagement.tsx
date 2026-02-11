
import React, { useState } from 'react';
import { 
  FolderOpen, 
  FileText, 
  Upload, 
  Search, 
  Eye, 
  Download, 
  Trash2, 
  X, 
  Plus, 
  FileCheck, 
  Calendar, 
  User, 
  MoreVertical,
  ChevronRight,
  ShieldCheck,
  Building
} from 'lucide-react';
import { Project, ProjectFile, FileCategory } from '../types';

interface FileManagementProps {
  project: Project;
  onAddFile: (file: ProjectFile) => void;
  onDeleteFile: (fileId: string) => void;
}

const FileManagement: React.FC<FileManagementProps> = ({ project, onAddFile, onDeleteFile }) => {
  const [activeCategory, setActiveCategory] = useState<FileCategory | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [viewingFile, setViewingFile] = useState<ProjectFile | null>(null);

  // Form state for new file
  const [newFileData, setNewFileData] = useState({
    name: '',
    category: 'PROJETOS' as FileCategory,
    author: 'Eng. Roberto Silva'
  });

  const files = project.files || [];

  const filteredFiles = files.filter(file => {
    const matchesCategory = activeCategory === 'ALL' || file.category === activeCategory;
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileData.name) return;

    const file: ProjectFile = {
      id: 'f-' + Date.now(),
      name: newFileData.name.endsWith('.pdf') ? newFileData.name : `${newFileData.name}.pdf`,
      category: newFileData.category,
      uploadDate: new Date().toISOString().split('T')[0],
      size: '1.5 MB', // Mock size
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', // Placeholder
      author: newFileData.author
    };

    onAddFile(file);
    setIsUploadModalOpen(false);
    setNewFileData({ name: '', category: 'PROJETOS', author: 'Eng. Roberto Silva' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <FolderOpen className="text-[#003B5C]" /> Arquivos do Projeto
          </h2>
          <p className="text-slate-500 mt-1">Gerencie documentos técnicos, plantas e arquivos administrativos</p>
        </div>
        <button 
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center gap-2 bg-[#FF6B00] text-white px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all font-bold"
        >
          <Upload size={20} /> Fazer Upload PDF
        </button>
      </div>

      {/* Category Tabs & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Categorias</p>
            <button 
              onClick={() => setActiveCategory('ALL')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all ${
                activeCategory === 'ALL' ? 'bg-[#003B5C] text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <FolderOpen size={18} />
                <span className="font-bold text-sm">Todos Arquivos</span>
              </div>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${activeCategory === 'ALL' ? 'bg-white/20' : 'bg-slate-100'}`}>
                {files.length}
              </span>
            </button>
            <button 
              onClick={() => setActiveCategory('PROJETOS')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all ${
                activeCategory === 'PROJETOS' ? 'bg-[#003B5C] text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Building size={18} />
                <span className="font-bold text-sm">Projetos</span>
              </div>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${activeCategory === 'PROJETOS' ? 'bg-white/20' : 'bg-slate-100'}`}>
                {files.filter(f => f.category === 'PROJETOS').length}
              </span>
            </button>
            <button 
              onClick={() => setActiveCategory('ADMINISTRACAO')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all ${
                activeCategory === 'ADMINISTRACAO' ? 'bg-[#003B5C] text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileCheck size={18} />
                <span className="font-bold text-sm">Administração</span>
              </div>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${activeCategory === 'ADMINISTRACAO' ? 'bg-white/20' : 'bg-slate-100'}`}>
                {files.filter(f => f.category === 'ADMINISTRACAO').length}
              </span>
            </button>
          </div>

          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
            <h4 className="text-sm font-bold text-[#003B5C] flex items-center gap-2 mb-2">
              <ShieldCheck size={18} /> Segurança de Dados
            </h4>
            <p className="text-[10px] text-slate-600 leading-relaxed">
              Todos os arquivos PDF são armazenados de forma segura e possuem registro de quem realizou o upload e data de modificação.
            </p>
          </div>
        </div>

        {/* Files Explorer */}
        <div className="lg:col-span-3 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nome do arquivo..."
              className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Arquivo</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Categoria</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Data</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredFiles.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-20 text-center">
                        <div className="flex flex-col items-center gap-3 opacity-20">
                          <FileText size={48} />
                          <p className="font-bold text-slate-800">Nenhum arquivo encontrado</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredFiles.map((file) => (
                      <tr key={file.id} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                              <FileText size={20} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-800">{file.name}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">{file.size} • PDF</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                            file.category === 'PROJETOS' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
                          }`}>
                            {file.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-700">{new Date(file.uploadDate).toLocaleDateString('pt-BR')}</span>
                            <span className="text-[10px] text-slate-400">{file.author}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button 
                              onClick={() => setViewingFile(file)}
                              className="p-2 text-[#003B5C] hover:bg-blue-50 rounded-lg transition-all"
                              title="Visualizar"
                            >
                              <Eye size={18} />
                            </button>
                            <a 
                              href={file.url} 
                              download={file.name}
                              className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-all"
                              title="Baixar"
                            >
                              <Download size={18} />
                            </a>
                            <button 
                              onClick={() => onDeleteFile(file.id)}
                              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              title="Excluir"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                <Upload className="text-[#FF6B00]" /> Upload de Arquivo
              </h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleUpload} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Nome de Exibição</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: Planta de Estrutura Pav 01"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newFileData.name}
                    onChange={e => setNewFileData({...newFileData, name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Categoria do Documento</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      type="button"
                      onClick={() => setNewFileData({...newFileData, category: 'PROJETOS'})}
                      className={`flex items-center justify-center gap-2 py-4 rounded-2xl border text-xs font-bold transition-all ${
                        newFileData.category === 'PROJETOS' 
                          ? 'bg-[#003B5C] border-[#003B5C] text-white shadow-lg' 
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <Building size={16} /> Projetos
                    </button>
                    <button 
                      type="button"
                      onClick={() => setNewFileData({...newFileData, category: 'ADMINISTRACAO'})}
                      className={`flex items-center justify-center gap-2 py-4 rounded-2xl border text-xs font-bold transition-all ${
                        newFileData.category === 'ADMINISTRACAO' 
                          ? 'bg-[#003B5C] border-[#003B5C] text-white shadow-lg' 
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <FileCheck size={16} /> Administração
                    </button>
                  </div>
                </div>

                <div className="border-2 border-dashed border-slate-200 rounded-[30px] p-10 flex flex-col items-center justify-center gap-4 bg-slate-50/30 group hover:border-[#FF6B00] transition-colors cursor-pointer">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-slate-300 group-hover:text-[#FF6B00] transition-colors">
                    <FileText size={32} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-600">Arraste ou clique para selecionar</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Apenas arquivos PDF (Máx 50MB)</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsUploadModalOpen(false)}
                  className="flex-1 px-4 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-[2] px-4 py-4 bg-[#FF6B00] text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Enviar Documento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PDF Viewer Modal */}
      {viewingFile && (
        <div className="fixed inset-0 z-[150] bg-slate-950/90 flex flex-col animate-in fade-in duration-300">
          <div className="p-6 flex items-center justify-between border-b border-white/10 bg-slate-900">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500 text-white rounded-xl flex items-center justify-center shadow-lg">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="text-white font-black text-lg leading-none">{viewingFile.name}</h3>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">
                  Visualizador SQUAD • {viewingFile.category} • {viewingFile.uploadDate}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a 
                href={viewingFile.url} 
                download={viewingFile.name}
                className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-all flex items-center gap-2 text-xs font-bold"
              >
                <Download size={18} /> Baixar PDF
              </a>
              <button 
                onClick={() => setViewingFile(null)}
                className="p-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all shadow-lg"
              >
                <X size={24} />
              </button>
            </div>
          </div>
          <div className="flex-1 bg-slate-800 p-4 md:p-10 flex items-center justify-center">
            <div className="w-full h-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden">
               <iframe 
                src={`${viewingFile.url}#toolbar=0`} 
                className="w-full h-full border-none"
                title="PDF Preview"
               ></iframe>
            </div>
          </div>
          <div className="p-4 bg-slate-900 text-center border-t border-white/10">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Uso Restrito • Sistema de Gestão de Obras SQUAD
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileManagement;
