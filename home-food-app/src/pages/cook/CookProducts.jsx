import React, { useState } from 'react';
import { useCook } from '../../context/CookContext';
import AddProductModal from '../../components/cook/AddProductModal';
import '../../styles/cook-dashboard.css';

const CookProducts = () => {
  const { cookProducts, addProduct, updateProduct, deleteProduct } = useCook();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleAddProduct = (productData) => {
    addProduct({
      ...productData,
      image: 'https://via.placeholder.com/300x200', // الصورة افتراضية دلوقتي
      price: Number(productData.price),
      oldPrice: productData.oldPrice ? Number(productData.oldPrice) : null,
      quantity: Number(productData.quantity),
      prepTime: Number(productData.prepTime)
    });
    setIsModalOpen(false);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleUpdateProduct = (productData) => {
    updateProduct(editingProduct.id, {
      ...productData,
      price: Number(productData.price),
      oldPrice: productData.oldPrice ? Number(productData.oldPrice) : null,
      quantity: Number(productData.quantity),
      prepTime: Number(productData.prepTime)
    });
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="cook-main">
      <div className="cook-header">
        <h1>إدارة المنتجات</h1>
        <div className="cook-date">
          {new Date().toLocaleDateString('ar-EG')}
        </div>
      </div>

      <div className="products-header">
        <h2 style={{ color: 'var(--secondary)' }}>قائمة المنتجات ({cookProducts.length})</h2>
        <button className="add-product-btn" onClick={() => setIsModalOpen(true)}>
          <span>+</span> إضافة منتج جديد
        </button>
      </div>

      <div className="products-table">
        <table>
          <thead>
            <tr>
              <th>المنتج</th>
              <th>السعر</th>
              <th>التصنيف</th>
              <th>الكمية</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {cookProducts.map(product => (
              <tr key={product.id}>
                <td>
                  <div className="product-cell">
                    <img src={product.image} alt={product.name} />
                    <div>
                      <div style={{ fontWeight: '700' }}>{product.name}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>{product.prepTime} دقيقة</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{ fontWeight: '700', color: 'var(--primary)' }}>{product.price} ج.م</div>
                  {product.oldPrice && (
                    <div style={{ fontSize: '12px', color: '#666', textDecoration: 'line-through' }}>
                      {product.oldPrice} ج.م
                    </div>
                  )}
                </td>
                <td>{product.category}</td>
                <td>{product.quantity}</td>
                <td>
                  <span className={`status-badge ${product.available ? 'available' : 'unavailable'}`}>
                    {product.available ? 'متاح' : 'غير متاح'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEditProduct(product)}
                    >
                      تعديل
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      حذف
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddProductModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={editingProduct ? handleUpdateProduct : handleAddProduct}
        product={editingProduct}
      />
    </div>
  );
};

export default CookProducts;