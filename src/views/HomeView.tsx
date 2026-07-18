import React, { useState } from 'react';
import { Search, Star, MapPin, ChefHat, Award, ShieldCheck, Heart, ThumbsUp, Smartphone, ArrowRight, ShieldAlert, Sparkles, Filter, Leaf, Info } from 'lucide-react';
import { Dish, Chef, Review } from '../types';
import { mockChefs, mockDishes, mockReviews } from '../data/mockData';

interface HomeViewProps {
  t: Record<string, string>;
  onAddToCart: (dish: Dish) => void;
  onOpenAuth: () => void;
  favorites: string[];
  onToggleFavorite: (dishId: string) => void;
}

export default function HomeView({
  t,
  onAddToCart,
  onOpenAuth,
  favorites,
  onToggleFavorite
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedChef, setSelectedChef] = useState<Chef | null>(null);
  const [pincode, setPincode] = useState('560038');

  // Categories
  const categories = ['All', 'North Indian', 'South Indian', 'Healthy', 'Desserts'];

  // Filter dishes by search and category
  const filteredDishes = mockDishes.filter((dish) => {
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.chefName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || dish.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-16 pb-16" id="home-view-container">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl p-8 sm:p-12 lg:p-16 border border-white/40 geometric-circle-bg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50/80 border border-orange-100 rounded-full text-brand-orange font-bold text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% On-Demand Homestyle Kitchens</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none font-display">
                {t.heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-gray-500 max-w-xl leading-relaxed">
                {t.heroSub}
              </p>

              {/* Interactive Search & Delivery Area */}
              <div className="bg-[#FAF7F2] p-2.5 rounded-3xl shadow-sm border border-gray-100 max-w-2xl flex flex-col sm:flex-row items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 w-full sm:w-1/3 border-b sm:border-b-0 sm:border-r border-gray-200">
                  <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0" />
                  <div className="text-left w-full">
                    <label className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">{t.pinCodeDelivery}</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      className="text-xs font-bold text-gray-800 focus:outline-none w-full bg-transparent"
                      placeholder="Enter Pin"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 w-full sm:flex-1">
                  <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="text-xs text-gray-700 focus:outline-none w-full bg-transparent"
                  />
                </div>

                <button className="w-full sm:w-auto bg-[#FF6B35] hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-2xl transition-all cursor-pointer shadow-md shadow-orange-500/10 whitespace-nowrap text-sm hover:scale-[1.02]">
                  {t.searchBtn}
                </button>
              </div>

              {/* CTA Buttons & Social Proof */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#dishes-section"
                  className="bg-[#2E7D32] hover:bg-green-800 text-white font-bold px-7 py-3.5 rounded-2xl text-xs transition-all cursor-pointer shadow-lg shadow-emerald-100 hover:scale-[1.02]"
                >
                  {t.orderNow}
                </a>
                <button
                  onClick={onOpenAuth}
                  className="border-2 border-gray-100 bg-white hover:bg-gray-50 text-gray-700 font-bold px-7 py-3.5 rounded-2xl text-xs transition-all cursor-pointer hover:scale-[1.02] hover:shadow-sm"
                >
                  {t.becomeChef}
                </button>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-100 max-w-md">
                <div className="flex -space-x-2">
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100" alt="user" />
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100" alt="user" />
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100" alt="user" />
                </div>
                <p className="text-[11px] text-gray-500 font-medium">
                  ⭐ <strong className="text-gray-800">4.9/5</strong> rated by over <strong className="text-gray-800">12,500+</strong> happy food lovers in South India.
                </p>
              </div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                <div className="w-64 h-64 rounded-full bg-orange-100/60 absolute -right-8 -bottom-8 -z-10" />
                <img
                  src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600&h=600"
                  alt="Delicious homemade curry"
                  className="relative z-0 w-72 h-72 sm:w-96 sm:h-96 object-cover rounded-full border-[12px] border-white shadow-2xl"
                  referrerPolicy="no-referrer"
                />

                {/* Floating review card */}
                <div className="absolute -bottom-4 -left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-gray-100 shadow-xl flex items-center gap-3 max-w-[240px] animate-bounce">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=80&h=80"
                    alt="Chef"
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-gray-800">Chef Priya Sharma</p>
                    <p className="text-[9px] text-gray-400">"Purity first. Handcrafted masala."</p>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-2.5 h-2.5 text-amber-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUISINE FILTER TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2 font-display">
              <Leaf className="w-6 h-6 text-brand-green" />
              <span>Explore Authentic Home Flavours</span>
            </h2>
            <p className="text-xs text-gray-400 mt-1">Filtered by safety protocols, local spice density and chef rating</p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-white rounded-full border border-gray-100 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-1.5 px-4 text-xs font-bold rounded-full transition-geometric cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-orange text-white shadow-md shadow-orange-100'
                    : 'text-gray-500 hover:text-brand-orange bg-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* POPULAR DISHES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="dishes-section">
          {filteredDishes.length === 0 ? (
            <div className="col-span-full py-16 text-center text-gray-400 space-y-2">
              <p className="text-sm font-semibold">No dishes found matching your selection.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-xs font-bold text-brand-orange hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredDishes.map((dish) => {
              const isFav = favorites.includes(dish.id);
              return (
                <div
                  key={dish.id}
                  className="bg-white rounded-[2rem] overflow-hidden border border-gray-100/70 shadow-sm hover:shadow-xl transition-geometric group flex flex-col justify-between p-4"
                  id={`dish-card-${dish.id}`}
                >
                  <div className="relative rounded-2xl overflow-hidden h-48 bg-[#FAF7F2]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Veg / Non-Veg Standard Icon (India) */}
                    <div className="absolute top-3 left-3 bg-white p-1 rounded-lg shadow-md flex items-center justify-center">
                      <div
                        className={`w-4 h-4 border-2 flex items-center justify-center ${
                          dish.isVeg ? 'border-brand-green' : 'border-red-600'
                        }`}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            dish.isVeg ? 'bg-brand-green' : 'bg-red-600'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Favorite Button */}
                    <button
                      onClick={() => onToggleFavorite(dish.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-md hover:bg-white text-gray-400 hover:text-brand-orange transition-colors cursor-pointer shadow-md"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'text-red-500 fill-current' : ''}`} />
                    </button>

                    <span className="absolute bottom-3 right-3 bg-gray-950/70 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                      🕒 {dish.prepTime}
                    </span>
                  </div>

                  <div className="pt-4 px-2 pb-2 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-brand-green bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100/50">
                          {dish.category}
                        </span>
                        <div className="flex items-center gap-0.5 text-xs font-bold text-gray-800">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                          <span>{dish.rating}</span>
                          <span className="text-[10px] text-gray-400 font-medium">({dish.reviewsCount})</span>
                        </div>
                      </div>

                      <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-brand-orange transition-colors line-clamp-1">
                        {dish.name}
                      </h3>
                      <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">
                        {dish.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                      <div className="text-left">
                        <span className="text-[10px] text-gray-400 block font-semibold uppercase tracking-wider">Price</span>
                        <span className="text-base font-black text-gray-900">₹{dish.price}</span>
                      </div>

                      <button
                        onClick={() => onAddToCart(dish)}
                        className="bg-[#2E7D32] hover:bg-green-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-geometric cursor-pointer shadow-md shadow-emerald-100 hover:scale-[1.02]"
                      >
                        {t.addToCart}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* FEATURED HOME CHEFS */}
      <section className="bg-white/40 py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight flex items-center justify-center gap-2 font-display">
              <ChefHat className="w-7 h-7 text-brand-orange" />
              <span>{t.featuredChefs}</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1.5 font-medium">
              Verified local masters certified with food licenses, cooking from hygienic certified home spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockChefs.map((chef) => (
              <div
                key={chef.id}
                className="bg-white border border-gray-100/70 rounded-[2rem] p-6 text-center shadow-sm hover:shadow-xl transition-geometric flex flex-col justify-between relative"
                id={`chef-card-${chef.id}`}
              >
                {chef.isVerified && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-emerald-50 text-brand-green font-bold text-[9px] px-2.5 py-1 rounded-full border border-emerald-100 shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
                    <span>VERIFIED</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="relative inline-block mx-auto">
                    <img
                      src={chef.avatar}
                      alt={chef.name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-orange-100 shadow-sm"
                    />
                    <span className="absolute -bottom-1 -right-1 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
                      ★ {chef.rating}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-extrabold text-gray-900 text-sm">{chef.name}</h3>
                    <p className="text-[10px] font-bold text-[#FF6B35] tracking-wide">{chef.specialty}</p>
                    <p className="text-[11px] text-gray-400 px-2 line-clamp-2 leading-relaxed">{chef.bio}</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between text-left text-[10px] text-gray-400 font-bold">
                  <div>
                    <span className="font-extrabold text-gray-800 text-xs block">{chef.completedOrders}+</span>
                    <span className="block text-[8px] uppercase tracking-wider">Orders</span>
                  </div>
                  <div>
                    <span className="font-extrabold text-gray-800 text-xs block">{chef.location.split(',')[0]}</span>
                    <span className="block text-[8px] uppercase tracking-wider">Zone</span>
                  </div>
                  <button
                    onClick={() => setSelectedChef(chef)}
                    className="bg-[#FAF7F2] hover:bg-[#FF6B35] hover:text-white text-gray-700 font-bold px-3.5 py-2 rounded-xl transition-geometric cursor-pointer text-[10px]"
                  >
                    {t.viewProfile}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display">
            {t.howItWorks}
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-semibold uppercase tracking-wider">Four simple steps to absolute home flavor perfection</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {[
            { step: '01', title: t.how1, desc: t.how1Desc, bg: 'bg-[#FF6B35]' },
            { step: '02', title: t.how2, desc: t.how2Desc, bg: 'bg-[#2E7D32]' },
            { step: '03', title: t.how3, desc: t.how3Desc, bg: 'bg-[#FF6B35]' },
            { step: '04', title: t.how4, desc: t.how4Desc, bg: 'bg-[#2E7D32]' },
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-[2rem] border border-gray-100 text-center relative shadow-sm hover:shadow-md transition-geometric">
              <span className={`absolute -top-3.5 left-1/2 -translate-x-1/2 text-white font-black text-[10px] px-3 py-1 rounded-full ${item.bg}`}>
                {item.step}
              </span>
              <h4 className="font-black text-gray-900 text-sm mt-2">{item.title}</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed mt-2 font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#2E7D32] text-white py-16 rounded-[2.5rem] max-w-7xl mx-auto px-8 sm:px-12 relative overflow-hidden shadow-xl geometric-circle-bg-green">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-4 text-left space-y-4">
            <span className="text-[10px] font-black tracking-widest text-[#FF6B35] bg-orange-100/15 px-3 py-1 rounded-full uppercase border border-orange-500/10">
              Core Mandate
            </span>
            <h2 className="text-3xl font-black tracking-tight leading-tight font-display">{t.whyChooseUs}</h2>
            <p className="text-xs text-emerald-100 leading-relaxed font-light">
              We started HomeTaste with a simple vision: to allow busy professionals to eat healthy, real food prepared daily by skilled home-cooked masters.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: t.why1, desc: t.why1Desc },
              { title: t.why2, desc: t.why2Desc },
              { title: t.why3, desc: t.why3Desc },
              { title: t.why4, desc: t.why4Desc },
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-[1.5rem] p-6 text-left space-y-2 hover:bg-white/10 transition-geometric">
                <h4 className="font-extrabold text-sm text-[#FF6B35] tracking-wide">{feature.title}</h4>
                <p className="text-[11px] text-emerald-50 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display">
            {t.customerReviews}
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-semibold uppercase tracking-wider">Hear directly from families, working couples, and students</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockReviews.map((rev) => (
            <div key={rev.id} className="bg-white border border-gray-100 rounded-[2rem] p-6 text-left shadow-sm hover:shadow-lg transition-geometric flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-gray-600 leading-relaxed italic">"{rev.text}"</p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-50 mt-4">
                <img
                  src={rev.customerPhoto}
                  alt={rev.customerName}
                  className="w-10 h-10 rounded-full object-cover border border-gray-100"
                />
                <div>
                  <h4 className="text-xs font-bold text-gray-800">{rev.customerName}</h4>
                  <span className="text-[9px] text-gray-400 block mt-0.5">Ordered: {rev.dishName.slice(0, 24)}...</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MOBILE APP PROMO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-orange-50/50 rounded-[40px] py-12 border border-orange-100/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-left space-y-4 lg:pl-8">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{t.downloadApp}</h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {t.downloadDesc}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer">
                <Smartphone className="w-4 h-4" />
                <span>Google Play</span>
              </button>
              <button className="bg-gray-800 hover:bg-black text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer">
                <Smartphone className="w-4 h-4" />
                <span>App Store</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=400&h=300"
              alt="App interface mockup"
              className="rounded-3xl shadow-xl max-h-56 object-cover"
            />
          </div>
        </div>
      </section>

      {/* CHEF DETAILED PROFILE MODAL */}
      {selectedChef && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm" id="chef-detail-modal-overlay">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
            {/* Header / Avatar info */}
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={selectedChef.avatar}
                  alt={selectedChef.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20"
                />
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-lg font-black">{selectedChef.name}</h3>
                    {selectedChef.isVerified && <ShieldCheck className="w-4 h-4 text-white fill-current" />}
                  </div>
                  <p className="text-xs text-orange-50 font-semibold">{selectedChef.specialty}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedChef(null)}
                className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <XButton />
              </button>
            </div>

            {/* Modal Body Scroll */}
            <div className="p-6 overflow-y-auto space-y-6 text-left">
              {/* Bio & Stats */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Chef's Culinary Story</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{selectedChef.bio}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 p-3.5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                <div>
                  <span className="text-base font-black text-gray-800">★ {selectedChef.rating}</span>
                  <p className="text-[9px] font-bold text-gray-400 uppercase">Rating</p>
                </div>
                <div>
                  <span className="text-base font-black text-gray-800">{selectedChef.completedOrders}+</span>
                  <p className="text-[9px] font-bold text-gray-400 uppercase">Orders Finished</p>
                </div>
                <div>
                  <span className="text-base font-black text-gray-800">{selectedChef.location.split(',')[0]}</span>
                  <p className="text-[9px] font-bold text-gray-400 uppercase">Location</p>
                </div>
              </div>

              {/* Chef Menu list */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Chef's Registered Dishes</h4>
                <div className="space-y-3">
                  {mockDishes
                    .filter((d) => d.chefId === selectedChef.id)
                    .map((d) => (
                      <div
                        key={d.id}
                        className="flex gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100 items-center hover:bg-white hover:shadow-md transition-all"
                      >
                        <img
                          src={d.image}
                          alt={d.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <div
                              className={`w-3.5 h-3.5 border flex items-center justify-center ${
                                d.isVeg ? 'border-emerald-600' : 'border-red-600'
                              }`}
                            >
                              <div
                                className={`w-1 h-1 rounded-full ${
                                  d.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                                }`}
                              />
                            </div>
                            <h5 className="text-xs font-bold text-gray-900 truncate">{d.name}</h5>
                          </div>
                          <p className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">{d.description}</p>
                          <span className="text-xs font-black text-gray-800 block mt-1">₹{d.price}</span>
                        </div>
                        <button
                          onClick={() => {
                            onAddToCart(d);
                            setSelectedChef(null);
                          }}
                          className="bg-[#FF6B35] hover:bg-orange-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-sm"
                        >
                          Add +
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Simple close icon
function XButton() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
