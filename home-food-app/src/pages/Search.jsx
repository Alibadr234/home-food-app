import React, { useState } from 'react';
import { MagnifyingGlassIcon, FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';
import ProductCard from '../components/ui/ProductCard';
import productsData from '../data/products.json';
import '../styles.css';


const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    rating: '',
    cook: ''
  });

  const categories = ['الكل', 'وجبات رئيسية', 'حلويات', 'مقبلات', 'مشروبات'];
  const priceRanges = [
    { label: 'أقل من ٥٠ ج.م', value: '0-50' },
    { label: '٥٠ - ١٠٠ ج.م', value: '50-100' },
    { label: 'أكثر من ١٠٠ ج.م', value: '100+' }
  ];

  const cooks = [...new Set(productsData.products.map(p => p.cookName))];

  const filteredProducts = productsData.products.filter(product => {
    // فلترة البحث
    const matchesSearch = product.name.includes(searchTerm) || 
                         product.cookName.includes(searchTerm) ||
                         product.description.includes(searchTerm);
    
    // فلترة التصنيف
    const matchesCategory = !filters.category || filters.category === 'الكل' || 
                           product.category === filters.category;
    
    // فلترة السعر
    let matchesPrice = true;
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (max) {
        matchesPrice = product.price >= min && product.price <= max;
      } else {
        matchesPrice = product.price >= min;
      }
    }
    
    // فلترة التقييم
    const matchesRating = !filters.rating || product.rating >= parseFloat(filters.rating);
    
    // فلترة الطباخ
    const matchesCook = !filters.cook || product.cookName === filters.cook;
    
    return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesCook;
  });

  const clearFilters = () => {
    setFilters({
      category: '',
      priceRange: '',
      rating: '',
      cook: ''
    });
  };

  return (
    <div className="search-page">
      <div className="container">
        {/* Search Header */}
        <div className="search-header">
          <h1>ابحث عن طبقك المفضل</h1>
          
          <div className="search-box-large">
            <MagnifyingGlassIcon className="search-icon" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث عن طباخ، أكلة، أو مطبخ..."
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="clear-search">
                <XMarkIcon />
              </button>
            )}
          </div>

          <button 
            className={`filter-toggle ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FunnelIcon />
            <span>فلترة النتائج</span>
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="filters-panel">
            <div className="filters-header">
              <h3>فلترة البحث</h3>
              <button onClick={clearFilters} className="clear-filters">
                مسح الكل
              </button>
            </div>

            <div className="filters-grid">
              {/* Category Filter */}
              <div className="filter-group">
                <label>التصنيف</label>
                <select 
                  value={filters.category} 
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                >
                  <option value="">الكل</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div className="filter-group">
                <label>السعر</label>
                <select 
                  value={filters.priceRange} 
                  onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                >
                  <option value="">الكل</option>
                  {priceRanges.map(range => (
                    <option key={range.value} value={range.value}>{range.label}</option>
                  ))}
                </select>
              </div>

              {/* Rating Filter */}
              <div className="filter-group">
                <label>التقييم</label>
                <select 
                  value={filters.rating} 
                  onChange={(e) => setFilters({...filters, rating: e.target.value})}
                >
                  <option value="">الكل</option>
                  <option value="4">٤ نجوم فأكثر</option>
                  <option value="4.5">٤.٥ نجوم فأكثر</option>
                </select>
              </div>

              {/* Cook Filter */}
              <div className="filter-group">
                <label>الطباخ</label>
                <select 
                  value={filters.cook} 
                  onChange={(e) => setFilters({...filters, cook: e.target.value})}
                >
                  <option value="">الكل</option>
                  {cooks.map(cook => (
                    <option key={cook} value={cook}>{cook}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="search-results">
          <div className="results-header">
            <p>{filteredProducts.length} نتيجة بحث</p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <img src="https://via.placeholder.com/200x200?text=لا+توجد+نتائج" alt="لا توجد نتائج" />
              <h3>لا توجد نتائج للبحث</h3>
              <p>جرب كلمات بحث مختلفة أو أزل بعض الفلاتر</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;