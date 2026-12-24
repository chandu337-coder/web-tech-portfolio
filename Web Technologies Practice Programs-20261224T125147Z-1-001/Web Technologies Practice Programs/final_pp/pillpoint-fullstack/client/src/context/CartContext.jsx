import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CartContext = createContext(null);
const GUEST_CART_KEY = 'pillpoint_guest_cart';

function computeSummary(items) {
  let mrpTotal = 0;
  let sellingTotal = 0;
  let itemCount = 0;
  let requiresPrescription = false;

  for (const item of items) {
    mrpTotal += item.mrp * item.quantity;
    sellingTotal += item.selling_price * item.quantity;
    itemCount += item.quantity;
    if (item.prescription_required) requiresPrescription = true;
  }

  const discount = Math.max(0, Math.round(mrpTotal - sellingTotal));
  const deliveryCharge = sellingTotal === 0 ? 0 : sellingTotal >= 499 ? 0 : 49;
  return {
    itemCount,
    mrpTotal: Math.round(mrpTotal),
    subtotal: Math.round(sellingTotal),
    discount,
    deliveryCharge,
    grandTotal: Math.round(sellingTotal + deliveryCharge),
    freeDeliveryThreshold: 499,
    requiresPrescription
  };
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [items, setItems] = useState([]);
  const [savedForLater, setSavedForLater] = useState([]);
  const [summary, setSummary] = useState(computeSummary([]));
  const [wishlist, setWishlist] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);

  const loadGuestCart = useCallback(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]');
      setItems(raw);
      setSavedForLater([]);
      setSummary(computeSummary(raw));
    } catch {
      setItems([]);
      setSummary(computeSummary([]));
    }
  }, []);

  const refreshCart = useCallback(async () => {
    if (!user) {
      loadGuestCart();
      return;
    }
    setCartLoading(true);
    try {
      // Sync guest cart items if any exist
      const guestRaw = JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]');
      let data;
      if (guestRaw.length > 0) {
        data = await apiRequest('/cart/sync', {
          method: 'POST',
          body: { items: guestRaw.map((g) => ({ productId: g.product_id, quantity: g.quantity })) }
        });
        localStorage.removeItem(GUEST_CART_KEY);
      } else {
        data = await apiRequest('/cart');
      }
      setItems(data.items || []);
      setSavedForLater(data.savedForLater || []);
      setSummary(data.summary || computeSummary([]));
    } catch {
      // keep existing state on transient errors
    } finally {
      setCartLoading(false);
    }
  }, [user, loadGuestCart]);

  const refreshWishlist = useCallback(async () => {
    if (!user) {
      setWishlist([]);
      return;
    }
    try {
      const data = await apiRequest('/wishlist');
      setWishlist(data.items || []);
    } catch {}
  }, [user]);

  useEffect(() => {
    refreshCart();
    refreshWishlist();
  }, [refreshCart, refreshWishlist]);

  const addToCart = async (product, quantity = 1) => {
    if (!user) {
      const current = JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]');
      const idx = current.findIndex((i) => i.product_id === product.id);
      const nextQty = (idx >= 0 ? current[idx].quantity : 0) + quantity;
      if (nextQty > product.stock) {
        showToast(`Only ${product.stock} unit(s) available in stock.`, 'error');
        return false;
      }
      if (idx >= 0) {
        current[idx].quantity = nextQty;
      } else {
        current.unshift({
          cart_item_id: `guest-${product.id}`,
          product_id: product.id,
          name: product.name,
          slug: product.slug,
          brand: product.brand,
          category_name: product.category_name,
          mrp: product.mrp,
          discount_percent: product.discount_percent,
          selling_price: product.selling_price,
          stock: product.stock,
          image_url: product.image_url,
          prescription_required: Boolean(product.prescription_required),
          quantity
        });
      }
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(current));
      setItems(current);
      setSummary(computeSummary(current));
      showToast(`${product.name} added to cart.`);
      return true;
    }

    try {
      const data = await apiRequest('/cart/add', {
        method: 'POST',
        body: { productId: product.id, quantity }
      });
      setItems(data.items);
      setSavedForLater(data.savedForLater);
      setSummary(data.summary);
      showToast(`${product.name} added to cart.`);
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    if (!user) {
      let current = JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]');
      if (quantity <= 0) {
        current = current.filter((i) => i.cart_item_id !== cartItemId);
      } else {
        current = current.map((i) => {
          if (i.cart_item_id === cartItemId) {
            if (quantity > i.stock) {
              showToast(`Only ${i.stock} unit(s) available.`, 'error');
              return i;
            }
            return { ...i, quantity };
          }
          return i;
        });
      }
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(current));
      setItems(current);
      setSummary(computeSummary(current));
      return;
    }

    try {
      const data = await apiRequest(`/cart/item/${cartItemId}`, {
        method: 'PUT',
        body: { quantity }
      });
      setItems(data.items);
      setSavedForLater(data.savedForLater);
      setSummary(data.summary);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const removeItem = async (cartItemId) => {
    if (!user) {
      const current = JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]').filter(
        (i) => i.cart_item_id !== cartItemId
      );
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(current));
      setItems(current);
      setSummary(computeSummary(current));
      showToast('Item removed from cart.', 'info');
      return;
    }
    try {
      const data = await apiRequest(`/cart/item/${cartItemId}`, { method: 'DELETE' });
      setItems(data.items);
      setSavedForLater(data.savedForLater);
      setSummary(data.summary);
      showToast('Item removed from cart.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const toggleSaveForLater = async (cartItemId) => {
    if (!user) {
      showToast('Please sign in to save items for later.', 'info');
      return;
    }
    try {
      const data = await apiRequest(`/cart/item/${cartItemId}/save-for-later`, { method: 'PATCH' });
      setItems(data.items);
      setSavedForLater(data.savedForLater);
      setSummary(data.summary);
      showToast(data.message);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const clearCart = async () => {
    if (!user) {
      localStorage.removeItem(GUEST_CART_KEY);
      setItems([]);
      setSummary(computeSummary([]));
      showToast('Cart cleared.', 'info');
      return;
    }
    try {
      const data = await apiRequest('/cart/clear', { method: 'DELETE' });
      setItems(data.items);
      setSavedForLater(data.savedForLater);
      setSummary(data.summary);
      showToast('Cart cleared.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const isInWishlist = (productId) => wishlist.some((w) => w.id === productId);

  const toggleWishlist = async (productId) => {
    if (!user) {
      showToast('Please sign in to save items to your wishlist.', 'info');
      return false;
    }
    try {
      const data = await apiRequest('/wishlist/toggle', {
        method: 'POST',
        body: { productId }
      });
      setWishlist(data.items || []);
      showToast(data.message);
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  const moveWishlistToCart = async (productId) => {
    try {
      const data = await apiRequest(`/wishlist/move-to-cart/${productId}`, { method: 'POST' });
      setWishlist(data.items || []);
      await refreshCart();
      showToast('Moved to cart!');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        savedForLater,
        summary,
        wishlist,
        cartLoading,
        addToCart,
        updateQuantity,
        removeItem,
        toggleSaveForLater,
        clearCart,
        refreshCart,
        refreshWishlist,
        isInWishlist,
        toggleWishlist,
        moveWishlistToCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
