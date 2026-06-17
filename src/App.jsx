import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Splash from './screens/Splash';
import Home from './screens/Home';
import Catalog from './screens/Catalog';
import ProductDetail from './screens/ProductDetail';
import Cart from './screens/Cart';
import Checkout from './screens/Checkout';
import Success from './screens/Success';
import Profile from './screens/Profile';
import OrderTracking from './screens/OrderTracking';
import RoutineBuilder from './screens/RoutineBuilder';
import Discover from './screens/Discover';
import Toast from './components/Toast';
import { dict } from './i18n';
import { Home as HomeIcon, Search as SearchIcon, ShoppingBag as CartIcon, User as UserIcon, PlayCircle as DiscoverIcon } from 'lucide-react';
import productsData from './data.json';

function useStickyState(defaultValue, key) {
  const [value, setValue] = useState(() => {
    try {
      const stickyValue = window.localStorage.getItem(key);
      return stickyValue !== null ? JSON.parse(stickyValue) : defaultValue;
    } catch (err) {
      return defaultValue;
    }
  });
  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [lang, setLang] = useStickyState('id', 'haneul_lang');
  const t = dict[lang];
  const [selectedProduct, setSelectedProduct] = useStickyState(null, 'haneul_selectedProduct');
  const [selectedFilter, setSelectedFilter] = useStickyState({ type: null, value: null }, 'haneul_selectedFilter');
  const [cart, setCart] = useStickyState([], 'haneul_cart');
  const [wishlist, setWishlist] = useStickyState([], 'haneul_wishlist');
  const [orders, setOrders] = useStickyState([], 'haneul_orders');

  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.name === product.name)) {
      setWishlist(wishlist.filter(item => item.name !== product.name));
      triggerToast('Removed from Wishlist');
    } else {
      setWishlist([...wishlist, product]);
      triggerToast('Added to Wishlist');
    }
  };

  const addToCart = (product, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === product.name);
      if (existing) return prev.map(item => item.name === product.name ? { ...item, quantity: item.quantity + quantity } : item);
      return [...prev, { ...product, quantity }];
    });
    triggerToast('Added to Bag');
  };

  const updateCartQuantity = (name, quantity) => setCart(prev => prev.map(item => item.name === name ? { ...item, quantity } : item));
  const removeFromCart = (name) => setCart(prev => prev.filter(item => item.name !== name));

  const placeOrder = (total) => {
    setOrders([{ id: "HN" + Math.floor(1000 + Math.random() * 9000), date: new Date().toLocaleDateString(), items: [...cart], total, status: 'processing' }, ...orders]);
    setCart([]);
  };

  const BottomNav = () => {
    const currentScreen = location.pathname;
    if (['/', '/splash', '/product', '/checkout', '/success', '/routine_builder'].includes(currentScreen)) return null;
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    return (
      <div className="bottom-nav">
        <div className={`nav-item ${currentScreen === '/home' ? 'active' : ''}`} onClick={() => navigate('/home')} aria-label="Home">
          <HomeIcon size={24} color={currentScreen === '/home' ? '#4b6043' : '#9ca3af'} />
          <span style={{color: currentScreen === '/home' ? '#4b6043' : '#9ca3af'}}>{t.home}</span>
        </div>
        <div className={`nav-item ${currentScreen === '/discover' ? 'active' : ''}`} onClick={() => navigate('/discover')} aria-label="Discover">
          <DiscoverIcon size={24} color={currentScreen === '/discover' ? '#4b6043' : '#9ca3af'} />
          <span style={{color: currentScreen === '/discover' ? '#4b6043' : '#9ca3af'}}>Discover</span>
        </div>
        <div className={`nav-item ${currentScreen === '/cart' ? 'active' : ''}`} onClick={() => navigate('/cart')} aria-label="Cart">
          <CartIcon size={24} color={currentScreen === '/cart' ? '#4b6043' : '#9ca3af'} className={cartCount > 0 ? 'cart-bounce' : ''} />
          <span style={{color: currentScreen === '/cart' ? '#4b6043' : '#9ca3af'}}>{t.cart}</span>
          {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
        </div>
        <div className={`nav-item ${currentScreen === '/profile' ? 'active' : ''}`} onClick={() => navigate('/profile')} aria-label="Profile">
          <UserIcon size={24} color={currentScreen === '/profile' ? '#4b6043' : '#9ca3af'} />
          <span style={{color: currentScreen === '/profile' ? '#4b6043' : '#9ca3af'}}>{t.profile}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Navigate to="/splash" replace />} />
        <Route path="/splash" element={<Splash onNext={() => navigate('/home')} />} />
        <Route path="/home" element={
          <Home t={t} products={productsData} 
            onSelectProduct={(p) => { setSelectedProduct(p); navigate('/product'); }} 
            onSelectFilter={(type, val) => { setSelectedFilter({type, value: val}); navigate('/catalog'); }} 
            wishlist={wishlist} toggleWishlist={toggleWishlist} 
            openRoutineBuilder={() => navigate('/routine_builder')} 
          />
        } />
        <Route path="/routine_builder" element={
          <RoutineBuilder products={productsData} onAddToCart={(p) => addToCart(p, 1)} goBack={() => navigate(-1)} />
        } />
        <Route path="/discover" element={
          <Discover products={productsData} onAddToCart={(p) => addToCart(p, 1)} onToggleWishlist={(id) => toggleWishlist({name: productsData.find(p => p.id === id)?.name || ''})} wishlist={wishlist.map(w => productsData.find(p => p.name === w.name)?.id)} />
        } />
        <Route path="/catalog" element={
          <Catalog t={t} filter={selectedFilter} onSelectFilter={(type, val) => setSelectedFilter({type, value: val})} onSelectProduct={(p) => { setSelectedProduct(p); navigate('/product'); }} wishlist={wishlist} toggleWishlist={toggleWishlist} />
        } />
        <Route path="/product" element={
          <ProductDetail t={t} product={selectedProduct} onBack={() => navigate(-1)} onAddToCart={(p, q) => { addToCart(p, q); navigate('/cart'); }} wishlist={wishlist} toggleWishlist={toggleWishlist} onSelectRelated={(p) => setSelectedProduct(p)} />
        } />
        <Route path="/cart" element={
          <Cart t={t} cart={cart} onUpdateQuantity={updateCartQuantity} onRemove={removeFromCart} onCheckout={() => navigate('/checkout')} />
        } />
        <Route path="/checkout" element={
          <Checkout t={t} cart={cart} onBack={() => navigate(-1)} onComplete={(total) => { placeOrder(total); navigate('/success'); }} />
        } />
        <Route path="/success" element={
          <Success t={t} onGoHome={() => navigate('/home')} />
        } />
        <Route path="/profile" element={
          <Profile t={t} lang={lang} onToggleLang={() => setLang(lang === 'id' ? 'en' : 'id')} onTrackOrder={() => navigate('/orders')} wishlist={wishlist} onSelectProduct={(p) => { setSelectedProduct(p); navigate('/product'); }} />
        } />
        <Route path="/orders" element={
          <OrderTracking t={t} orders={orders} onBack={() => navigate(-1)} />
        } />
      </Routes>

      <BottomNav />
      <Toast message={toastMsg} isVisible={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
}
