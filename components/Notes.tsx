
import React, { useState } from 'react';
import { StickyNote, Plus, Search, Trash2, Calendar, User, Tag, X, AlertCircle, Info } from 'lucide-react';
import { Project, Note } from '../types';

interface NotesProps {
  project: Project;
  onAddNote: (note: Note) => void;
  onDeleteNote: (noteId: string) => void;
}

const CATEGORIES = {
  GERAL: { label: 'Geral', color: 'bg-slate-100 text-slate-600 border-slate-200' },
  URGENTE: { label: 'Urgente', color: 'bg-red-50 text-red-600 border-red-200' },
  MATERIAL: { label: 'Material', color: 'bg-orange-50 text-orange-600 border-orange-200' },
  REUNIAO: { label: 'Reunião', color: 'bg-blue-50 text-blue-600 border-blue-200' },
};

const Notes: React.FC<NotesProps> = ({ project, onAddNote, onDeleteNote }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    category: 'GERAL' as Note['category'],
  });

  const filteredNotes = project.notes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const note: Note = {
      id: 'note-' + Date.now(),
      title: newNote.title,
      content: newNote.content,
      category: newNote.category,
      date: new Date().toISOString().split('T')[0],
      author: 'Eng. Roberto Silva',
    };
    onAddNote(note);
    setIsModalOpen(false);
    setNewNote({ title: '', content: '', category: 'GERAL' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Bloco de Anotações</h2>
          <p className="text-slate-500 mt-1">Lembretes técnicos, atas e avisos rápidos</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar nas notas..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#003B5C] outline-none w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#003B5C] text-white px-5 py-2 rounded-xl shadow-lg hover:bg-[#002D47] transition-all font-bold"
          >
            <Plus size={20} /> Nova Nota
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotes.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <StickyNote size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-700">Nenhuma anotação encontrada</h3>
            <p className="text-slate-500 mt-1">Crie sua primeira nota para não esquecer detalhes importantes da obra.</p>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div 
              key={note.id} 
              className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              {/* Category Indicator Line */}
              <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${
                note.category === 'URGENTE' ? 'bg-red-500' :
                note.category === 'MATERIAL' ? 'bg-orange-500' :
                note.category === 'REUNIAO' ? 'bg-blue-500' : 'bg-slate-300'
              }`}></div>

              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${CATEGORIES[note.category].color}`}>
                    {CATEGORIES[note.category].label}
                  </span>
                  <button 
                    onClick={() => onDeleteNote(note.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <h4 className="font-bold text-slate-800 mb-2 leading-tight">{note.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{note.content}</p>
              </div>

              <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} /> {new Date(note.date).toLocaleDateString('pt-BR')}
                </div>
                <div className="flex items-center gap-1.5">
                  <User size={12} /> {note.author}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Note Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <StickyNote className="text-[#003B5C]" size={20} /> Nova Anotação
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Título</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Pendência de Ferragem"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                  value={newNote.title}
                  onChange={e => setNewNote({...newNote, title: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Categoria</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(CATEGORIES).map(([key, value]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setNewNote({...newNote, category: key as Note['category']})}
                      className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
                        newNote.category === key 
                          ? value.color + ' border-current ring-1 ring-current' 
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <Tag size={12} /> {value.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Conteúdo</label>
                <textarea 
                  rows={5}
                  required
                  placeholder="Escreva os detalhes da anotação..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none resize-none transition-all"
                  value={newNote.content}
                  onChange={e => setNewNote({...newNote, content: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-[2] px-4 py-3 bg-[#003B5C] text-white rounded-2xl font-bold hover:bg-[#002D47] transition-all shadow-lg"
                >
                  Criar Nota
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;
