import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface EmployeeModalProps {
  show: boolean;
  onClose: () => void;
  editingEmployee: any;
  formData: any;
  setFormData: (data: any) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({ 
  show, onClose, editingEmployee, formData, setFormData, onSubmit 
}) => {
  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          ></motion.div>
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-3xl relative z-10 overflow-hidden"
          >
            <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-gradient-to-r from-indigo-600/10 to-transparent">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{editingEmployee ? 'Update Profile' : 'New Enrollment'}</h2>
                <p className="text-slate-400 text-sm mt-1">{editingEmployee ? `Editing details for ${editingEmployee.name}` : 'Submit credentials to register a new member'}</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-slate-500 hover:text-white transition-all">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={onSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/30 outline-none text-white transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/30 outline-none text-white transition-all" placeholder="john@company.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Phone Number</label>
                <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/30 outline-none text-white transition-all" placeholder="10-digit number" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Department</label>
                <select required value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/30 outline-none text-white transition-all appearance-none cursor-pointer">
                  <option value="" disabled className='bg-slate-900'>Select Department</option>
                  <option value="Engineering" className='bg-slate-900'>Engineering</option>
                  <option value="Design" className='bg-slate-900'>Design</option>
                  <option value="Marketing" className='bg-slate-900'>Marketing</option>
                  <option value="HR" className='bg-slate-900'>HR</option>
                  <option value="Finance" className='bg-slate-900'>Finance</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Job Title</label>
                <input required value={formData.jobTitle} onChange={e => setFormData({...formData, jobTitle: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/30 outline-none text-white transition-all" placeholder="e.g. Senior Developer" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Salary ($)</label>
                <input required type="number" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/30 outline-none text-white transition-all" placeholder="50000" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Date of Joining</label>
                <input required type="date" value={formData.dateOfJoining} onChange={e => setFormData({...formData, dateOfJoining: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500/30 outline-none text-white transition-all" />
              </div>
              
              <div className="md:col-span-2 pt-4 flex gap-4">
                <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-500 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
                  {editingEmployee ? 'Apply Changes' : 'Confirm Registration'}
                </button>
                <button type="button" onClick={onClose} className="flex-1 bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-bold transition-all text-slate-300">
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EmployeeModal;
