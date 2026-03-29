import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, LayoutDashboard, Users, Plus, 
  LogOut, Settings, Command, X 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commands = [
    { id: 'dashboard', name: 'Go to Dashboard', icon: LayoutDashboard, action: () => navigate('/dashboard') },
    { id: 'employees', name: 'View Employees', icon: Users, action: () => navigate('/employees') },
    { id: 'add-employee', name: 'Add New Employee', icon: Plus, action: () => navigate('/employees?add=true') },
    { id: 'settings', name: 'Settings', icon: Settings, action: () => navigate('/settings') },
    { id: 'logout', name: 'Log Out', icon: LogOut, action: logout },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAction = (action: () => void) => {
    action();
    setIsOpen(false);
    setSearch('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden relative z-10"
          >
            <div className="flex items-center px-4 py-4 border-b border-slate-700">
              <Search className="text-slate-500 mr-3" size={20} />
              <input
                autoFocus
                type="text"
                placeholder="Type a command or search..."
                className="w-full bg-transparent border-none focus:outline-none text-white placeholder:text-slate-600 text-lg"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-800 border border-slate-700 rounded-lg text-[10px] font-bold text-slate-400">
                <kbd>ESC</kbd>
              </div>
            </div>

            <div className="max-h-[350px] overflow-y-auto p-2">
              {filteredCommands.length > 0 ? (
                <div className="space-y-1">
                  {filteredCommands.map((cmd) => (
                    <button
                      key={cmd.id}
                      onClick={() => handleAction(cmd.action)}
                      className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-indigo-600/10 text-slate-300 hover:text-indigo-400 text-left transition-all group"
                    >
                      <div className="p-2 bg-slate-800 group-hover:bg-indigo-600/20 rounded-lg transition-colors">
                        <cmd.icon size={18} />
                      </div>
                      <span className="font-medium flex-1">{cmd.name}</span>
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-indigo-500" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="text-slate-500 font-medium">No results found for "{search}"</p>
                </div>
              )}
            </div>

            <div className="px-4 py-4 bg-slate-800/50 border-t border-slate-700 flex justify-between items-center">
               <div className="flex items-center gap-4 text-[11px] font-bold text-slate-500">
                  <div className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded">↑↓</kbd>
                    <span>Navigate</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded">ENTER</kbd>
                    <span>Select</span>
                  </div>
               </div>
               <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
                  <Command size={12} />
                  <span>K to Toggle</span>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ChevronRight = ({ size, className }: { size: number, className: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

export default CommandPalette;
