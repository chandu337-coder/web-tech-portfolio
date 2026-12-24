import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, ShieldAlert, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, isInWishlist, toggleWishlist } = useCart();
  const wished = isInWishlist(product.id);
  const inStock = product.stock > 0;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-teal-200 transition-all flex flex-col overflow-hidden">
      <div className="relative bg-slate-50 p-3">
        <Link to={`/products/${product.slug}`} className="block overflow-hidden rounded-xl">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-44 object-contain group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.discount_percent > 0 && (
            <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-600 text-white shadow-sm">
              {product.discount_percent}% OFF
            </span>
          )}
          {product.prescription_required && (
            <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-300 inline-flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" /> Rx
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border shadow-sm transition-colors ${
            wished
              ? 'bg-rose-50 border-rose-200 text-rose-600'
              : 'bg-white/90 border-slate-200 text-slate-500 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
          <span className="font-semibold text-teal-700 truncate">{product.brand}</span>
          <span className="inline-flex items-center gap-1 text-amber-600 font-semibold shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {Number(product.rating).toFixed(1)}
          </span>
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="font-heading font-bold text-slate-900 text-sm leading-snug line-clamp-2 hover:text-teal-700 transition-colors"
        >
          {product.name}
        </Link>

        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 flex-1">
          {product.short_description}
        </p>

        <div className="mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-slate-900">₹{product.selling_price}</span>
              {product.mrp > product.selling_price && (
                <span className="text-xs text-slate-400 line-through">₹{product.mrp}</span>
              )}
            </div>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
            }`}>
              {inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              disabled={!inStock}
              onClick={() => addToCart(product, 1)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-teal-600 text-white hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              {inStock ? 'Add to Cart' : 'Unavailable'}
            </button>
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              title="View Details"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
