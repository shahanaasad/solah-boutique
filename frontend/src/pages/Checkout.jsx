import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [currentPaymentOrder, setCurrentPaymentOrder] = useState(null);
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: ''
  });

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      if(res.data.length === 0) {
        toast.error("Your cart is empty");
        navigate('/shop');
      } else {
        setCartItems(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
    setCurrentPaymentOrder(null); // Clear cached order if address changes
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    setProcessingPayment(true);
    try {
      // Step 1: Create Order locally and on Razorpay or reuse existing one
      let order = currentPaymentOrder;
      if (!order) {
        const res = await api.post('/payment/create-order', { address });
        order = res.data;
        setCurrentPaymentOrder(order);
      }

      // MOCK PAYMENT FLOW (No Razorpay window needed)
      // Directly call verify endpoint with mock data
      await api.post('/payment/verify', {
        razorpayPaymentId: 'mock_payment_' + Date.now(),
        razorpayOrderId: order.orderId,
        razorpaySignature: 'mock_signature_12345'
      });
      
      toast.success('Order placed and payment successful!');
      navigate('/order-success', { state: { orderId: order.dbOrderId, amount: order.amount / 100 } });

    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to initiate payment');
      setProcessingPayment(false);
    }
  };

  const total = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow w-full max-w-[1200px] mx-auto px-6 py-12 md:py-20">
        <h1 className="text-4xl font-serif text-charcoal mb-12">Checkout</h1>

        {loading ? (
          <div className="animate-pulse h-64 bg-soft-taupe/20 w-full rounded"></div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Address Form */}
            <div className="flex-grow">
              <h2 className="font-serif text-2xl mb-8 border-b border-soft-taupe/30 pb-4">Shipping Address</h2>
              <form onSubmit={placeOrder} className="flex flex-col gap-6" id="checkout-form">
                <div>
                  <label className="block text-sm font-medium text-charcoal/80 mb-2">Full Name</label>
                  <input required type="text" name="fullName" value={address.fullName} onChange={handleInputChange} className="w-full border-b border-charcoal/30 bg-transparent py-2 focus:outline-none focus:border-sage-green transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal/80 mb-2">Phone</label>
                  <input required type="text" name="phone" value={address.phone} onChange={handleInputChange} className="w-full border-b border-charcoal/30 bg-transparent py-2 focus:outline-none focus:border-sage-green transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal/80 mb-2">Address Line</label>
                  <input required type="text" name="addressLine" value={address.addressLine} onChange={handleInputChange} className="w-full border-b border-charcoal/30 bg-transparent py-2 focus:outline-none focus:border-sage-green transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal/80 mb-2">City</label>
                    <input required type="text" name="city" value={address.city} onChange={handleInputChange} className="w-full border-b border-charcoal/30 bg-transparent py-2 focus:outline-none focus:border-sage-green transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal/80 mb-2">State</label>
                    <input required type="text" name="state" value={address.state} onChange={handleInputChange} className="w-full border-b border-charcoal/30 bg-transparent py-2 focus:outline-none focus:border-sage-green transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal/80 mb-2">Pincode / ZIP</label>
                  <input required type="text" name="pincode" value={address.pincode} onChange={handleInputChange} className="w-full border-b border-charcoal/30 bg-transparent py-2 focus:outline-none focus:border-sage-green transition-colors" />
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96 bg-warm-beige/20 p-8 h-fit border border-soft-taupe/20">
              <h2 className="font-serif text-xl mb-6">Order Summary</h2>
              
              <div className="flex flex-col gap-4 border-b border-soft-taupe/30 pb-6 mb-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-charcoal/80">{item.quantity} x {item.product.name}</span>
                    <span className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mb-4 text-sm text-charcoal/80">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-6 text-sm text-charcoal/80">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between border-t border-soft-taupe/30 pt-4 mb-8">
                <span className="font-serif text-lg">Total</span>
                <span className="font-medium text-lg">${total.toFixed(2)}</span>
              </div>
              <button 
                type="submit" 
                form="checkout-form" 
                disabled={processingPayment}
                className="w-full bg-charcoal text-white py-4 text-sm uppercase tracking-widest hover:bg-sage-green transition-colors disabled:bg-charcoal/50 disabled:cursor-not-allowed"
              >
                {processingPayment ? 'Processing...' : 'Place Order & Pay'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Checkout;
