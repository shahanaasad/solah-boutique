import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Plus, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({ name: category.name, description: category.description || '' });
    } else {
      setEditingCategory(null);
      setFormData({ name: '', description: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await api.put(`/admin/categories/${editingCategory.id}`, formData);
        toast.success('Category updated successfully');
      } else {
        await api.post('/admin/categories', formData);
        toast.success('Category created successfully');
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (err) {
      toast.error('Failed to save category');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    try {
      await api.delete(`/admin/categories/${id}`);
      toast.success('Category deleted successfully');
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete category (it may contain products)');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif text-charcoal">Categories</h1>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-sage-green text-white px-4 py-2 text-sm uppercase tracking-wider hover:bg-sage-green/90 transition-colors"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="bg-surface border border-soft-taupe/20 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-soft-taupe/10 border-b border-soft-taupe/20">
            <tr>
              <th className="px-6 py-4 font-serif text-charcoal">ID</th>
              <th className="px-6 py-4 font-serif text-charcoal">Name</th>
              <th className="px-6 py-4 font-serif text-charcoal">Description</th>
              <th className="px-6 py-4 font-serif text-charcoal text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-soft-taupe/10">
            {loading ? (
              <tr><td colSpan="4" className="text-center py-8">Loading...</td></tr>
            ) : categories.map(cat => (
              <tr key={cat.id} className="hover:bg-soft-taupe/5 transition-colors">
                <td className="px-6 py-4 text-charcoal/70">{cat.id}</td>
                <td className="px-6 py-4 text-charcoal font-medium">{cat.name}</td>
                <td className="px-6 py-4 text-charcoal/70 max-w-xs truncate">{cat.description}</td>
                <td className="px-6 py-4 flex justify-end gap-3">
                  <button onClick={() => handleOpenModal(cat)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(cat.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-charcoal/50 z-50 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-surface w-full max-w-md p-8 rounded-xl shadow-xl">
            <h2 className="text-2xl font-serif text-charcoal mb-6">
              {editingCategory ? 'Edit Category' : 'New Category'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-charcoal/70 mb-1 uppercase tracking-wider">Name</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full border border-soft-taupe/30 bg-transparent p-3 focus:outline-none focus:border-sage-green text-charcoal"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-charcoal/70 mb-1 uppercase tracking-wider">Description</label>
                <textarea 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full border border-soft-taupe/30 bg-transparent p-3 focus:outline-none focus:border-sage-green text-charcoal min-h-[100px]"
                />
              </div>
              <div className="flex gap-4 mt-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 border border-charcoal/20 text-charcoal hover:bg-charcoal/5 transition-colors uppercase tracking-wider text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 bg-sage-green text-white hover:bg-sage-green/90 transition-colors uppercase tracking-wider text-sm"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
