import React, { useState, useEffect } from 'react';
import { ShoppingBag, ChefHat, ShieldCheck, User, Globe, Bell, ShoppingCart, KeyRound, Sparkles, AlertCircle, RefreshCw, XCircle } from 'lucide-react';
import { Dish, Chef, Order, CartItem, Language, AppNotification } from './types';
import { mockChefs, mockDishes, mockNotifications, translations } from './data/mockData';
import LanguageSelector from './components/LanguageSelector';
import NotificationCenter from './components/NotificationCenter';
import AuthModal from './components/AuthModal';
import Cart from './components/Cart';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import CustomerDashboard from './views/CustomerDashboard';
import ChefDashboard from './views/ChefDashboard';
import AdminDashboard from './views/AdminDashboard';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [currentView, setCurrentView] = useState<'home' | 'customer' | 'chef' | 'admin'>('home');
  const [userProfile, setUserProfile] = useState<{ name: string; phone: string; role: 'customer' | 'chef' } | null>({
    name: 'Aarav Mehta',
    phone: '98234 56123',
    role: 'customer'
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>(['dish1', 'dish3']);
  const [chefs, setChefs] = useState<Chef[]>(mockChefs);
  const [dishes, setDishes] = useState<Dish[]>(mockDishes);
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications);

  // Initialize with some active or past orders to show data on launch
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'order-init-1',
      date: 'Today',
      chefId: 'chef1',
      chefName: 'Priya Sharma',
      items: [
        {
          dishId: 'dish1',
          name: 'Royal Shahi Paneer & Butter Naan Meal',
          quantity: 1,
          price: 249,
          image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=200'
        }
      ],
      subtotal: 249,
      gst: 12,
      deliveryFee: 30,
      total: 291,
      status: 'preparing',
      paymentMethod: 'UPI',
      pinCode: '560038',
      address: 'Apt 4B, Indiranagar Golden Heights',
      trackingStep: 2, // Chef Prepares
      customerName: 'Aarav Mehta',
      customerPhone: '98234 56123'
    }
  ]);

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = translations[currentLang] || translations.en;

  // Simple toast system
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add Item to Shopping Cart
  const handleAddToCart = (dish: Dish) => {
    const existing = cartItems.find((item) => item.dish.id === dish.id);
    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCartItems([...cartItems, { dish, quantity: 1 }]);
    }
    triggerToast(`🛒 Added "${dish.name}" to cart!`);
  };

  const handleUpdateCartQty = (dishId: string, delta: number) => {
    setCartItems(
      cartItems
        .map((item) => {
          if (item.dish.id === dishId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (dishId: string) => {
    setCartItems(cartItems.filter((item) => item.dish.id !== dishId));
  };

  const handleToggleFavorite = (dishId: string) => {
    if (favorites.includes(dishId)) {
      setFavorites(favorites.filter((id) => id !== dishId));
      triggerToast('Removed from favorites.');
    } else {
      setFavorites([...favorites, dishId]);
      triggerToast('Added to favorites! ❤️');
    }
  };

  // Checkout Checkout Order Handler
  const handleCheckoutOrder = (address: string, pinCode: string, paymentMethod: 'UPI' | 'Card' | 'COD') => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
    const gst = Math.round(subtotal * 0.05);
    const deliveryFee = subtotal > 300 ? 0 : 30;
    const total = subtotal + gst + deliveryFee;

    const newOrder: Order = {
      id: 'HT' + Math.floor(100000 + Math.random() * 900000).toString(),
      date: 'Today',
      chefId: cartItems[0].dish.chefId,
      chefName: cartItems[0].dish.chefName,
      items: cartItems.map((item) => ({
        dishId: item.dish.id,
        name: item.dish.name,
        quantity: item.quantity,
        price: item.dish.price,
        image: item.dish.image
      })),
      subtotal,
      gst,
      deliveryFee,
      total,
      status: 'pending',
      paymentMethod,
      pinCode,
      address,
      trackingStep: 1, // Placed Order
      customerName: userProfile?.name || 'Food Lover',
      customerPhone: userProfile?.phone || '9876543210'
    };

    setOrders([newOrder, ...orders]);
    setCartItems([]);
    setIsCartOpen(false);
    triggerToast('🎉 Order placed successfully!');

    // Dispatch Order Placed notification
    const newNotif: AppNotification = {
      id: Date.now().toString(),
      title: 'Order Received 📦',
      message: `Your homestyle order ${newOrder.id.slice(0, 8)} has been routed to Chef ${newOrder.chefName}.`,
      time: 'Just now',
      type: 'order',
      read: false
    };
    setNotifications([newNotif, ...notifications]);

    // Redirect user to customer dashboard to view tracking status instantly
    setCurrentView('customer');
  };

  // Advance Order Step (Simulate delivery tracker phases)
  const handleAdvanceOrderStep = (orderId: string) => {
    setOrders(
      orders.map((o) => {
        if (o.id === orderId) {
          const nextStep = o.trackingStep + 1;
          let nextStatus = o.status;
          if (nextStep === 2) nextStatus = 'preparing';
          else if (nextStep === 3) nextStatus = 'out-for-delivery';
          else if (nextStep === 4) nextStatus = 'delivered';

          if (nextStep === 4) {
            triggerToast('🍲 Order delivered! Enjoy your homestyle meal.');
            // notify
            const deliveredNotif: AppNotification = {
              id: Date.now().toString(),
              title: 'Order Safely Delivered 🎉',
              message: `Enjoy your hot homestyle meal from Chef ${o.chefName}! Rate the food under My Orders.`,
              time: 'Just now',
              type: 'order',
              read: false
            };
            setNotifications([deliveredNotif, ...notifications]);
          }

          return {
            ...o,
            trackingStep: Math.min(4, nextStep),
            status: nextStatus
          };
        }
        return o;
      })
    );
  };

  // Chef order status upgrade (accepting, dispatching)
  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(
      orders.map((o) => {
        if (o.id === orderId) {
          let step = o.trackingStep;
          if (status === 'preparing') step = 2;
          if (status === 'out-for-delivery') step = 3;
          if (status === 'delivered') step = 4;

          triggerToast(`Order status updated to "${status}"`);
          return { ...o, status, trackingStep: step };
        }
        return o;
      })
    );
  };

  // Admin verifies chef licensing
  const handleVerifyChef = (chefId: string) => {
    setChefs(
      chefs.map((c) => (c.id === chefId ? { ...c, isVerified: true } : c))
    );
    triggerToast('✓ Chef license verified & approved!');
  };

  // Add new dish to marketplace
  const handleAddNewDish = (newDish: Dish) => {
    setDishes([newDish, ...dishes]);
    triggerToast(`Added "${newDish.name}" to global menu.`);
  };

  // Delete dish from menu
  const handleDeleteDish = (dishId: string) => {
    setDishes(dishes.filter((d) => d.id !== dishId));
    triggerToast('Dish removed from menu.');
  };

  // Admin cancels order
  const handleCancelOrder = (orderId: string) => {
    setOrders(
      orders.map((o) => (o.id === orderId ? { ...o, status: 'cancelled', trackingStep: 1 } : o))
    );
    triggerToast('✕ Order cancelled by Administrator.');
  };

  // Notifications toggles
  const handleMarkNotifRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllNotifsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    triggerToast('All notifications marked read.');
  };

  const handleClearAllNotifs = () => {
    setNotifications([]);
    triggerToast('Notifications cleared.');
  };

  const handleLoginSuccess = (info: { name: string; phone: string; role: 'customer' | 'chef' }) => {
    setUserProfile(info);
    triggerToast(`Logged in successfully as ${info.name}!`);
    if (info.role === 'chef') {
      setCurrentView('chef');
    } else {
      setCurrentView('customer');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col font-sans" id="root-app-layout">
      
      {/* FLOATING ACTION TOAST */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-gray-900/95 text-white backdrop-blur-md font-bold text-xs px-4 py-3 rounded-2xl shadow-xl border border-white/10 z-50 flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PERSISTENT MULTI-ROLE SWITCHER TOOLBAR */}
      <div className="bg-[#FAF7F2] border-b border-gray-200/60 px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2.5" id="admin-payout-split-status">
        <div className="flex items-center gap-2">
          <span className="font-extrabold uppercase tracking-wide text-[#2E7D32] bg-emerald-50 px-2.5 py-0.5 rounded-full text-[9px] border border-emerald-100">
            Showcase Controls
          </span>
          <p className="text-gray-600 font-semibold">Easily inspect any of the requested dashboards / views:</p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentView('home')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer text-xs ${
              currentView === 'home'
                ? 'bg-[#FF6B35] text-white shadow-md shadow-orange-200'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            🏠 Home
          </button>
          <button
            onClick={() => {
              if (!userProfile) setIsAuthOpen(true);
              else setCurrentView('customer');
            }}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer text-xs ${
              currentView === 'customer'
                ? 'bg-[#FF6B35] text-white shadow-md shadow-orange-200'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            👤 Customer Panel
          </button>
          <button
            onClick={() => {
              setCurrentView('chef');
            }}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer text-xs ${
              currentView === 'chef'
                ? 'bg-[#2E7D32] text-white shadow-md shadow-emerald-200'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            🍳 Home Chef Panel
          </button>
          <button
            onClick={() => setCurrentView('admin')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer text-xs ${
              currentView === 'admin'
                ? 'bg-gray-900 text-white shadow-md shadow-gray-200'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            🛡️ Admin Panel
          </button>
        </div>
      </div>

      {/* NAVIGATION BAR */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-100 z-40 shadow-sm" id="main-navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & Delivering indicator */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2 cursor-pointer bg-transparent border-0 focus:outline-none"
            >
              <div className="w-8 h-8 bg-[#FF6B35] rounded-lg flex items-center justify-center">
                <div className="w-3.5 h-3.5 bg-white rounded-full"></div>
              </div>
              <span className="text-2xl font-black tracking-tight text-[#2E7D32] font-display">HomeTaste</span>
            </button>

            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-gray-500 font-medium bg-[#FAF7F2] px-3.5 py-1.5 rounded-full border border-gray-100">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-pulse" />
              <span>Delivering near PIN: <strong className="text-gray-800">560038</strong></span>
            </span>
          </div>

          {/* Navigation Controls on Right */}
          <div className="flex items-center gap-4">
            {/* Language Selector Dropdown */}
            <LanguageSelector currentLang={currentLang} onLangChange={setCurrentLang} />

            {/* Notification center alert box */}
            <NotificationCenter
              notifications={notifications}
              onMarkAsRead={handleMarkNotifRead}
              onMarkAllRead={handleMarkAllNotifsRead}
              onClearAll={handleClearAllNotifs}
            />

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
              id="header-cart-btn"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {cartItems.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#FF6B35] text-[10px] text-white font-bold rounded-full flex items-center justify-center">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Profile Login/Register toggle */}
            {userProfile ? (
              <button
                onClick={() => {
                  if (userProfile.role === 'chef') setCurrentView('chef');
                  else setCurrentView('customer');
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#FF6B35] bg-orange-50/50 hover:bg-orange-50 text-xs font-bold text-[#FF6B35] transition-colors cursor-pointer shadow-sm"
              >
                <User className="w-3.5 h-3.5" />
                <span>My Hub</span>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                className="bg-[#2E7D32] hover:bg-green-800 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all cursor-pointer shadow-md shadow-emerald-100"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* CORE PAGES VIEWS SWITCH CASE */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            t={t}
            onAddToCart={handleAddToCart}
            onOpenAuth={() => setIsAuthOpen(true)}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {currentView === 'customer' && (
          <CustomerDashboard
            t={t}
            orders={orders}
            onAdvanceOrderStep={handleAdvanceOrderStep}
            favorites={dishes.filter((d) => favorites.includes(d.id))}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            userProfile={userProfile}
          />
        )}

        {currentView === 'chef' && (
          <ChefDashboard
            t={t}
            chefOrders={orders.filter((o) => o.chefId === 'chef1')}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            dishes={dishes}
            onAddNewDish={handleAddNewDish}
            onDeleteDish={handleDeleteDish}
          />
        )}

        {currentView === 'admin' && (
          <AdminDashboard
            t={t}
            chefs={chefs}
            onVerifyChef={handleVerifyChef}
            orders={orders}
            onCancelOrder={handleCancelOrder}
          />
        )}
      </main>

      {/* FOOTER */}
      <Footer t={t} />

      {/* MODALS */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckoutOrder}
        userAddress={userProfile?.role === 'customer' ? '123 Golden Heights, Indiranagar' : ''}
        userPinCode={userProfile?.role === 'customer' ? '560038' : ''}
      />

    </div>
  );
}
