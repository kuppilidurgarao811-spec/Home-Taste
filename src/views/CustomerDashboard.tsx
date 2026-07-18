import React, { useState } from 'react';
import { User, MapPin, ClipboardList, Heart, Wallet, Bell, Settings, Share2, Plus, CreditCard, ChevronRight, CheckCircle2, RefreshCw } from 'lucide-react';
import { Order, Dish } from '../types';
import OrderTracker from '../components/OrderTracker';

interface CustomerDashboardProps {
  t: Record<string, string>;
  orders: Order[];
  onAdvanceOrderStep: (id: string) => void;
  favorites: Dish[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (dish: Dish) => void;
  userProfile: { name: string; phone: string } | null;
}

export default function CustomerDashboard({
  t,
  orders,
  onAdvanceOrderStep,
  favorites,
  onToggleFavorite,
  onAddToCart,
  userProfile
}: CustomerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'favorites' | 'wallet' | 'settings'>('orders');
  
  // Local state for interactive addresses
  const [addresses, setAddresses] = useState([
    { id: '1', tag: 'Home 🏠', address: '123 Golden Heights, Indiranagar, Bengaluru', pincode: '560038' },
    { id: '2', tag: 'Office 🏢', address: 'B-Block Tech Park, Outer Ring Rd, Marathahalli', pincode: '560103' }
  ]);
  const [newAddressTag, setNewAddressTag] = useState('');
  const [newAddressStr, setNewAddressStr] = useState('');
  const [newAddressPin, setNewAddressPin] = useState('');
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  // Local state for Wallet
  const [walletBalance, setWalletBalance] = useState(1500);
  const [addWalletAmount, setAddWalletAmount] = useState('');
  const [walletHistory, setWalletHistory] = useState([
    { id: 'tx1', type: 'Credit', amount: 500, desc: 'Referral Bonus Received', date: 'Jul 15, 2026' },
    { id: 'tx2', type: 'Debit', amount: 249, desc: 'Paid for Order #HT9241', date: 'Jul 12, 2026' }
  ]);

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddressTag || !newAddressStr || !newAddressPin) return;
    setAddresses([
      ...addresses,
      {
        id: Date.now().toString(),
        tag: newAddressTag,
        address: newAddressStr,
        pincode: newAddressPin
      }
    ]);
    setNewAddressTag('');
    setNewAddressStr('');
    setNewAddressPin('');
    setIsAddingAddress(false);
  };

  const handleAddMoney = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(addWalletAmount);
    if (isNaN(amt) || amt <= 0) return;
    setWalletBalance(walletBalance + amt);
    setWalletHistory([
      {
        id: Date.now().toString(),
        type: 'Credit',
        amount: amt,
        desc: 'Added via UPI / Google Pay',
        date: 'Today'
      },
      ...walletHistory
    ]);
    setAddWalletAmount('');
  };

  const menuItems = [
    { id: 'orders', label: 'My Orders & Tracking', icon: ClipboardList },
    { id: 'profile', label: 'My Profile & Referral', icon: User },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
    { id: 'favorites', label: 'My Favorite Dishes', icon: Heart },
    { id: 'wallet', label: 'My Wallet (₹' + walletBalance + ')', icon: Wallet },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="customer-dashboard-container">
      <div className="text-left mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
          Welcome back, {userProfile?.name || 'Food Lover'}!
        </h1>
        <p className="text-xs text-gray-400 mt-1">Manage active food tracking, view historical receipts, and check credits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Nav menu */}
        <div className="lg:col-span-3 bg-white border border-gray-100 rounded-3xl p-3.5 shadow-sm space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#FF6B35] text-white shadow-md shadow-orange-500/10'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Dashboard panel */}
        <div className="lg:col-span-9 bg-white border border-gray-100 rounded-[32px] p-6 sm:p-8 shadow-sm">
          
          {/* TAB 1: ORDERS & TRACKING */}
          {activeTab === 'orders' && (
            <div className="space-y-8" id="tab-orders">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Active Tracking & Orders</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Track real-time meals or view past homestyle bills.</p>
              </div>

              {orders.length === 0 ? (
                <div className="py-12 text-center text-gray-400 space-y-3">
                  <ClipboardList className="w-12 h-12 text-gray-300 mx-auto" />
                  <p className="text-sm font-semibold">You have no active or historical orders yet.</p>
                  <p className="text-xs max-w-sm mx-auto">Once you check out items in your cart, they will appear here with an interactive live tracker.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Active Orders Trackers */}
                  {orders
                    .filter((o) => o.status !== 'delivered' && o.status !== 'cancelled')
                    .map((order) => (
                      <div key={order.id} className="space-y-3 border-b border-gray-50 pb-6">
                        <OrderTracker order={order} onAdvanceStep={onAdvanceOrderStep} />
                      </div>
                    ))}

                  {/* Orders List */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider text-left">All Orders History</h4>
                    <div className="space-y-3">
                      {orders.map((o) => (
                        <div
                          key={o.id}
                          className="p-4 bg-gray-50 rounded-2xl border border-gray-100/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-gray-900">Order #{o.id.slice(0, 8)}</span>
                              <span
                                className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                  o.status === 'delivered'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : o.status === 'cancelled'
                                    ? 'bg-red-50 text-red-700'
                                    : 'bg-orange-50 text-[#FF6B35]'
                                }`}
                              >
                                {o.status.toUpperCase()}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-400">Date: {o.date} • Chef: {o.chefName}</p>
                            <p className="text-xs text-gray-600 line-clamp-1">
                              {o.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                            </p>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-6">
                            <div className="text-left sm:text-right">
                              <span className="text-[10px] text-gray-400 block font-semibold">Total Paid</span>
                              <span className="text-xs font-black text-gray-900">₹{o.total}</span>
                            </div>

                            {o.status === 'delivered' && (
                              <button
                                onClick={() => {
                                  // Reorder simulation by adding first item back to cart
                                  const matchedDish = favorites.find((f) => f.id === o.items[0].dishId);
                                  if (matchedDish) onAddToCart(matchedDish);
                                  else alert('Dish is available on the main menu page.');
                                }}
                                className="px-3 py-1.5 bg-gray-900 hover:bg-black text-white rounded-lg text-[10px] font-bold cursor-pointer"
                              >
                                Reorder ↺
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PROFILE & REFERRAL */}
          {activeTab === 'profile' && (
            <div className="space-y-8" id="tab-profile">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">My Profile & Invite Rewards</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Manage digital consent, phone numbers, and get free meals via invites.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                {/* Profile detail */}
                <div className="space-y-4 p-5 bg-gray-50 rounded-2xl border border-gray-100/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-[#FF6B35] font-bold text-lg">
                      {userProfile?.name?.charAt(0) || 'F'}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900">{userProfile?.name || 'Food Lover'}</h4>
                      <p className="text-[10px] text-gray-400">Registered member since 2026</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-gray-100 text-xs">
                    <div>
                      <span className="text-gray-400 text-[10px] uppercase font-bold block">Mobile Contact</span>
                      <span className="font-semibold text-gray-800">+91 {userProfile?.phone || '9876543210'}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px] uppercase font-bold block">Language Preference</span>
                      <span className="font-semibold text-gray-800">English (Global) & Hindi (Regional)</span>
                    </div>
                  </div>
                </div>

                {/* Referral Program */}
                <div className="space-y-4 p-5 bg-orange-50/40 rounded-2xl border border-orange-100/30">
                  <div className="inline-flex items-center gap-1 bg-orange-100 px-2 py-0.5 rounded-full text-[9px] font-black text-[#FF6B35]">
                    ★ REFER & EARN ₹100
                  </div>
                  <h4 className="font-black text-sm text-gray-900">Share Homestyle Happiness</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Invite your friends & colleagues to HomeTaste. When they place their first order above ₹200, both of you receive ₹100 flat cash directly in your HomeTaste wallet.
                  </p>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value="HOMETASTE-FRIEND-961"
                      className="bg-white px-3 py-1.5 border border-orange-100 rounded-lg text-xs font-bold text-gray-800 flex-1 select-all"
                    />
                    <button
                      onClick={() => alert('Referral code copied to clipboard!')}
                      className="px-3 py-1.5 bg-[#FF6B35] text-white text-xs font-bold rounded-lg hover:bg-orange-600 cursor-pointer flex items-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-6" id="tab-addresses">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="text-left">
                  <h3 className="text-lg font-black text-gray-900">Saved Addresses</h3>
                  <p className="text-[11px] text-gray-400 mt-0.5">Quickly select destination during dinner checkouts.</p>
                </div>
                <button
                  onClick={() => setIsAddingAddress(!isAddingAddress)}
                  className="px-3 py-1.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAddingAddress ? 'Cancel' : 'Add New'}</span>
                </button>
              </div>

              {isAddingAddress && (
                <form onSubmit={handleAddAddress} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-left space-y-4 animate-in slide-in-from-top duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-600 block uppercase">Address Tag</label>
                      <input
                        type="text"
                        placeholder="e.g. Home 🏠, Parents 🏡"
                        value={newAddressTag}
                        onChange={(e) => setNewAddressTag(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-[#FF6B35]"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-600 block uppercase">PIN Code (India)</label>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="560038"
                        value={newAddressPin}
                        onChange={(e) => setNewAddressPin(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-[#FF6B35]"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Complete Address</label>
                    <textarea
                      rows={2}
                      placeholder="Street name, landmark, building number, flat info"
                      value={newAddressStr}
                      onChange={(e) => setNewAddressStr(e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-[#FF6B35]"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-[#FF6B35] hover:bg-orange-600 text-white text-xs font-bold rounded-lg cursor-pointer shadow-xs"
                  >
                    Save Address Location
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-5 border border-gray-100 rounded-2xl text-left bg-white shadow-xs hover:border-[#FF6B35] transition-all relative group"
                  >
                    <span className="inline-block bg-orange-50 text-[#FF6B35] font-bold text-[10px] px-2 py-0.5 rounded-md mb-2">
                      {addr.tag}
                    </span>
                    <p className="text-xs text-gray-800 leading-relaxed font-medium">{addr.address}</p>
                    <p className="text-[10px] text-gray-400 mt-2">PIN: <span className="font-bold text-gray-600">{addr.pincode}</span></p>

                    <button
                      onClick={() => setAddresses(addresses.filter((a) => a.id !== addr.id))}
                      className="absolute top-4 right-4 text-xs text-red-500 hover:underline opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-6" id="tab-favorites">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Favorite Homestyle Dishes</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Quickly access and add foods you buy regularly.</p>
              </div>

              {favorites.length === 0 ? (
                <div className="py-12 text-center text-gray-400 space-y-2">
                  <Heart className="w-12 h-12 text-gray-200 mx-auto" />
                  <p className="text-sm font-semibold">No favorite dishes saved yet.</p>
                  <p className="text-xs">Browse the homepage meals and click the heart icon to add them here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {favorites.map((dish) => (
                    <div
                      key={dish.id}
                      className="p-3 bg-gray-50 border border-gray-100 rounded-2xl flex gap-3 text-left relative group items-center"
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-900 truncate">{dish.name}</h4>
                        <p className="text-[10px] text-[#FF6B35] font-semibold">Chef {dish.chefName}</p>
                        <p className="text-xs font-black text-gray-900 mt-1">₹{dish.price}</p>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <button
                          onClick={() => onAddToCart(dish)}
                          className="bg-gray-900 text-white hover:bg-black text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          Add +
                        </button>
                        <button
                          onClick={() => onToggleFavorite(dish.id)}
                          className="text-[10px] text-red-500 font-bold hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: WALLET */}
          {activeTab === 'wallet' && (
            <div className="space-y-6" id="tab-wallet">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">My Food Wallet</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Maintain balances for seamless OTP-free instant checkouts.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-left">
                {/* Wallet visual card */}
                <div className="md:col-span-5 bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-3xl p-6 shadow-lg space-y-4">
                  <div>
                    <span className="text-[9px] uppercase font-black text-[#FF6B35] tracking-widest block">HomeTaste Credit Card</span>
                    <h4 className="text-2xl font-black text-white mt-1">₹{walletBalance}</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Active Balance</p>
                  </div>

                  <form onSubmit={handleAddMoney} className="space-y-2 pt-4 border-t border-gray-700">
                    <label className="text-[10px] font-bold text-gray-300 block uppercase">Load Wallet (INR)</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="₹500"
                        value={addWalletAmount}
                        onChange={(e) => setAddWalletAmount(e.target.value)}
                        className="bg-white/10 px-3 py-1 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#FF6B35] flex-1"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1 bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs rounded-lg transition-all cursor-pointer"
                      >
                        Add Cash
                      </button>
                    </div>
                  </form>
                </div>

                {/* History list */}
                <div className="md:col-span-7 space-y-3">
                  <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Transaction Ledger</h4>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {walletHistory.map((tx) => (
                      <div
                        key={tx.id}
                        className="p-3 bg-gray-50 rounded-xl border border-gray-100/30 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-bold text-gray-800">{tx.desc}</p>
                          <span className="text-[10px] text-gray-400">{tx.date}</span>
                        </div>
                        <span
                          className={`font-black ${
                            tx.type === 'Credit' ? 'text-emerald-600' : 'text-gray-800'
                          }`}
                        >
                          {tx.type === 'Credit' ? '+' : '-'}₹{tx.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6" id="tab-settings">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Preferences & Settings</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Toggle push notifications, regional language maps and theme overlays.</p>
              </div>

              <div className="space-y-4 text-left text-xs">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100/50 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-gray-800">Push Notifications alerts</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Get live delivery status updates via device notifications.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="accent-[#FF6B35] w-4 h-4" />
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100/50 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-gray-800">Premium Dark Mode Simulation</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Switch default system canvas to dark contrast themes.</p>
                  </div>
                  <input type="checkbox" className="accent-[#FF6B35] w-4 h-4" />
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100/50 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-gray-800">Hygienic Bio Degradable packaging</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Replace standard cardboard containers with pure cornstarch trays (₹10 extra fee).</p>
                  </div>
                  <input type="checkbox" defaultChecked className="accent-[#FF6B35] w-4 h-4" />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
