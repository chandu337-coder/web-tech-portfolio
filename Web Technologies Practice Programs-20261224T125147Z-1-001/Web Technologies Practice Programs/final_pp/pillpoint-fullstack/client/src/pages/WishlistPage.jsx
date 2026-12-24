import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart } = useCart();
  const { user, loading: authLoading } = useAuth();

  if (authLoading) return <div className="max-w-5xl mx-auto px-4 py-12"><div className="skeleton h-56 rounded-3xl" /></div>;
  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
          <Heart className="w-7 h-7" />
        </div>
        <h1 className="font-heading text-2xl font-extrabold text-slate-900">Sign in to View Your Wishlist</h1>
        <p className="text-sm text-slate-600">Save your favorite everyday wellness products across devices.</p>
        <Link to="/login?redirect=/wishlist" className="inline-block px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold">
          Login to Continue
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />
      <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
        My Wishlist ({wishlist.length})
      </h1>

      {wishlist.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7" />
          </div>
          <h2 className="font-heading text-lg font-bold text-slate-900">Your wishlist is empty</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Tap the heart icon on any product to save it here for quick reordering later.
          </p>
          <Link to="/products" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold">
            Explore Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {wishlist.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-xs">
              <div>
                <Link to={`/products/${item.slug}`} className="block bg-slate-50 rounded-xl p-3 mb-3">
                  <img src={item.image_url} alt={item.name} className="w-full h-40 object-contain" />
                </Link>
                <p className="text-xs font-semibold text-teal-700">{item.brand}</p>
                <Link to={`/products/${item.slug}`} className="font-heading font-bold text-sm text-slate-900 hover:text-teal-700 line-clamp-2">
                  {item.name}
                </Link>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-lg font-extrabold text-slate-900">₹{item.selling_price}</span>
                  {item.mrp > item.selling_price && (
                    <span className="text-xs text-slate-400 line-through">₹{item.mrp}</span>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  disabled={item.stock <= 0}
                  onClick={() => moveWishlistToCart(item.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 disabled:bg-slate-200 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(item.id)}
                  className="p-2 rounded-xl border border-slate-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
