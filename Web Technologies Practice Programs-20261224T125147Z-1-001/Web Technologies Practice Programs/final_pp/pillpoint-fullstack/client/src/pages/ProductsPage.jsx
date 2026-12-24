import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, RotateCcw, Search } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeleton';
import { apiRequest } from '../services/api';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [facets, setFacets] = useState({ brands: [], productTypes: [] });
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const condition = searchParams.get('condition') || '';
  const brand = searchParams.get('brand') || '';
  const productType = searchParams.get('productType') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const minRating = searchParams.get('minRating') || '';
  const minDiscount = searchParams.get('minDiscount') || '';
  const inStock = searchParams.get('inStock') || '';
  const sort = searchParams.get('sort') || 'popularity';
  const page = Number(searchParams.get('page') || 1);

  useEffect(() => {
    apiRequest('/products/categories').then((d) => setCategories(d.categories || [])).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    if (condition) params.set('condition', condition);
    if (brand) params.set('brand', brand);
    if (productType) params.set('productType', productType);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (minRating) params.set('minRating', minRating);
    if (minDiscount) params.set('minDiscount', minDiscount);
    if (inStock) params.set('inStock', inStock);
    params.set('sort', sort);
    params.set('page', String(page));
    params.set('limit', '12');

    apiRequest(`/products?${params.toString()}`)
      .then((d) => {
        setProducts(d.products || []);
        setPagination(d.pagination || { total: 0, page: 1, totalPages: 1 });
        if (d.facets) setFacets(d.facets);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [q, category, condition, brand, productType, maxPrice, minRating, minDiscount, inStock, sort, page]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === '' || value === false || value === null) {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    if (key !== 'page') next.set('page', '1');
    setSearchParams(next);
  };

  const resetAllFilters = () => {
    setSearchParams({});
  };

  const activeTitle = condition
    ? condition
    : category
      ? categories.find((c) => c.slug === category)?.name || category
      : q
        ? `Search: “${q}”`
        : 'All Healthcare Products';

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-bold text-slate-900 text-sm">Filters</h2>
        <button
          type="button"
          onClick={resetAllFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-2">Category</label>
        <select
          value={category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>{c.name} ({c.product_count})</option>
          ))}
        </select>
      </div>

      {/* Brand */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-2">Brand</label>
        <select
          value={brand}
          onChange={(e) => updateFilter('brand', e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Brands</option>
          {facets.brands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
          <span>Max Price</span>
          <span className="text-teal-700">{maxPrice ? `Up to ₹${maxPrice}` : 'Any'}</span>
        </div>
        <input
          type="range"
          min="100"
          max="3000"
          step="100"
          value={maxPrice || 3000}
          onChange={(e) => updateFilter('maxPrice', Number(e.target.value) === 3000 ? '' : e.target.value)}
          className="w-full accent-teal-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>₹100</span>
          <span>₹1500</span>
          <span>₹3000+</span>
        </div>
      </div>

      {/* Product Type */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-2">Product Type</label>
        <div className="flex flex-wrap gap-1.5">
          {['', ...facets.productTypes].map((pt) => (
            <button
              key={pt || 'all'}
              type="button"
              onClick={() => updateFilter('productType', pt)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                productType === pt
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
              }`}
            >
              {pt || 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-2">Customer Rating</label>
        <div className="space-y-1.5 text-xs">
          {[
            { label: 'Any Rating', val: '' },
            { label: '4.5★ & above', val: '4.5' },
            { label: '4.0★ & above', val: '4.0' }
          ].map((opt) => (
            <label key={opt.label} className="flex items-center gap-2 cursor-pointer text-slate-700">
              <input
                type="radio"
                name="minRating"
                checked={minRating === opt.val}
                onChange={() => updateFilter('minRating', opt.val)}
                className="accent-teal-600"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {/* Discount */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-2">Discount</label>
        <select
          value={minDiscount}
          onChange={(e) => updateFilter('minDiscount', e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
        >
          <option value="">Any Discount</option>
          <option value="10">10% or more</option>
          <option value="15">15% or more</option>
          <option value="20">20% or more</option>
        </select>
      </div>

      {/* Availability */}
      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={inStock === 'true'}
          onChange={(e) => updateFilter('inStock', e.target.checked ? 'true' : '')}
          className="rounded accent-teal-600"
        />
        Exclude Out of Stock
      </label>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: 'Products', to: '/products' }, { label: activeTitle }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">{activeTitle}</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Showing {products.length} of {pagination.total} items
            {condition && ' • Organized for educational navigation'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>

          <select
            value={sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            aria-label="Sort products"
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:border-teal-500"
          >
            <option value="popularity">Sort: Popularity</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block bg-white rounded-2xl border border-slate-200 p-5 sticky top-24 shadow-xs">
          {FilterPanel}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-7 h-7" />
              </div>
              <h2 className="font-heading text-lg font-bold text-slate-900">No products found</h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                We couldn’t match any items to your current search or filter selection. Try clearing a few filters.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => updateFilter('page', page - 1)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>
                  {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                    const pNum = idx + 1;
                    return (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => updateFilter('page', pNum)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold cursor-pointer ${
                          pNum === page
                            ? 'bg-teal-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => updateFilter('page', page + 1)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex justify-end lg:hidden">
          <div className="w-80 max-w-full bg-white h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <span className="font-heading font-bold text-slate-900">Filter Products</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-teal-600 text-white text-sm font-bold"
            >
              Show Results ({pagination.total})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
