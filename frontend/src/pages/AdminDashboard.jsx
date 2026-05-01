import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Package, Users, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [statsRes, analyticsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/analytics')
      ]);
      setStats(statsRes.data);
      
      // Transform Analytics Data for Recharts
      const revData = Object.entries(analyticsRes.data.revenueData || {}).map(([date, amount]) => ({ date, amount })).sort((a,b) => a.date.localeCompare(b.date));
      const statusDataRaw = Object.entries(analyticsRes.data.statusData || {});
      const statusData = statusDataRaw.map(([name, value]) => ({ name, value }));

      setAnalytics({ revenue: revData, status: statusData });
    } catch (err) {
      toast.error('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, colorClass }) => (
    <div className="bg-surface p-6 rounded-xl border border-soft-taupe/20 shadow-sm flex items-center gap-6">
      <div className={`p-4 rounded-full bg-opacity-10 flex items-center justify-center ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-charcoal/60 font-medium uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-3xl font-serif text-charcoal">{loading ? '-' : value}</h3>
      </div>
    </div>
  );

  const COLORS = ['#4B5B4E', '#BFA6A0', '#E8D8D0', '#2C2C2C', '#7A6F6B'];

  return (
    <div>
      <h1 className="text-3xl font-serif text-charcoal mb-8">Dashboard Overview</h1>
      
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="animate-pulse h-32 bg-soft-taupe/20 rounded-xl w-full"></div>)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard 
              title="Total Revenue" 
              value={`$${stats?.totalRevenue?.toFixed(2) || '0.00'}`} 
              icon={<DollarSign size={28} className="text-sage-green" />} 
              colorClass="bg-sage-green text-sage-green"
            />
            <StatCard 
              title="Total Orders" 
              value={stats?.totalOrders || 0} 
              icon={<Package size={28} className="text-blue-500" />} 
              colorClass="bg-blue-500 text-blue-500"
            />
            <StatCard 
              title="Total Users" 
              value={stats?.totalUsers || 0} 
              icon={<Users size={28} className="text-purple-500" />} 
              colorClass="bg-purple-500 text-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-surface p-6 rounded-xl border border-soft-taupe/20 shadow-sm">
              <h3 className="text-lg font-serif text-charcoal mb-6">Revenue Overview</h3>
              <div className="h-80 w-full text-sm">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics?.revenue || []} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-soft-taupe)" opacity={0.2} />
                    <XAxis dataKey="date" stroke="var(--color-charcoal)" opacity={0.5} />
                    <YAxis stroke="var(--color-charcoal)" opacity={0.5} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-soft-taupe)' }}
                      itemStyle={{ color: 'var(--color-charcoal)' }}
                    />
                    <Line type="monotone" dataKey="amount" stroke="var(--color-sage-green)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-surface p-6 rounded-xl border border-soft-taupe/20 shadow-sm">
              <h3 className="text-lg font-serif text-charcoal mb-6">Order Status</h3>
              <div className="h-80 w-full text-sm">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics?.status || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {(analytics?.status || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-soft-taupe)', borderRadius: '8px' }}
                      itemStyle={{ color: 'var(--color-charcoal)' }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
