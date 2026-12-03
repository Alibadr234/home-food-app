import React from 'react';
import { Link } from 'react-router-dom';
import {
  BeefIcon,
  SandwichIcon,
  IceCreamIcon,
  SaladIcon,
  CupSodaIcon
} from 'lucide-react';

import { StarIcon, MapPinIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import { ClockIcon, TruckIcon } from '@heroicons/react/24/outline';
import ProductCard from '../components/ui/ProductCard';
import productsData from '../data/products.json';
import cooksData from '../data/cooks.json';

import '../styles.css';

const Home = () => {
  const categories = [
    'الغداء النهاردة',
    'أكلات بيتي',
    'حلويات',
    'وجبات رئيسية',
    'مقبلات',
    'مشروبات'
  ];

  const products = productsData.products;

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>أكل بيتي زي ما أمك بتعمل</h1>
            <p>اختار من أشهر الطباخين في منطقتك</p>
            <button className="hero-btn">شوف العروض</button>
          </div>
        </div>
      </section>


      <div className="container">
        {/* Categories */}
{/* Categories Section */}
<section className="categories-section">
  <div className="container">
    <div className="section-header">
      <h2>أقسام سريعة</h2>
      <Link to="/categories" className="view-all">
        مشاهدة الكل
      </Link>
    </div>

    <div className="categories-grid">
      {/* 1. وجبات رئيسية */}
      <Link to="/category/main-dishes" className="category-card">
        <div className="category-icon">
          <BeefIcon />
        </div>
        <span className="category-name">وجبات رئيسية</span>
      </Link>

      {/* 2. سندوتشات */}
      <Link to="/category/sandwiches" className="category-card">
        <div className="category-icon">
          <SandwichIcon />
        </div>
        <span className="category-name">سندوتشات</span>
      </Link>

      {/* 3. حلويات */}
      <Link to="/category/desserts" className="category-card">
        <div className="category-icon">
          <IceCreamIcon />
        </div>
        <span className="category-name">حلويات</span>
      </Link>

      {/* 4. مقبلات */}
      <Link to="/category/appetizers" className="category-card">
        <div className="category-icon">
          <SaladIcon />
        </div>
        <span className="category-name">مقبلات</span>
      </Link>

      {/* 5. مشروبات */}
      <Link to="/category/drinks" className="category-card">
        <div className="category-icon">
          <CupSodaIcon />
        </div>
        <span className="category-name">مشروبات</span>
      </Link>
    </div>
  </div>
</section>

        {/* Best Sellers */}
        <section style={{ marginBottom: '40px' }}>
          <div className="section-header">
            <h2>الأكثر مبيعاً</h2>
            <Link to="/bestsellers" className="view-all">عرض الكل</Link>
          </div>
          <div className="products-grid">
            {products.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

<section className="delivery-banner-home">
  <div className="banner-content">
    <h3>طلبك في الطريق!</h3>
    <p>يوصلك خلال ٤٥-٦٠ دقيقة</p>
  </div>
  <button className="track-btn">تتبع الطلب</button>
</section>
{/* <section className="offer-banner">
  <div className="banner-content">
    <h3>عرض خاص!</h3>
    <p>خصم ٢٠٪ على أول طلب</p>
  </div>
  <button className="offer-btn">احصل على العرض</button>
</section> */}
{/* <section className="info-banner">
  <div className="info-content">
    <h3>معلومة مهمة</h3>
    <p>التوصيل مجاني للطلبات فوق ١٠٠ ج.م</p>
  </div>
  <button className="info-btn">اعرف أكثر</button>
</section> */}
        <section className="cooks-section">
  <div className="container">
    <div className="cooks-header">
      <h2>أشهر الطباخين</h2>
      <Link to="/cooks" className="view-all-cooks">
        مشاهدة الكل <ChevronLeftIcon style={{ width: '16px', height: '16px' }} />
      </Link>
    </div>

    <div className="cooks-grid">
      {cooksData.cooks.slice(0, 4).map(cook => (
        <Link to={`/cook/${cook.id}`} key={cook.id} className="cook-card">
          <div 
            className="cook-cover" 
            style={{ backgroundImage: `url(${cook.coverImage})` }}
          ></div>
          


          <div className="cook-rating-badge">
            <StarIcon />
            <span>{cook.rating}</span>
          </div>

          <div className="cook-info">
            <h3 className="cook-name">{cook.name}</h3>
            
            <div className="cook-location">
              <MapPinIcon />
              <span>{cook.location}</span>
            </div>


            <div className="cook-specialty">
              {cook.specialty.slice(0, 2).map((spec, index) => (
                <span key={index} className="specialty-tag">{spec}</span>
              ))}
              {cook.specialty.length > 2 && (
                <span className="specialty-tag">+{cook.specialty.length - 2}</span>
              )}
            </div>

            <div className="cook-footer">
              <div className="delivery-info">
                <span className="delivery-time">
                  <ClockIcon /> {cook.deliveryTime}
                </span>
                <span className="delivery-fee">توصيل {cook.deliveryFee} ج.م</span>
              </div>
              <button className="view-products-btn">
                عرض المنتجات
              </button>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>

        {/* Recommended */}
        <section style={{ marginBottom: '40px' }}>
          <div className="section-header">
            <h2>اقتراحات لك</h2>
            <Link to="/recommended" className="view-all">عرض الكل</Link>
          </div>
          <div className="products-grid">
            {products.slice(2, 6).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;