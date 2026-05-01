import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    imageUrl: '',
    categoryId: ''
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      toast.error('Failed to load categories');
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products?size=100'); // Fetch a large page for simple admin
      setProducts(res.data.content || []);
    } catch (err) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price,
        stock: product.stock,
        imageUrl: product.imageUrl || '',
        categoryId: product.categoryId || ''
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/admin/products/${editingProduct.id}`, formData);
        toast.success('Product updated successfully');
      } else {
        await api.post('/admin/products', formData);
        toast.success('Product created successfully');
      }
      closeModal();
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/admin/products/${id}`);
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (err) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif text-charcoal">Products</h1>
        <button 
          onClick={() => openModal()}
          className="flex items-center gap-2 bg-sage-green text-white px-4 py-2 rounded shadow hover:bg-[#3d4b40] transition-colors"
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse h-64 bg-soft-taupe/20 rounded w-full"></div>
      ) : (
        <div className="bg-surface rounded shadow-sm border border-soft-taupe/20 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-soft-taupe/10 border-b border-soft-taupe/20">
                <th className="p-4 text-sm font-medium text-charcoal/80">Product</th>
                <th className="p-4 text-sm font-medium text-charcoal/80">Price</th>
                <th className="p-4 text-sm font-medium text-charcoal/80">Stock</th>
                <th className="p-4 text-sm font-medium text-charcoal/80">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan="4" className="p-8 text-center text-charcoal/50">No products found.</td></tr>
              ) : products.map(product => (
                <tr key={product.id} className="border-b border-soft-taupe/10 hover:bg-soft-taupe/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img src={product.imageUrl || 'https://via.placeholder.com/40'} alt={product.name} className="w-10 h-10 object-cover rounded" />
                      <span className="font-medium text-charcoal">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-charcoal/80">${product.price.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4 flex gap-3">
                    <button onClick={() => openModal(product)} className="text-blue-500 hover:text-blue-700 transition-colors"><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-700 transition-colors"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-lg shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif text-charcoal">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={closeModal} className="text-charcoal/50 hover:text-charcoal"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm mb-1 text-charcoal/80">Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border border-soft-taupe/40 p-2 rounded focus:outline-none focus:border-sage-green" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 text-charcoal/80">Price ($)</label>
                  <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} className="w-full border border-soft-taupe/40 p-2 rounded focus:outline-none focus:border-sage-green" />
                </div>
                <div>
                  <label className="block text-sm mb-1 text-charcoal/80">Stock</label>
                  <input required type="number" name="stock" value={formData.stock} onChange={handleInputChange} className="w-full border border-soft-taupe/40 p-2 rounded focus:outline-none focus:border-sage-green" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1 text-charcoal/80">Description</label>
                <textarea rows="3" name="description" value={formData.description} onChange={handleInputChange} className="w-full border border-soft-taupe/40 p-2 rounded focus:outline-none focus:border-sage-green"></textarea>
              </div>
              <div>
                <label className="block text-sm mb-1 text-charcoal/80">Image URL</label>
                <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} className="w-full border border-soft-taupe/40 p-2 rounded focus:outline-none focus:border-sage-green" />
              </div>
              <div>
                <label className="block text-sm mb-1 text-charcoal/80">Category</label>
                <select 
                  name="categoryId" 
                  value={formData.categoryId} 
                  onChange={handleInputChange} 
                  className="w-full border border-soft-taupe/40 bg-surface p-2 rounded focus:outline-none focus:border-sage-green"
                >
                  <option value="">Select Category (Optional)</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="mt-4 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 border border-soft-taupe/40 rounded text-charcoal hover:bg-soft-taupe/10">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-sage-green text-white rounded hover:bg-[#3d4b40]">{editingProduct ? 'Save Changes' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
