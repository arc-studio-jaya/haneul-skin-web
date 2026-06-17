import React, { useState } from 'react';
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
import { dict } from './i18n';
import { Home as HomeIcon, Search as SearchIcon, ShoppingBag as CartIcon, User as UserIcon, PlayCircle as DiscoverIcon } from 'lucide-react';
import productsData from './data.json';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [lang, setLang] = useState('id');
  const t = dict[lang];
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState({ type: null, value: null });
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);

  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.name === product.name)) {
      setWishlist(wishlist.filter(item => item.name !== product.name));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const addToCart = (product, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === product.name);
      if (existing) return prev.map(item => item.name === product.name ? { ...item, quantity: item.quantity + quantity } : item);
      return [...prev, { ...product, quantity }];
    });
  };
  const updateCartQuantity = (name, quantity) => setCart(prev => prev.map(item => item.name === name ? { ...item, quantity } : item));
  const removeFromCart = (name) => setCart(prev => prev.filter(item => item.name !== name));

  const placeOrder = (total) => {
    setOrders([{ id: "HN" + Math.floor(1000 + Math.random() * 9000), date: new Date().toLocaleDateString(), items: [...cart], total, status: 'processing' }, ...orders]);
    setCart([]);
  };

  const BottomNav = () => {
    if (['splash', 'product', 'checkout', 'success', 'routine_builder'].includes(currentScreen)) return null;
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    return (
      <div className="bottom-nav">
        <div className={`nav-item ${currentScreen === 'home' ? 'active' : ''}`} onClick={() => setCurrentScreen('home')}>
          <HomeIcon size={24} color={currentScreen === 'home' ? '#4b6043' : '#9ca3af'} />
          <span style={{color: currentScreen === 'home' ? '#4b6043' : '#9ca3af'}}>{t.home}</span>
        </div>
        <div className={`nav-item ${currentScreen === 'discover' ? 'active' : ''}`} onClick={() => setCurrentScreen('discover')}>
          <DiscoverIcon size={24} color={currentScreen === 'discover' ? '#4b6043' : '#9ca3af'} />
          <span style={{color: currentScreen === 'discover' ? '#4b6043' : '#9ca3af'}}>Discover</span>
        </div>
        <div className={`nav-item ${currentScreen === 'cart' ? 'active' : ''}`} onClick={() => setCurrentScreen('cart')}>
          <CartIcon size={24} color={currentScreen === 'cart' ? '#4b6043' : '#9ca3af'} />
          <span style={{color: currentScreen === 'cart' ? '#4b6043' : '#9ca3af'}}>{t.cart}</span>
          {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
        </div>
        <div className={`nav-item ${currentScreen === 'profile' ? 'active' : ''}`} onClick={() => setCurrentScreen('profile')}>
          <UserIcon size={24} color={currentScreen === 'profile' ? '#4b6043' : '#9ca3af'} />
          <span style={{color: currentScreen === 'profile' ? '#4b6043' : '#9ca3af'}}>{t.profile}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      {currentScreen === 'splash' && <Splash onNext={() => setCurrentScreen('home')} />}
      
      {currentScreen === 'home' && (
        <Home t={t} products={productsData} onSelectProduct={(p) => { setSelectedProduct(p); setCurrentScreen('product'); }} onSelectFilter={(type, val) => { setSelectedFilter({type, value: val}); setCurrentScreen('catalog'); }} wishlist={wishlist} toggleWishlist={toggleWishlist} openRoutineBuilder={() => setCurrentScreen('routine_builder')} />
      )}
      
      {currentScreen === 'routine_builder' && (
        <RoutineBuilder products={productsData} onAddToCart={(p) => addToCart(p, 1)} goBack={() => setCurrentScreen('home')} />
      )}
      
      {currentScreen === 'discover' && (
        <Discover products={productsData} onAddToCart={(p) => addToCart(p, 1)} onToggleWishlist={(id) => toggleWishlist({name: productsData.find(p => p.id === id)?.name || ''})} wishlist={wishlist.map(w => productsData.find(p => p.name === w.name)?.id)} />
      )}
      
      {currentScreen === 'catalog' && (
        <Catalog t={t} filter={selectedFilter} onSelectFilter={(type, val) => setSelectedFilter({type, value: val})} onSelectProduct={(p) => { setSelectedProduct(p); setCurrentScreen('product'); }} wishlist={wishlist} toggleWishlist={toggleWishlist} />
      )}
      
      {currentScreen === 'product' && (
        <ProductDetail t={t} product={selectedProduct} onBack={() => setCurrentScreen('catalog')} onAddToCart={(p, q) => { addToCart(p, q); setCurrentScreen('cart'); }} wishlist={wishlist} toggleWishlist={toggleWishlist} onSelectRelated={(p) => setSelectedProduct(p)} />
      )}
      
      {currentScreen === 'cart' && (
        <Cart t={t} cart={cart} onUpdateQuantity={updateCartQuantity} onRemove={removeFromCart} onCheckout={() => setCurrentScreen('checkout')} />
      )}
      
      {currentScreen === 'checkout' && (
        <Checkout t={t} cart={cart} onBack={() => setCurrentScreen('cart')} onComplete={(total) => { placeOrder(total); setCurrentScreen('success'); }} />
      )}
      
      {currentScreen === 'success' && <Success t={t} onGoHome={() => setCurrentScreen('home')} />}
      
      {currentScreen === 'profile' && (
        <Profile t={t} lang={lang} onToggleLang={() => setLang(lang === 'id' ? 'en' : 'id')} onTrackOrder={() => setCurrentScreen('orders')} wishlist={wishlist} onSelectProduct={(p) => { setSelectedProduct(p); setCurrentScreen('product'); }} />
      )}
      
      {currentScreen === 'orders' && (
        <OrderTracking t={t} orders={orders} onBack={() => setCurrentScreen('profile')} />
      )}

      <BottomNav />
    </div>
  );
}
