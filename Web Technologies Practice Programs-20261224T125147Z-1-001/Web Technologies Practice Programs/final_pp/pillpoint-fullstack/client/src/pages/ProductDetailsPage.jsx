import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Star, Heart, ShoppingCart, ShieldAlert, CheckCircle2,
  Minus, Plus, Factory, PackageCheck, FileText, AlertTriangle
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

export default function ProductDetailsPage() {
  const { idOrSlug } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInWishlist, toggleWishlist } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError('');
    setQty(1);
    apiRequest(`/products/${idOrSlug}`)
      .then((d) => {
        setProduct(d.product);
        setReviews(d.reviews || []);
        setRelated(d.related || []);
      })
      .catch((err) => setError(err.message || 'Product not found.'))
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  const handleBuyNow = async () => {
    const ok = await addToCart(product, qty);
    if (ok) navigate('/cart');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      showToast('Please sign in to submit a review.', 'info');
      navigate('/login');
      return;
    }
    setSubmittingReview(true);
    try {
      const data = await apiRequest(`/products/${product.id}/reviews`, {
        method: 'POST',
        body: { rating: reviewRating, comment: reviewComment }
      });
      setReviews(data.reviews || []);
      setReviewComment('');
      showToast(data.message);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="skeleton h-96 rounded-3xl" />
          <div className="space-y-4">
            <div className="skeleton h-8 w-3/4 rounded" />
            <div className="skeleton h-5 w-1/3 rounded" />
            <div className="skeleton h-28 rounded-2xl" />
            <div className="skeleton h-12 w-1/2 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-extrabold text-slate-900">Product Not Found</h1>
        <p className="text-sm text-slate-600">{error || 'The requested product is unavailable.'}</p>
        <Link to="/products" className="inline-block px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold">
          Back to Products
        </Link>
      </div>
    );
  }

  const wished = isInWishlist(product.id);
  const inStock = product.stock > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Products', to: '/products' },
          { label: product.category_name, to: `/products?category=${product.category_slug || ''}` },
          { label: product.name }
        ]}
      />

      {/* Main Product Section */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Image Gallery */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
          <div className="bg-slate-50 rounded-2xl p-6 flex items-center justify-center">
            <img src={product.image_url} alt={product.name} className="w-full max-h-80 object-contain" />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span>Type: <strong className="text-slate-800">{product.product_type}</strong></span>
            <span>Condition: <strong className="text-slate-800">{product.health_condition || 'General Care'}</strong></span>
          </div>
        </div>

        {/* Details & Buy Box */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold">{product.brand}</span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">{product.category_name}</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {Number(product.rating).toFixed(1)} ({reviews.length} reviews)
              </span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">{product.name}</h1>
            <p className="text-sm text-slate-600 mt-2">{product.short_description}</p>
          </div>

          {/* Prescription Notice */}
          {product.prescription_required && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900 space-y-1">
                <p className="font-bold">This product may require a valid prescription or pharmacist verification.</p>
                <p>
                  Prescription required. Purchase is subject to verification by a qualified pharmacist and applicable laws.{' '}
                  <Link to="/prescriptions" className="underline font-bold">Upload your prescription here</Link>.
                </p>
              </div>
            </div>
          )}

          {/* Price Box */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900">₹{product.selling_price}</span>
              {product.mrp > product.selling_price && (
                <>
                  <span className="text-base text-slate-400 line-through">MRP ₹{product.mrp}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    Save {product.discount_percent}%
                  </span>
                </>
              )}
              <span className="text-xs text-slate-500 ml-auto">
                {inStock ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                    <PackageCheck className="w-4 h-4" /> In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span className="text-rose-600 font-bold">Currently Out of Stock</span>
                )}
              </span>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-slate-700 hover:bg-slate-200/60 rounded-l-xl cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-slate-900">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                  className="p-2.5 text-slate-700 hover:bg-slate-200/60 rounded-r-xl cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!inStock}
                onClick={() => addToCart(product, qty)}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </button>

              {!product.prescription_required ? (
                <button
                  type="button"
                  disabled={!inStock}
                  onClick={handleBuyNow}
                  className="px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer"
                >
                  Proceed to Buy
                </button>
              ) : (
                <Link
                  to="/prescriptions"
                  className="px-5 py-3 rounded-xl bg-amber-600 text-white text-sm font-bold hover:bg-amber-700"
                >
                  Upload Rx to Proceed
                </Link>
              )}

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                  wished ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white border-slate-200 text-slate-600 hover:text-rose-500'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-5 h-5 ${wished ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Information Cards */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div>
              <h2 className="font-heading font-bold text-slate-900 text-base mb-1.5">Product Description</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
            </div>

            {product.key_features?.length > 0 && (
              <div>
                <h3 className="font-heading font-bold text-slate-900 text-sm mb-2">Key Features</h3>
                <ul className="space-y-1.5">
                  {product.key_features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 text-xs sm:text-sm">
              <div>
                <h3 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-teal-600" /> Ingredients / Composition
                </h3>
                <p className="text-slate-600">{product.ingredients || 'See product packaging for full composition.'}</p>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Usage Information</h3>
                <p className="text-slate-600">{product.usage_info || 'Use strictly as directed on the label or by your healthcare professional.'}</p>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Storage Information</h3>
                <p className="text-slate-600">{product.storage_info}</p>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <Factory className="w-4 h-4 text-teal-600" /> Manufacturer
                </h3>
                <p className="text-slate-600">{product.manufacturer || product.brand}</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
              <AlertTriangle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                <strong>Safety &amp; Medical Disclaimer:</strong> Product details on PILLPOINT are for informational purposes only and do not replace medical advice from a qualified doctor or pharmacist. Always read packaging labels before use.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-heading font-bold text-lg text-slate-900">Customer Reviews ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p className="text-sm text-slate-500">No reviews yet. Be the first to share your experience!</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {reviews.map((r) => (
                <div key={r.id} className="py-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{r.author_name}</span>
                    <span className="inline-flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" /> {r.rating}/5
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleReviewSubmit} className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 h-fit">
          <h3 className="font-heading font-bold text-base text-slate-900">Write a Review</h3>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Rating</label>
            <select
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
            >
              <option value={5}>5 Stars — Excellent</option>
              <option value={4}>4 Stars — Very Good</option>
              <option value={3}>3 Stars — Good</option>
              <option value={2}>2 Stars — Fair</option>
              <option value={1}>1 Star — Poor</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Feedback</label>
            <textarea
              rows={3}
              required
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Share packaging, quality, or delivery experience..."
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-teal-500"
            />
          </div>
          <button
            type="submit"
            disabled={submittingReview}
            className="w-full py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 disabled:opacity-50 cursor-pointer"
          >
            {submittingReview ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <h2 className="font-heading text-xl font-extrabold text-slate-900 mb-4">Related Healthcare Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
