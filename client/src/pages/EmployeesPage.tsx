import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/layout/Sidebar';
import EmployeeModal from '../components/EmployeeModal';
import { 
  Users, Plus, Search, Filter, Trash2, Edit3, 
  ChevronLeft, ChevronRight, Loader2, ArrowUpDown, FileText, CheckCircle2, Circle
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useNavigate, useLocation } from 'react-router-dom';

const EmployeesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', department: '', jobTitle: '', salary: '', dateOfJoining: ''
  });

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/employees?search=${search}&page=${page}&limit=5`);
      if (data.success) {
        setEmployees(data.data);
        setTotalPages(Math.ceil(data.total / 5));
      }
    } catch (err: any) {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchEmployees(), 400); // Debounced search
    return () => clearTimeout(timer);
  }, [search, page]);

  // Handle ?add=true from Command Palette
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('add') === 'true') {
      handleOpenModal();
      // Remove the query param without refreshing
      navigate('/employees', { replace: true });
    }
  }, [location]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    try {
      await axios.delete(`/api/employees/${id}`);
      toast.success('Employee removed');
      fetchEmployees();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleBulkDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${selectedIds.length} employees?`)) return;
    try {
      // Assuming a bulk delete endpoint exists or just loop for now if not
      // For this demo, we'll just loop if backend doesn't support it directly
      await Promise.all(selectedIds.map(id => axios.delete(`/api/employees/${id}`)));
      toast.success('Selected employees removed');
      setSelectedIds([]);
      fetchEmployees();
    } catch (err) {
      toast.error('Bulk delete failed');
    }
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Department', 'Job Title', 'Salary', 'Joining Date'];
    const rows = employees.map(emp => [
      emp.name, emp.email, emp.phone, emp.department, 
      emp.jobTitle, emp.salary, emp.dateOfJoining
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `employees_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenModal = (employee: any = null) => {
    if (employee) {
      setEditingEmployee(employee);
      setFormData({
        name: employee.name, email: employee.email, phone: employee.phone,
        department: employee.department, jobTitle: employee.jobTitle,
        salary: employee.salary, dateOfJoining: employee.dateOfJoining.split('T')[0]
      });
    } else {
      setEditingEmployee(null);
      setFormData({
        name: '', email: '', phone: '', department: '', jobTitle: '', salary: '', dateOfJoining: ''
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const endpoint = editingEmployee ? `/api/employees/${editingEmployee.id}` : '/api/employees';
      const method = editingEmployee ? 'put' : 'post';
      const { data } = await axios[method](endpoint, formData);
      if (data.success) {
        toast.success(`Success!`);
        setShowModal(false);
        fetchEmployees();
      }
    } catch (err: any) {
      toast.error('Failed to save changes');
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pl-64 pb-12 transition-all">
      <Sidebar />

      <main className="p-8 max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Team Directory</h1>
            <p className="text-slate-400 font-medium">Manage and monitor all company employees</p>
          </div>
          <div className="flex gap-3">
             <button 
                onClick={exportToCSV}
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 rounded-xl transition-all"
             >
                <FileText size={18} />
                <span>Export CSV</span>
             </button>
             <button 
                onClick={() => handleOpenModal()}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-600/20 font-bold transition-all active:scale-95"
             >
                <Plus size={20} />
                <span>New Employee</span>
             </button>
          </div>
        </header>

        {/* Filters Top Bar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                    type="text" 
                    placeholder="Search by name, email or department..." 
                    className="w-full pl-12 pr-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-white transition-all"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            {selectedIds.length > 0 && (
               <button 
                  onClick={handleBulkDelete}
                  className="px-4 py-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-xl hover:bg-rose-500/20 transition-all flex items-center gap-2 font-bold"
               >
                  <Trash2 size={18} />
                  <span>Delete Selected ({selectedIds.length})</span>
               </button>
            )}
        </div>

        {/* Table Container */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl overflow-x-auto">
           <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                 <tr className="bg-slate-800/40 border-b border-slate-800">
                    <th className="px-6 py-4 w-10">
                       <button onClick={() => setSelectedIds(selectedIds.length === employees.length ? [] : employees.map(e => e.id))}>
                          {selectedIds.length === employees.length && employees.length > 0 ? <CheckCircle2 size={18} className="text-indigo-400" /> : <Circle size={18} className="text-slate-600" />}
                       </button>
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Employee</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Department</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Salary</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                 {loading ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-500"><Loader2 className="animate-spin inline mr-2" /> Searching...</td></tr>
                 ) : employees.length === 0 ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-500">No records found.</td></tr>
                 ) : employees.map((emp) => (
                    <tr key={emp.id} className={`hover:bg-slate-800/40 transition-colors ${selectedIds.includes(emp.id) ? 'bg-indigo-600/5' : ''}`}>
                       <td className="px-6 py-5">
                          <button onClick={() => toggleSelect(emp.id)}>
                             {selectedIds.includes(emp.id) ? <CheckCircle2 size={18} className="text-indigo-500" /> : <Circle size={18} className="text-slate-700" />}
                          </button>
                       </td>
                       <td className="px-6 py-5">
                          <div className="flex flex-col">
                             <span className="font-bold text-white">{emp.name}</span>
                             <span className="text-xs text-slate-500">{emp.email}</span>
                          </div>
                       </td>
                       <td className="px-6 py-5 text-center">
                          <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-tighter">
                             {emp.department}
                          </span>
                       </td>
                       <td className="px-6 py-5 text-right font-mono font-bold text-emerald-400">
                          ${emp.salary.toLocaleString()}
                       </td>
                       <td className="px-6 py-5">
                          <div className="flex justify-end gap-2">
                             <button onClick={() => handleOpenModal(emp)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-indigo-400 transition-all"><Edit3 size={18} /></button>
                             <button onClick={() => handleDelete(emp.id)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-rose-400 transition-all"><Trash2 size={18} /></button>
                          </div>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>

           <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex justify-between items-center">
              <span className="text-sm text-slate-500">Page {page} of {totalPages}</span>
              <div className="flex gap-2">
                 <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="p-2 bg-slate-800 rounded-lg disabled:opacity-30"><ChevronLeft size={18} /></button>
                 <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="p-2 bg-slate-800 rounded-lg disabled:opacity-30"><ChevronRight size={18} /></button>
              </div>
           </div>
        </div>
      </main>

      <EmployeeModal 
        show={showModal} 
        onClose={() => setShowModal(false)} 
        editingEmployee={editingEmployee} 
        formData={formData} 
        setFormData={setFormData} 
        onSubmit={handleSubmit} 
      />
    </div>
  );
};

export default EmployeesPage;
