import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await api.post('/auth/login', { email: formData.email, password: formData.password });
        localStorage.setItem('accessToken', res.data.accessToken);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        toast.success('Logged in successfully!');
        if (res.data.user.role === 'ADMIN') {
            navigate('/admin');
        } else {
            navigate('/shop');
        }
      } else {
        await api.post('/auth/register', formData);
        toast.success('Registration successful! Please login.');
        setIsLogin(true);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />
      <div className="flex-grow flex items-center justify-center p-6">
        <div className="bg-surface p-10 border border-soft-taupe/20 max-w-md w-full shadow-sm">
          <h1 className="text-3xl font-serif text-charcoal mb-8 text-center">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {!isLogin && (
              <div>
                <label className="block text-xs uppercase tracking-widest text-charcoal/70 mb-2">Full Name</label>
                <input required type="text" name="name" onChange={handleInputChange} className="w-full border-b border-soft-taupe/40 py-2 focus:outline-none focus:border-sage-green bg-transparent" />
              </div>
            )}
            <div>
              <label className="block text-xs uppercase tracking-widest text-charcoal/70 mb-2">Email Address</label>
              <input required type="email" name="email" onChange={handleInputChange} className="w-full border-b border-soft-taupe/40 py-2 focus:outline-none focus:border-sage-green bg-transparent" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-charcoal/70 mb-2">Password</label>
              <input required type="password" name="password" onChange={handleInputChange} className="w-full border-b border-soft-taupe/40 py-2 focus:outline-none focus:border-sage-green bg-transparent" />
            </div>
            
            <button type="submit" className="w-full bg-charcoal text-white py-4 mt-4 text-sm uppercase tracking-widest hover:bg-sage-green transition-colors">
              {isLogin ? 'Sign In' : 'Register'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-charcoal/70">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-sage-green hover:underline">
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
