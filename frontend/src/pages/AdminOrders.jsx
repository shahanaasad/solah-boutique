import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchOrders(page);
  }, [page]);

  const fetchOrders = async (pageNum) => {
    setLoading(true);
    try {
      const res = await api.get(`/admin/orders?page=${pageNum}&size=10`);
      setOrders(res.data.content || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.put(`/admin/orders/${orderId}/status?status=${newStatus}`);
      toast.success('Order status updated');
      fetchOrders(page);
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      PENDING_PAYMENT: 'bg-yellow-100 text-yellow-800',
      PLACED: 'bg-gray-100 text-gray-800',
      SHIPPED: 'bg-blue-100 text-blue-800',
      DELIVERED: 'bg-green-100 text-green-800',
      FAILED: 'bg-red-100 text-red-800',
      CANCELLED: 'bg-red-100 text-red-800',
    };
    
    const config = statusConfig[status] || 'bg-gray-100 text-gray-800';
    return `px-2 py-1 text-xs font-medium rounded-full ${config}`;
  };

  return (
    <div>
      <h1 className="text-3xl font-serif text-charcoal mb-8">Orders</h1>

      {loading && orders.length === 0 ? (
        <div className="animate-pulse h-64 bg-soft-taupe/20 rounded w-full"></div>
      ) : (
        <div className="bg-surface rounded shadow-sm border border-soft-taupe/20 overflow-hidden flex flex-col min-h-[500px]">
          <div className="overflow-x-auto flex-grow">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-soft-taupe/10 border-b border-soft-taupe/20">
                  <th className="p-4 text-sm font-medium text-charcoal/80">Order ID</th>
                  <th className="p-4 text-sm font-medium text-charcoal/80">Date</th>
                  <th className="p-4 text-sm font-medium text-charcoal/80">User</th>
                  <th className="p-4 text-sm font-medium text-charcoal/80">Total</th>
                  <th className="p-4 text-sm font-medium text-charcoal/80">Status</th>
                  <th className="p-4 text-sm font-medium text-charcoal/80">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr><td colSpan="6" className="p-8 text-center text-charcoal/50">No orders found.</td></tr>
                ) : orders.map(order => (
                  <tr key={order.id} className="border-b border-soft-taupe/10 hover:bg-soft-taupe/5 transition-colors">
                    <td className="p-4 text-sm font-medium text-charcoal">#{order.id}</td>
                    <td className="p-4 text-sm text-charcoal/80">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-4 text-sm text-charcoal/80">
                      <div>{order.address.fullName}</div>
                      <div className="text-xs text-charcoal/50">{order.address.phone}</div>
                    </td>
                    <td className="p-4 text-sm font-medium">${order.totalPrice?.toFixed(2)}</td>
                    <td className="p-4">
                      <span className={getStatusBadge(order.status)}>{order.status}</span>
                    </td>
                    <td className="p-4">
                      <select 
                        value={order.status} 
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="text-sm border border-soft-taupe/40 bg-surface text-charcoal rounded p-1 focus:outline-none focus:border-sage-green"
                      >
                        <option value="PENDING_PAYMENT">PENDING_PAYMENT</option>
                        <option value="PLACED">PLACED</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                        <option value="FAILED">FAILED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="p-4 border-t border-soft-taupe/20 flex justify-between items-center bg-surface mt-auto">
              <span className="text-sm text-charcoal/60">Page {page + 1} of {totalPages}</span>
              <div className="flex gap-2">
                <button 
                  disabled={page === 0} 
                  onClick={() => setPage(p => p - 1)}
                  className="p-1 rounded border border-soft-taupe/30 hover:bg-soft-taupe/10 disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  disabled={page === totalPages - 1} 
                  onClick={() => setPage(p => p + 1)}
                  className="p-1 rounded border border-soft-taupe/30 hover:bg-soft-taupe/10 disabled:opacity-30 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
