import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import { Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import OrderTimeline from '../components/OrderTimeline';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/my');
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PLACED': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'SHIPPED': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'DELIVERED': return 'bg-green-100 text-green-800 border-green-200';
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow w-full max-w-[1000px] mx-auto px-6 py-12 md:py-20">
        <h1 className="text-4xl font-serif text-charcoal mb-4">Order History</h1>
        <p className="text-charcoal/60 font-light tracking-wide text-sm mb-12">
          Track and view your past purchases.
        </p>

        {loading ? (
          <div className="animate-pulse flex flex-col gap-6">
            <div className="h-48 bg-soft-taupe/20 w-full rounded"></div>
            <div className="h-48 bg-soft-taupe/20 w-full rounded"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 border border-soft-taupe/20 bg-surface">
            <Package size={48} className="mx-auto text-charcoal/20 mb-4" strokeWidth={1} />
            <p className="text-charcoal/60 text-lg mb-6 font-serif">You have no past orders.</p>
            <button 
              onClick={() => navigate('/shop')}
              className="bg-sage-green text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-charcoal transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {orders.map(order => (
              <div key={order.id} className="bg-surface border border-soft-taupe/20 overflow-hidden">
                {/* Order Header */}
                <div className="bg-warm-beige/10 px-6 py-4 flex flex-col md:flex-row justify-between md:items-center border-b border-soft-taupe/20 gap-4 md:gap-0">
                  <div className="flex gap-8">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-charcoal/50 mb-1">Order Date</p>
                      <p className="text-sm font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-charcoal/50 mb-1">Total</p>
                      <p className="text-sm font-medium">${order.totalPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-charcoal/50 mb-1">Order #</p>
                      <p className="text-sm font-medium">{order.id}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Timeline */}
                <OrderTimeline status={order.status} />

                {/* Order Items */}
                <div className="p-6 flex flex-col gap-6">
                  {order.items.map(item => (
                    <div key={item.id} className="flex gap-6">
                      <div className="w-20 h-24 bg-soft-taupe/10 flex-shrink-0">
                        <img src={item.productImageUrl} alt={item.productName} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3 className="font-serif text-lg text-charcoal mb-1">{item.productName}</h3>
                        <p className="text-sm text-charcoal/60 mb-2">${item.price.toFixed(2)}</p>
                        <p className="text-xs text-charcoal/50">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
