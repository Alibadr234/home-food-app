import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  StarIcon, 
  MapPinIcon, 
  ClockIcon, 
  CurrencyDollarIcon,
  ChevronRightIcon,
  TruckIcon 
} from '@heroicons/react/24/solid';
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline';
import ProductCard from '../components/ui/ProductCard';
import cooksData from '../data/cooks.json';
import '../styles.css';

const CookPage = () => {
  const { cookId } = useParams();
  const [cook, setCook] = useState(null);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    // جلب بيانات الطباخ
    const cookData = cooksData.cooks.find(c => c.id === parseInt(cookId));
    setCook(cookData);

    // جلب منتجات الطباخ
    const cookProducts = cooksData.products.filter(p => p.cookId === parseInt(cookId));
    setProducts(cookProducts);
  }, [cookId]);

  if (!cook) {
    return <div className="container">جاري التحميل...</div>;
  }

  // تصنيفات المنتجات
  const categories = ['الكل', ...new Set(products.map(p => p.category))];
  
  const filteredProducts = activeTab === 'الكل' 
    ? products 
    : products.filter(p => p.category === activeTab);

  return (
    <div className="cook-page">
      {/* Cover Image */}
      <div 
        className="cook-cover-large" 
        style={{ backgroundImage: `url(${cook.coverImage})` }}
      >
        <div className="cover-overlay"></div>
      </div>

      <div className="container">
        {/* Cook Info Card */}
        <div className="cook-info-card">
          <div className="cook-info-main">
            <img src={cook.image} alt={cook.name} className="cook-avatar-large" />
            
            <div className="cook-details">
              <h1 className="cook-title">{cook.name}</h1>
              
              <div className="cook-meta">
                <div className="meta-item">
                  <MapPinIcon />
                  <span>{cook.location}</span>
                </div>
                <div className="meta-item">
                  <StarIcon />
                  <span>{cook.rating} (‏{cook.totalOrders}+ طلب)</span>
                </div>
                <div className="meta-item">
                  <ClockIcon />
                  <span>{cook.deliveryTime}</span>
                </div>
                <div className="meta-item">
                  <TruckIcon />
                  <span>توصيل {cook.deliveryFee} ج.م</span>
                </div>
              </div>

              <p className="cook-bio">{cook.bio}</p>

              <div className="cook-specialties">
                {cook.specialty.map((spec, index) => (
                  <span key={index} className="specialty-badge">{spec}</span>
                ))}
              </div>
            </div>

            <button className="follow-cook-btn">
              <HeartOutline />
              متابعة
            </button>
          </div>

          <div className="cook-stats-grid">
            <div className="stat-box">
              <div className="stat-number">{cook.totalProducts}</div>
              <div className="stat-label">منتج</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">{cook.totalOrders}</div>
              <div className="stat-label">طلب مكتمل</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">{cook.rating}</div>
              <div className="stat-label">التقييم</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">{new Date(cook.joinedDate).toLocaleDateString('ar-EG')}</div>
              <div className="stat-label">انضم في</div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="cook-products-section">
          <div className="products-header">
            <h2>منتجات {cook.name}</h2>
            
            {/* Categories Tabs */}
            <div className="category-tabs">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`category-tab ${activeTab === cat ? 'active' : ''}`}
                  onClick={() => setActiveTab(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>لا توجد منتجات في هذا التصنيف</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookPage;