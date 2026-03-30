import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Save, PlusCircle, Users, Briefcase, FileText, CheckCircle, 
  HandshakeIcon, LogOut, Edit3, X, Trash2, Image as ImageIcon,
  ChevronLeft, LayoutDashboard, Database, Activity, Search, Hash, MessageSquare
} from 'lucide-react';
import { getData, saveData } from '../../utils/dataStore';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [selectedSection, setSelectedSection] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Real Persistent State
  const [database, setDatabase] = useState(getData());

  useEffect(() => {
    saveData(database);
  }, [database]);

  const adminSections = [
    { id: 'rnd', title: 'R&D Updates', icon: <FileText size={24} />, desc: 'Publish research whitepapers.', color: 'bg-brutal-blue' },
    { id: 'blogs', title: 'Tech Blogs', icon: <FileText size={24} />, desc: 'Draft and publish blogs.', color: 'bg-brutal-purple' },
    { id: 'portfolio', title: 'Portfolio', icon: <Briefcase size={24} />, desc: 'Add client case studies.', color: 'bg-brutal-lime' },
    { id: 'clients', title: 'Clients (Stats)', icon: <Hash size={24} />, desc: 'Update client count numbers.', color: 'bg-brutal-pink' },
    { id: 'metrics', title: 'Project Stats', icon: <CheckCircle size={24} />, desc: 'Update success metrics.', color: 'bg-brutal-yellow' },
    { id: 'partners', title: 'Partners (Logos)', icon: <HandshakeIcon size={24} />, desc: 'Manage partner logo slider.', color: 'bg-white' },
    { id: 'feedback', title: 'Feedback (Cleanup)', icon: <MessageSquare size={24} />, desc: 'Review and delete client feedback.', color: 'bg-brutal-blue' },
  ];

  const handleAddNew = () => {
    setEditingRecord({});
    setIsFormOpen(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('PROTOCOL_CHECK: Delete this entry irreversibly?')) {
      const updatedList = database[selectedSection.id].filter(item => item.id !== id);
      setDatabase({ ...database, [selectedSection.id]: updatedList });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const sectionId = selectedSection.id;
    let updatedList;
    if (editingRecord.id) {
      updatedList = database[sectionId].map(item => item.id === editingRecord.id ? editingRecord : item);
    } else {
      updatedList = [{ ...editingRecord, id: Date.now() }, ...database[sectionId]];
    }
    setDatabase({ ...database, [sectionId]: updatedList });
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-brutal-bg pt-32 pb-20 relative font-sans text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8 border-b-8 border-black pb-8">
          <div className="flex items-center gap-6">
            {selectedSection && (
              <button onClick={() => setSelectedSection(null)} className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center hover:bg-brutal-lime shadow-brutal-sm"><ChevronLeft size={32} /></button>
            )}
            <div>
              <div className="brutal-pill mb-4 bg-brutal-pink px-3 py-1 text-black font-black">SYNCRAXIS_COMMAND_SYNC.V.3.1</div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">{selectedSection ? selectedSection.title : 'DASHBOARD.'}</h2>
            </div>
          </div>
          <button onClick={() => navigate('/')} className="brutal-btn bg-white border-red-500 text-red-600 hover:bg-black hover:text-white transition-colors flex items-center gap-3"><LogOut size={24} /> Logout</button>
        </div>

        <AnimatePresence mode="wait">
          {!selectedSection ? (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {adminSections.map((section, index) => (
                <div key={section.id} onClick={() => setSelectedSection(section)} className={`brutal-card ${section.color} p-8 hover:-translate-y-2 hover:-translate-x-2 transition-all cursor-pointer group flex flex-col items-start min-h-[250px]`}>
                  <div className="w-16 h-16 bg-white border-4 border-black rounded-2xl flex items-center justify-center mb-8 shadow-brutal-sm group-hover:rotate-12 transition-transform">{section.icon}</div>
                  <h2 className="text-3xl font-black mb-4 uppercase leading-none">{section.title}</h2>
                  <p className="font-bold flex-1 opacity-80">{section.desc}</p>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div key="editor" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 brutal-card bg-white p-6">
                 <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input type="text" placeholder="SEARCH_NODE..." className="brutal-input pl-12 shadow-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                 </div>
                 {selectedSection.id !== 'feedback' && (
                    <button onClick={handleAddNew} className="brutal-btn bg-brutal-lime py-3 px-10 text-lg flex items-center gap-3"><PlusCircle size={24} /> ADD_NEW()</button>
                 )}
              </div>

              <div className="space-y-8">
                 {database[selectedSection.id].map((item, i) => (
                  <div key={item.id} className="flex flex-col md:flex-row gap-6 p-8 border-4 border-black bg-white shadow-brutal hover:bg-gray-50 group">
                     <div className="w-full md:w-40 aspect-square bg-gray-100 border-4 border-black flex items-center justify-center overflow-hidden">
                        {item.logoUrl ? <img src={item.logoUrl} className="w-full p-4 grayscale group-hover:grayscale-0" /> : <ImageIcon size={48} className="text-gray-400" />}
                     </div>
                     <div className="flex-1 flex flex-col justify-center">
                        <h4 className="text-3xl font-black uppercase mb-3">{item.title || item.name || 'Entry_Point'}</h4>
                        <p className="text-gray-600 font-bold mb-4">{item.desc || item.content || item.logoUrl || `Metric: ${item.value} ${item.unit || ''}`}</p>
                        <div className="flex gap-4">
                           {selectedSection.id !== 'feedback' && (
                             <button onClick={() => handleEdit(item)} className="brutal-btn bg-brutal-yellow py-2 px-6 text-xs">EDIT_RECORD</button>
                           )}
                           <button onClick={() => handleDelete(item.id)} className="brutal-btn bg-white text-red-600 py-2 px-6 text-xs">DELETE_ENTRY</button>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
               <div onClick={() => setIsFormOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
               <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="brutal-card bg-white w-full max-w-2xl relative z-10 p-10 max-h-[90vh] overflow-y-auto">
                 <h2 className="text-4xl font-black uppercase mb-10 border-b-8 border-black pb-8">{editingRecord?.id ? 'SYNC_UPDATE' : 'INIT_NEW'}</h2>
                 <form onSubmit={handleSave} className="space-y-8">
                    {/* Numerical Stats */}
                    {(selectedSection.id === 'clients' || selectedSection.id === 'metrics') && (
                      <>
                         <div><label className="brutal-label text-xs">Category Title</label><input required className="brutal-input" value={editingRecord.title || ''} onChange={(e) => setEditingRecord({...editingRecord, title: e.target.value})} /></div>
                         <div className="grid grid-cols-2 gap-6">
                            <div><label className="brutal-label text-xs">Numerical Value</label><input type="number" required className="brutal-input" value={editingRecord.value || ''} onChange={(e) => setEditingRecord({...editingRecord, value: e.target.value})} /></div>
                            <div><label className="brutal-label text-xs">Metric Unit</label><input className="brutal-input" value={editingRecord.unit || ''} onChange={(e) => setEditingRecord({...editingRecord, unit: e.target.value})} /></div>
                         </div>
                      </>
                    )}

                    {/* Partner Logos */}
                    {selectedSection.id === 'partners' && (
                      <>
                         <div><label className="brutal-label text-xs">Partner Entity Name</label><input required className="brutal-input" value={editingRecord.name || ''} onChange={(e) => setEditingRecord({...editingRecord, name: e.target.value})} /></div>
                         <div><label className="brutal-label text-xs">Image/Logo URL</label><input required type="url" className="brutal-input" value={editingRecord.logoUrl || ''} onChange={(e) => setEditingRecord({...editingRecord, logoUrl: e.target.value})} /></div>
                      </>
                    )}

                    {/* Default Content Sections */}
                    {(selectedSection.id !== 'partners' && selectedSection.id !== 'clients' && selectedSection.id !== 'metrics' && selectedSection.id !== 'feedback') && (
                      <>
                         <div><label className="brutal-label text-xs">Header/Title</label><input required className="brutal-input" value={editingRecord.title || ''} onChange={(e) => setEditingRecord({...editingRecord, title: e.target.value})} /></div>
                         <div><label className="brutal-label text-xs">Content/Payload</label><textarea required className="brutal-input" value={editingRecord.desc || ''} onChange={(e) => setEditingRecord({...editingRecord, desc: e.target.value})} /></div>
                      </>
                    )}

                    <div className="pt-10 flex gap-4">
                       <button type="submit" className="brutal-btn bg-brutal-lime px-12 py-4 w-full text-xl font-black">SAVE_CHANGE()</button>
                    </div>
                 </form>
               </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
