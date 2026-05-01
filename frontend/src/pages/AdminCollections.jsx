import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Edit2, Trash2, Plus, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminCollections = () => {
  const [collections, setCollections] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    imageUrl: '',
    gridSpan: 'SMALL',
    categoryName: '',
    displayOrder: 1
  });

  useEffect(() => {
    fetchCollections();
    fetchCategories();
  }, []);

  const fetchCollections = async () => {
    try {
      const res = await api.get('/collections');
      setCollections(res.data);
    } catch (err) {
      toast.error('Failed to load collections');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
      if (res.data.length > 0 && !formData.categoryName) {
        setFormData(prev => ({ ...prev, categoryName: res.data[0].name }));
      }
    } catch (err) {
      console.error('Failed to load categories', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCollection) {
        await api.put(`/admin/collections/${editingCollection.id}`, formData);
        toast.success('Collection updated');
      } else {
        await api.post('/admin/collections', formData);
        toast.success('Collection created');
      }
      setIsModalOpen(false);
      fetchCollections();
    } catch (err) {
      toast.error(editingCollection ? 'Failed to update' : 'Failed to create');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this collection?')) {
      try {
        await api.delete(`/admin/collections/${id}`);
        toast.success('Collection deleted');
        fetchCollections();
      } catch (err) {
        toast.error('Failed to delete collection');
      }
    }
  };

  const openModal = (collection = null) => {
    if (collection) {
      setEditingCollection(collection);
      setFormData({
        title: collection.title,
        subtitle: collection.subtitle || '',
        imageUrl: collection.imageUrl,
        gridSpan: collection.gridSpan,
        categoryName: collection.categoryName || (categories.length > 0 ? categories[0].name : ''),
        displayOrder: collection.displayOrder
      });
    } else {
      setEditingCollection(null);
      setFormData({
        title: '',
        subtitle: '',
        imageUrl: '',
        gridSpan: 'SMALL',
        categoryName: categories.length > 0 ? categories[0].name : '',
        displayOrder: collections.length + 1
      });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif text-charcoal">Collections</h1>
        <button 
          onClick={() => openModal()}
          className="bg-sage-green text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-sage-green/90 transition-colors"
        >
          <Plus size={20} /> Add Collection
        </button>
      </div>

      <div className="bg-surface rounded-lg shadow-sm border border-soft-taupe/20 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-soft-taupe/10 border-b border-soft-taupe/20">
            <tr>
              <th className="p-4 font-medium text-charcoal/70">Order</th>
              <th className="p-4 font-medium text-charcoal/70">Image</th>
              <th className="p-4 font-medium text-charcoal/70">Title</th>
              <th className="p-4 font-medium text-charcoal/70">Category</th>
              <th className="p-4 font-medium text-charcoal/70">Grid Size</th>
              <th className="p-4 font-medium text-charcoal/70 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-charcoal/50">Loading...</td>
              </tr>
            ) : collections.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-charcoal/50">No collections found. Create one above.</td>
              </tr>
            ) : (
              collections.map((c) => (
                <tr key={c.id} className="border-b border-soft-taupe/10 hover:bg-soft-taupe/5 transition-colors">
                  <td className="p-4 text-charcoal">{c.displayOrder}</td>
                  <td className="p-4">
                    {c.imageUrl ? (
                      <img src={c.imageUrl} alt={c.title} className="w-16 h-16 object-cover rounded shadow-sm" />
                    ) : (
                      <div className="w-16 h-16 bg-soft-taupe/20 rounded flex items-center justify-center text-charcoal/30">
                        <ImageIcon size={24} />
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-charcoal">
                    <div className="font-medium">{c.title}</div>
                    <div className="text-xs text-charcoal/50">{c.subtitle}</div>
                  </td>
                  <td className="p-4 text-charcoal">{c.categoryName}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 text-xs rounded bg-charcoal/5 text-charcoal/70">{c.gridSpan}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => openModal(c)} className="text-charcoal/50 hover:text-sage-green transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => handleDelete(c.id)} className="text-charcoal/50 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center z-50">
          <div className="bg-surface p-8 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-serif text-charcoal mb-6">
              {editingCollection ? 'Edit Collection' : 'New Collection'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-charcoal/70 mb-1">Title</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full border border-soft-taupe/30 rounded p-2 focus:outline-none focus:border-sage-green bg-transparent text-charcoal"
                  />
                </div>
                <div>
                  <label className="block text-sm text-charcoal/70 mb-1">Subtitle</label>
                  <input 
                    type="text" 
                    value={formData.subtitle}
                    onChange={e => setFormData({...formData, subtitle: e.target.value})}
                    className="w-full border border-soft-taupe/30 rounded p-2 focus:outline-none focus:border-sage-green bg-transparent text-charcoal"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-charcoal/70 mb-1">Image URL</label>
                <input 
                  type="url" 
                  required
                  value={formData.imageUrl}
                  onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                  className="w-full border border-soft-taupe/30 rounded p-2 focus:outline-none focus:border-sage-green bg-transparent text-charcoal mb-2"
                />
                {formData.imageUrl && (
                  <div className="mt-2 text-sm text-charcoal/50">
                    <p className="mb-1">Preview:</p>
                    <img src={formData.imageUrl} alt="Preview" className="w-full max-w-xs h-32 object-cover rounded shadow-sm border border-soft-taupe/20" onError={(e) => e.target.style.display = 'none'} />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-charcoal/70 mb-1">Link to Category</label>
                  <select 
                    required
                    value={formData.categoryName}
                    onChange={e => setFormData({...formData, categoryName: e.target.value})}
                    className="w-full border border-soft-taupe/30 rounded p-2 focus:outline-none focus:border-sage-green bg-transparent text-charcoal"
                  >
                    <option value="">Select a category</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-charcoal/70 mb-1">Grid Size (Layout)</label>
                  <select 
                    value={formData.gridSpan}
                    onChange={e => setFormData({...formData, gridSpan: e.target.value})}
                    className="w-full border border-soft-taupe/30 rounded p-2 focus:outline-none focus:border-sage-green bg-transparent text-charcoal"
                  >
                    <option value="SMALL">Small (1x1)</option>
                    <option value="MEDIUM">Medium (Wide)</option>
                    <option value="LARGE">Large (Feature Block)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-charcoal/70 mb-1">Display Order</label>
                <input 
                  type="number" 
                  min="1"
                  required
                  value={formData.displayOrder}
                  onChange={e => setFormData({...formData, displayOrder: parseInt(e.target.value)})}
                  className="w-full border border-soft-taupe/30 rounded p-2 focus:outline-none focus:border-sage-green bg-transparent text-charcoal"
                />
              </div>

              <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-soft-taupe/20">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-charcoal hover:bg-soft-taupe/10 rounded transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-charcoal text-white rounded hover:bg-charcoal/90 transition-colors"
                >
                  {editingCollection ? 'Save Changes' : 'Create Collection'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCollections;
