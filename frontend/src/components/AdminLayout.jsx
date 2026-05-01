import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, LogOut, Tags, Sun, Moon } from 'lucide-react';
import { useDarkMode } from '../hooks/useDarkMode';

const AdminLayout = () => {
  const navigate = useNavigate();
  const { isDark: isDarkMode, toggleDarkMode } = useDarkMode();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navClass = ({ isActive }) => 
    `flex items-center gap-3 px-6 py-3 transition-colors ${isActive ? 'bg-sage-green text-white' : 'text-charcoal/70 hover:bg-soft-taupe/20 hover:text-charcoal'}`;

  return (
    <div className="flex h-screen bg-transparent font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-soft-taupe/30 flex flex-col">
        <div className="h-16 flex items-center justify-between px-6 border-b border-soft-taupe/30">
          <span className="font-serif text-xl tracking-wide text-charcoal">Solah Admin</span>
          <button onClick={toggleDarkMode} className="text-charcoal/70 hover:text-sage-green transition-colors">
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-2">
          <NavLink to="/admin/dashboard" className={navClass}>
            <LayoutDashboard size={20} />
            <span className="font-medium text-sm">Dashboard</span>
          </NavLink>
          <NavLink to="/admin/categories" className={navClass}>
            <Tags size={20} />
            <span className="font-medium text-sm">Categories</span>
          </NavLink>
          <NavLink to="/admin/products" className={navClass}>
            <Package size={20} />
            <span className="font-medium text-sm">Products</span>
          </NavLink>
          <NavLink to="/admin/orders" className={navClass}>
            <ShoppingCart size={20} />
            <span className="font-medium text-sm">Orders</span>
          </NavLink>
          <NavLink to="/admin/collections" className={navClass}>
            <Tags size={20} />
            <span className="font-medium text-sm">Collections</span>
          </NavLink>
        </nav>

        <div className="p-4 border-t border-soft-taupe/30">
          <button onClick={handleLogout} className="flex items-center gap-3 px-2 py-2 text-red-500 hover:text-red-700 transition-colors w-full">
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-transparent">
        <div className="p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;
