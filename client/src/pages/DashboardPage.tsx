import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/layout/Sidebar';
import { Users, Briefcase, TrendingUp, DollarSign, PlusCircle, Search, Filter, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell
} from 'recharts';

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl shadow-slate-950/20 group hover:border-slate-700/50 transition-all hover:-translate-y-1">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-opacity-100 flex items-center justify-center shadow-lg`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      {trend && (
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
          {trend}
        </span>
      )}
    </div>
    <div className="mt-4">
      <h3 className="text-slate-400 font-medium text-sm tracking-wide uppercase">{title}</h3>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
  </div>
);

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEmployees: 0,
    departments: 0,
    avgSalary: 0,
    recentJoinees: 0
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [deptData, setDeptData] = useState<any[]>([]);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

  const recentActivities = [
    { id: 1, type: 'join', user: 'Sarah Chen', time: '2 hours ago', status: 'completed' },
    { id: 2, type: 'update', user: 'Alex Rivest', time: '5 hours ago', status: 'pending' },
    { id: 3, type: 'promo', user: 'James Wilson', time: '1 day ago', status: 'completed' },
  ];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('/api/employees');
        if (data.success) {
          const employees = data.data;
          const total = data.total;
          
          const deptCount: any = {};
          employees.forEach((e: any) => {
            deptCount[e.department] = (deptCount[e.department] || 0) + 1;
          });
          const depts = Object.keys(deptCount).map(name => ({ name, value: deptCount[name] }));
          setDeptData(depts);

          const salaryBuckets = [
            { name: '< 40k', count: employees.filter((e: any) => e.salary < 40000).length },
            { name: '40-70k', count: employees.filter((e: any) => e.salary >= 40000 && e.salary < 70000).length },
            { name: '70-100k', count: employees.filter((e: any) => e.salary >= 70000 && e.salary < 100000).length },
            { name: '100k+', count: employees.filter((e: any) => e.salary >= 100000).length },
          ];
          setChartData(salaryBuckets);

          const avg = employees.reduce((acc: number, curr: any) => acc + curr.salary, 0) / (employees.length || 1);
          
          setStats({
            totalEmployees: total,
            departments: depts.length,
            avgSalary: Math.round(avg),
            recentJoinees: employees.length > 5 ? 5 : employees.length
          });
        }
      } catch (err) {
        console.error('Error fetching stats', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pl-64 transition-all pb-12">
      <Sidebar />
      
      <main className="p-8 max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-start mb-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-bold tracking-tight text-white">Welcome back, {user?.email.split('@')[0]}!</h1>
            <p className="text-slate-400 mt-1 font-medium italic">"Great things in business are never done by one person."</p>
          </motion.div>
          <button 
            onClick={() => navigate('/employees')}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-600/20 font-semibold transition-all active:scale-95"
          >
            <PlusCircle size={20} />
            <span>New Employee</span>
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Employees" value={stats.totalEmployees} icon={Users} color="bg-indigo-500" trend="+12.5%" />
          <StatCard title="Departments" value={stats.departments} icon={Briefcase} color="bg-violet-500" trend="Active" />
          <StatCard title="Avg. Salary" value={`$${stats.avgSalary.toLocaleString()}`} icon={DollarSign} color="bg-emerald-500" trend="+3.1%" />
          <StatCard title="New Joiners" value={stats.recentJoinees} icon={TrendingUp} color="bg-amber-500" trend="This Month" />
        </div>

        {/* Charts & Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Charts Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
               <h3 className="text-lg font-bold text-white mb-6">Salary Distribution</h3>
               <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>
            
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
              <h3 className="text-lg font-bold text-white mb-6">Explore Team</h3>
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search employees..." 
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-white"
                  />
                </div>
                <button onClick={() => navigate('/employees')} className="px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors">
                  <Filter size={18} />
                </button>
              </div>
              <p className="text-slate-500 text-xs mt-4">Pro Tip: Use <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Ctrl + K</kbd> for global search.</p>
            </div>
          </div>

          {/* Activity Column */}
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl h-full">
               <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-white">Recent Activity</h3>
                  <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">View All</button>
               </div>
               <div className="space-y-6">
                  {recentActivities.map((act) => (
                    <div key={act.id} className="flex gap-4 group">
                      <div className={`mt-1 p-2 rounded-lg bg-slate-800 text-slate-400 group-hover:bg-indigo-600/10 group-hover:text-indigo-400 transition-all`}>
                        {act.type === 'join' ? <Users size={16} /> : act.type === 'update' ? <Clock size={16} /> : <TrendingUp size={16} />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white leading-tight">
                          {act.type === 'join' ? `${act.user} joined the team` : act.type === 'update' ? `Profile updated for ${act.user}` : `Promotion awarded to ${act.user}`}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">{act.time} • <span className={act.status === 'completed' ? 'text-emerald-500' : 'text-amber-500'}>{act.status}</span></p>
                      </div>
                    </div>
                  ))}
               </div>

               <div className="mt-8 pt-8 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">System Status</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Database</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1.5 font-mono">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div>
                        ONLINE
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Response</span>
                      <span className="text-indigo-400 font-bold font-mono">42ms</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
