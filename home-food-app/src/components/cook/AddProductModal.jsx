import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const AddProductModal = ({ isOpen, onClose, onSave, product = null }) => {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    price: product?.price || '',
    oldPrice: product?.oldPrice || '',
    category: product?.category || 'وجبات رئيسية',
    description: product?.description || '',
    quantity: product?.quantity || '',
    prepTime: product?.prepTime || '',
    available: product?.available !== undefined ? product.available : true
  });

  const categories = [
    'وجبات رئيسية',
    'حلويات',
    'مقبلات',
    'مشروبات',
    'سندوتشات',
    'أكلات صعيدي',
    'أكلات بحري'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{product ? 'تعديل المنتج' : 'إضافة منتج جديد'}</h2>
          <button className="close-modal" onClick={onClose}>
            <XMarkIcon style={{ width: '24px', height: '24px' }} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>اسم المنتج</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>السعر (ج.م)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>السعر القديم (اختياري)</label>
              <input
                type="number"
                name="oldPrice"
                value={formData.oldPrice}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>التصنيف</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>الكمية المتاحة</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>وقت التحضير (دقيقة)</label>
              <input
                type="number"
                name="prepTime"
                value={formData.prepTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <label>
                <input
                  type="checkbox"
                  name="available"
                  checked={formData.available}
                  onChange={handleChange}
                />
                {' '}المنتج متاح
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>وصف المنتج</label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="submit" className="add-product-btn" style={{ flex: 1 }}>
              {product ? 'تحديث' : 'إضافة'} المنتج
            </button>
            <button 
              type="button" 
              onClick={onClose}
              style={{ 
                flex: 1, 
                background: 'var(--gray-light)', 
                color: 'var(--secondary)',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;