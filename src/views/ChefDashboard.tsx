import React, { useState } from 'react';
import { ChefHat, ClipboardList, BookOpen, Wallet, Star, BarChart3, Plus, Trash2, CheckCircle2, XCircle, AlertCircle, TrendingUp, Sparkles, UserCheck } from 'lucide-react';
import { Dish, Order, Chef } from '../types';
import { mockDishes, mockReviews } from '../data/mockData';

interface ChefDashboardProps {
  t: Record<string, string>;
  chefOrders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  dishes: Dish[];
  onAddNewDish: (newDish: Dish) => void;
  onDeleteDish: (dishId: string) => void;
}

export default function ChefDashboard({
  t,
  chefOrders,
  onUpdateOrderStatus,
  dishes,
  onAddNewDish,
  onDeleteDish
}: ChefDashboardProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'menu' | 'earnings' | 'reviews' | 'analytics'>('orders');
  const [isKitchenOpen, setIsKitchenOpen] = useState(true);

  // Form state for adding dish
  const [showAddForm, setShowAddForm] = useState(false);
  const [dishName, setDishName] = useState('');
  const [dishDesc, setDishDesc] = useState('');
  const [dishPrice, setDishPrice] = useState('');
  const [dishCategory, setDishCategory] = useState('North Indian');
  const [dishPrepTime, setDishPrepTime] = useState('30 mins');
  const [isVeg, setIsVeg] = useState(true);
  const [dishImage, setDishImage] = useState('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400');

  // Hardcoded chef details
  const currentChef: Chef = {
    id: 'chef1',
    name: 'Priya Sharma',
    rating: 4.9,
    reviewsCount: 142,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    specialty: 'North Indian & Punjabi Delicacies',
    bio: 'Passionate about bringing Grandma\'s traditional recipes straight to your dining table. Everything is cooked with hand-ground spices and organic ingredients.',
    completedOrders: 1240,
    isVerified: true,
    location: 'Indiranagar, Bengaluru',
    joinedDate: 'Jan 2024',
    pinCode: '560038',
    availability: isKitchenOpen,
    earnings: 48500
  };

  const handleCreateDish = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(dishPrice);
    if (!dishName || isNaN(priceNum) || priceNum <= 0) return;

    const newDish: Dish = {
      id: Date.now().toString(),
      name: dishName,
      description: dishDesc,
      price: priceNum,
      image: dishImage,
      rating: 5.0,
      reviewsCount: 0,
      chefId: currentChef.id,
      chefName: currentChef.name,
      chefAvatar: currentChef.avatar,
      category: dishCategory,
      isVeg,
      isGlutenFree: true,
      prepTime: dishPrepTime
    };

    onAddNewDish(newDish);

    // Reset Form
    setDishName('');
    setDishDesc('');
    setDishPrice('');
    setDishCategory('North Indian');
    setDishPrepTime('30 mins');
    setIsVeg(true);
    setShowAddForm(false);
  };

  const myDishes = dishes.filter((d) => d.chefId === currentChef.id);
  const totalChefOrders = chefOrders.length;
  const pendingOrders = chefOrders.filter((o) => o.status === 'pending' || o.status === 'preparing' || o.status === 'out-for-delivery');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="chef-dashboard-container">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-gradient-to-r from-orange-500 to-amber-500 p-6 sm:p-8 rounded-[32px] text-white shadow-lg">
        <div className="flex items-center gap-4 text-left">
          <img
            src={currentChef.avatar}
            alt={currentChef.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-4 border-white/20"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black">{currentChef.name}</h1>
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-[9px] font-black tracking-wider flex items-center gap-1">
                <UserCheck className="w-3 h-3 text-white fill-current" />
                <span>LICENSED CHEF</span>
              </span>
            </div>
            <p className="text-xs text-orange-50 font-bold mt-1">{currentChef.specialty} • {currentChef.location}</p>
            <div className="flex gap-4 mt-2 text-xs font-semibold">
              <span>★ {currentChef.rating} ({currentChef.reviewsCount} reviews)</span>
              <span>📦 {currentChef.completedOrders}+ Orders Finished</span>
            </div>
          </div>
        </div>

        {/* Availability Switch */}
        <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 flex items-center justify-between md:justify-end gap-6 text-left">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider block text-orange-100">Kitchen Status</span>
            <span className="text-sm font-black">{isKitchenOpen ? 'Accepting Orders' : 'Kitchen Closed'}</span>
          </div>
          <button
            onClick={() => setIsKitchenOpen(!isKitchenOpen)}
            className={`w-14 h-8 rounded-full p-1 transition-all cursor-pointer ${
              isKitchenOpen ? 'bg-emerald-500' : 'bg-gray-400'
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full transition-all shadow-md transform ${
                isKitchenOpen ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Nav Tabs */}
        <div className="lg:col-span-3 bg-white border border-gray-100 rounded-3xl p-3.5 shadow-sm space-y-1">
          {[
            { id: 'orders', label: `Cooking Orders (${pendingOrders.length})`, icon: ClipboardList },
            { id: 'menu', label: 'My Menu Items', icon: BookOpen },
            { id: 'earnings', label: 'Earnings Ledger', icon: Wallet },
            { id: 'reviews', label: 'Client Feedback', icon: Star },
            { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                  <span>{tab.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Tab Content */}
        <div className="lg:col-span-9 bg-white border border-gray-100 rounded-[32px] p-6 sm:p-8 shadow-sm">
          
          {/* TAB 1: COOKING ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6" id="chef-orders-tab">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Live Kitchen Orders</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Approve, prep, or hand over orders to delivery partners.</p>
              </div>

              {chefOrders.length === 0 ? (
                <div className="py-12 text-center text-gray-400 space-y-2">
                  <AlertCircle className="w-12 h-12 text-gray-300 mx-auto" />
                  <p className="text-sm font-semibold">No orders are active right now.</p>
                  <p className="text-xs">Once a customer places an order from you, it will flash alert here instantly.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {chefOrders.map((o) => (
                    <div
                      key={o.id}
                      className="p-5 bg-gray-50 border border-gray-100 rounded-2xl text-left flex flex-col md:flex-row justify-between gap-6"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2.5">
                          <span className="font-extrabold text-xs text-gray-900">Order #{o.id.slice(0, 8)}</span>
                          <span
                            className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                              o.status === 'pending'
                                ? 'bg-amber-100 text-amber-800'
                                : o.status === 'preparing'
                                ? 'bg-orange-100 text-[#FF6B35]'
                                : o.status === 'out-for-delivery'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {o.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400">Customer: {o.customerName} • Contact: {o.customerPhone}</p>
                        
                        {/* Items list */}
                        <div className="bg-white p-3 rounded-xl border border-gray-100 space-y-1.5 mt-2">
                          {o.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between text-xs text-gray-700">
                              <span>
                                <strong className="text-gray-900">{it.quantity}x</strong> {it.name}
                              </span>
                              <span className="font-bold">₹{it.price * it.quantity}</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] text-gray-500">📍 Deliver PIN: <span className="font-bold text-gray-800">{o.pinCode}</span> • Address: {o.address}</p>
                      </div>

                      {/* Action controllers for Chef */}
                      <div className="flex flex-col justify-between items-start md:items-end gap-4 min-w-[150px]">
                        <div className="text-left md:text-right">
                          <span className="text-[10px] text-gray-400 block font-semibold">Total Revenue</span>
                          <span className="text-sm font-black text-[#FF6B35]">₹{o.total}</span>
                        </div>

                        {o.status !== 'delivered' && (
                          <div className="space-y-1.5 w-full">
                            {o.status === 'pending' && (
                              <button
                                onClick={() => onUpdateOrderStatus(o.id, 'preparing')}
                                className="w-full py-2 bg-[#FF6B35] text-white hover:bg-orange-600 font-bold text-[11px] rounded-lg cursor-pointer"
                              >
                                Accept & Start Preparing 🍲
                              </button>
                            )}
                            {o.status === 'preparing' && (
                              <button
                                onClick={() => onUpdateOrderStatus(o.id, 'out-for-delivery')}
                                className="w-full py-2 bg-blue-600 text-white hover:bg-blue-700 font-bold text-[11px] rounded-lg cursor-pointer"
                              >
                                Dispatch to Flash Delivery 🚀
                              </button>
                            )}
                            {o.status === 'out-for-delivery' && (
                              <button
                                onClick={() => onUpdateOrderStatus(o.id, 'delivered')}
                                className="w-full py-2 bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-[11px] rounded-lg cursor-pointer"
                              >
                                Mark as Delivered ✔
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MENU MANAGEMENT */}
          {activeTab === 'menu' && (
            <div className="space-y-6" id="chef-menu-tab">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="text-left">
                  <h3 className="text-lg font-black text-gray-900">Manage Kitchen Dishes</h3>
                  <p className="text-[11px] text-gray-400 mt-0.5">Add new recipes, modify prices, or delete menu items.</p>
                </div>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="px-3 py-1.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showAddForm ? 'Cancel' : 'Add New Dish'}</span>
                </button>
              </div>

              {showAddForm && (
                <form onSubmit={handleCreateDish} className="p-5 bg-gray-50 border border-gray-200 rounded-2xl text-left space-y-4 animate-in slide-in-from-top duration-200">
                  <h4 className="font-bold text-sm text-gray-800">Add New Recipe</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-600 block uppercase">Dish Title</label>
                      <input
                        type="text"
                        placeholder="e.g., Dum Aloo Lajawab & Roti"
                        value={dishName}
                        onChange={(e) => setDishName(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-[#FF6B35]"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-600 block uppercase">Price (INR)</label>
                      <input
                        type="number"
                        placeholder="₹199"
                        value={dishPrice}
                        onChange={(e) => setDishPrice(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-[#FF6B35]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-600 block uppercase">Category</label>
                      <select
                        value={dishCategory}
                        onChange={(e) => setDishCategory(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                      >
                        <option>North Indian</option>
                        <option>South Indian</option>
                        <option>Healthy</option>
                        <option>Desserts</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-600 block uppercase">Prep Time</label>
                      <input
                        type="text"
                        placeholder="30 mins"
                        value={dishPrepTime}
                        onChange={(e) => setDishPrepTime(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-600 block uppercase">Dish Type</label>
                      <div className="flex gap-4 pt-1">
                        <label className="flex items-center gap-1 text-xs text-gray-700 cursor-pointer">
                          <input
                            type="radio"
                            checked={isVeg}
                            onChange={() => setIsVeg(true)}
                            className="accent-emerald-600"
                          />
                          <span>Veg 🟢</span>
                        </label>
                        <label className="flex items-center gap-1 text-xs text-gray-700 cursor-pointer">
                          <input
                            type="radio"
                            checked={!isVeg}
                            onChange={() => setIsVeg(false)}
                            className="accent-red-600"
                          />
                          <span>Non-Veg 🔴</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Image URL (Food Photo)</label>
                    <input
                      type="text"
                      value={dishImage}
                      onChange={(e) => setDishImage(e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Description & Ingredients</label>
                    <textarea
                      rows={2}
                      placeholder="e.g., Prepared using fresh cottage paneer, slow cashew dahi gravy, with home made garam masala."
                      value={dishDesc}
                      onChange={(e) => setDishDesc(e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-[#FF6B35]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer shadow-xs"
                  >
                    Publish Recipe to Public Marketplace
                  </button>
                </form>
              )}

              {/* Menu list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {myDishes.map((d) => (
                  <div
                    key={d.id}
                    className="p-4 border border-gray-100 rounded-2xl flex gap-3 text-left relative group bg-white hover:shadow-md transition-all items-center"
                  >
                    <img
                      src={d.image}
                      alt={d.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-3 h-3 border flex items-center justify-center ${d.isVeg ? 'border-emerald-600' : 'border-red-600'}`}>
                          <div className={`w-1 h-1 rounded-full ${d.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                        </div>
                        <h4 className="text-xs font-bold text-gray-900 truncate">{d.name}</h4>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-0.5">{d.category} • Prep: {d.prepTime}</p>
                      <p className="text-xs font-black text-gray-900 mt-1">₹{d.price}</p>
                    </div>

                    <button
                      onClick={() => onDeleteDish(d.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete dish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EARNINGS LEDGER */}
          {activeTab === 'earnings' && (
            <div className="space-y-6" id="chef-earnings-tab">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Earnings & Payouts</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Check processed weekly payouts, commissions, and UPI linking details.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-100/30">
                  <span className="text-[9px] font-bold text-orange-600 block uppercase">This Week Revenue</span>
                  <span className="text-xl font-black text-gray-900">₹14,250</span>
                  <span className="block text-[8px] text-gray-400 mt-1">58 orders completed</span>
                </div>
                <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/30">
                  <span className="text-[9px] font-bold text-emerald-600 block uppercase">Lifetime Earnings</span>
                  <span className="text-xl font-black text-gray-900">₹48,500</span>
                  <span className="block text-[8px] text-gray-400 mt-1">Verified direct settlements</span>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-[9px] font-bold text-gray-500 block uppercase">HomeTaste Commission</span>
                  <span className="text-xl font-black text-gray-900">10%</span>
                  <span className="block text-[8px] text-gray-400 mt-1">Standard partner plan</span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100/40 flex flex-col sm:flex-row items-center justify-between text-xs text-left gap-4">
                <div>
                  <h4 className="font-bold text-gray-800">Connected UPI Settlement Address</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Your lifetime earnings transfer automatically every Monday morning.</p>
                </div>
                <span className="font-black text-emerald-700 bg-white border border-gray-200 px-3 py-1 rounded-xl">
                  priya@okaxis
                </span>
              </div>
            </div>
          )}

          {/* TAB 4: CLIENT FEEDBACK */}
          {activeTab === 'reviews' && (
            <div className="space-y-6" id="chef-reviews-tab">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Client Reviews</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">View constructive critiques left by community food lovers.</p>
              </div>

              <div className="space-y-3">
                {mockReviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100/40 text-left flex gap-3">
                    <img
                      src={rev.customerPhoto}
                      alt={rev.customerName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-bold text-xs text-gray-900">{rev.customerName}</h4>
                        <span className="text-[10px] text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex gap-0.5 my-1">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-amber-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-gray-600 italic">"{rev.text}"</p>
                      <p className="text-[9px] text-[#FF6B35] font-bold mt-1.5">For dish: {rev.dishName}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6" id="chef-analytics-tab">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Performance Analytics</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Analyze daily order cycles, hot items, and peak delivery hours.</p>
              </div>

              <div className="space-y-4 text-left text-xs">
                {/* Simulated Chart Bars */}
                <div className="p-4 border border-gray-100 rounded-2xl space-y-3">
                  <h4 className="font-bold text-gray-800">Most Popular Dishes Sold</h4>
                  
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>Royal Shahi Paneer Meal</span>
                        <span className="font-bold">240 Sold (42%)</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" style={{ width: '42%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>Smoked Homestyle Chicken Biryani</span>
                        <span className="font-bold">198 Sold (36%)</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" style={{ width: '36%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>Traditional Mylapore Idli & Sambar</span>
                        <span className="font-bold">120 Sold (22%)</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" style={{ width: '22%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-orange-50/20 border border-orange-100/20 rounded-2xl flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                  <p className="text-[11px] text-orange-800 leading-normal">
                    💡 <strong>Smart Chef Tip:</strong> North Indian meal orders surge by 45% between 7 PM and 9:30 PM on Sundays. Turn on your "Accepting Orders" toggle early to secure prime dashboard visibility.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
