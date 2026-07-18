import React, { useState } from 'react';
import { ShieldCheck, Users, ChefHat, ShoppingBag, Percent, MessageSquare, Landmark, Check, AlertTriangle, ShieldX, Coins, ArrowRight, Settings } from 'lucide-react';
import { Chef, Order } from '../types';

interface AdminDashboardProps {
  t: Record<string, string>;
  chefs: Chef[];
  onVerifyChef: (id: string) => void;
  orders: Order[];
  onCancelOrder: (id: string) => void;
}

export default function AdminDashboard({
  t,
  chefs,
  onVerifyChef,
  orders,
  onCancelOrder
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'chefs' | 'orders' | 'payouts' | 'commissions' | 'support'>('overview');
  const [commissionRate, setCommissionRate] = useState(10); // 10% platform commission
  const [supportTickets, setSupportTickets] = useState([
    { id: 't1', user: 'Amit Kumar', query: 'My butter naan was a bit cold on delivery. Requesting refund.', status: 'Pending', date: 'Today' },
    { id: 't2', user: 'Sneha Rao', query: 'Are the Ghee Idlis made with home-pressed cow ghee or commercial?', status: 'Resolved', reply: 'Chef Ranganathan confirmed it is prepared using pure certified Organic cow ghee.', date: 'Yesterday' }
  ]);
  const [newReply, setNewReply] = useState<Record<string, string>>({});

  // Mock User accounts list
  const [users, setUsers] = useState([
    { id: 'u1', name: 'Aarav Mehta', phone: '98234 56123', status: 'Active', orders: 12 },
    { id: 'u2', name: 'Shruti Hegde', phone: '91234 88765', status: 'Active', orders: 8 },
    { id: 'u3', name: 'Karan Johar', phone: '90012 34567', status: 'Blocked', orders: 2 }
  ]);

  const handleToggleUserStatus = (id: string) => {
    setUsers(
      users.map((u) => {
        if (u.id === id) {
          return { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' };
        }
        return u;
      })
    );
  };

  const handleSolveTicket = (ticketId: string) => {
    const replyText = newReply[ticketId] || 'Our support team reviewed and processed this.';
    setSupportTickets(
      supportTickets.map((t) => {
        if (t.id === ticketId) {
          return { ...t, status: 'Resolved', reply: replyText };
        }
        return t;
      })
    );
  };

  // Calculations
  const totalUsers = users.length;
  const totalChefs = chefs.length;
  const totalSystemOrders = orders.length;
  const totalSystemRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const platformEarnings = Math.round((totalSystemRevenue * commissionRate) / 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="admin-dashboard-container">
      <div className="text-left mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-[#FF6B35]" />
          <span>HomeTaste Control Center (Admin)</span>
        </h1>
        <p className="text-xs text-gray-400 mt-1">Audit active kitchen parameters, approve newly registered home chefs, and manage customer queries.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Nav menu */}
        <div className="lg:col-span-3 bg-white border border-gray-100 rounded-3xl p-3.5 shadow-sm space-y-1">
          {[
            { id: 'overview', label: 'System Overview', icon: Landmark },
            { id: 'chefs', label: `Chef Verification (${chefs.filter((c) => !c.isVerified).length})`, icon: ChefHat },
            { id: 'orders', label: `All System Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'users', label: 'User Management', icon: Users },
            { id: 'commissions', label: 'Commission Settings', icon: Percent },
            { id: 'support', label: `Customer Support (${supportTickets.filter((t) => t.status === 'Pending').length})`, icon: MessageSquare }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#FF6B35] text-white shadow-md shadow-orange-500/10'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Admin Content */}
        <div className="lg:col-span-9 bg-white border border-gray-100 rounded-[32px] p-6 sm:p-8 shadow-sm">
          
          {/* TAB 1: SYSTEM OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8" id="admin-overview">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">System Metrics Ledger</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Aggregate performance indices for HomeTaste across South India.</p>
              </div>

              {/* KPI metrics cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <Users className="w-5 h-5 text-gray-500 mb-2" />
                  <span className="text-[10px] font-bold text-gray-400 block uppercase">Active Users</span>
                  <span className="text-xl font-black text-gray-800">{totalUsers} Members</span>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <ChefHat className="w-5 h-5 text-[#FF6B35] mb-2" />
                  <span className="text-[10px] font-bold text-gray-400 block uppercase">Home Chefs</span>
                  <span className="text-xl font-black text-gray-800">{totalChefs} Kitchens</span>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <ShoppingBag className="w-5 h-5 text-blue-500 mb-2" />
                  <span className="text-[10px] font-bold text-gray-400 block uppercase">System Orders</span>
                  <span className="text-xl font-black text-gray-800">{totalSystemOrders} Bills</span>
                </div>

                <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-100/30">
                  <Coins className="w-5 h-5 text-[#FF6B35] mb-2" />
                  <span className="text-[10px] font-bold text-orange-600 block uppercase">Platform Income ({commissionRate}%)</span>
                  <span className="text-xl font-black text-gray-900">₹{platformEarnings}</span>
                </div>
              </div>

              {/* General Financial Splitting description */}
              <div className="p-5 border border-gray-100 rounded-2xl space-y-3 text-left text-xs">
                <h4 className="font-bold text-gray-800">GST and Delivery Payout Allocation (SIMULATION)</h4>
                <div className="space-y-2">
                  <div className="flex justify-between border-b border-gray-50 pb-1">
                    <span className="text-gray-500">Gross Sales Transaction Volume</span>
                    <span className="font-bold">₹{totalSystemRevenue}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-1">
                    <span className="text-gray-500">Chef Net Earnings Allocation</span>
                    <span className="font-bold">₹{Math.round(totalSystemRevenue * (1 - commissionRate/100))}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-1">
                    <span className="text-gray-500">Cumulative GST Pool (5% Food Levy)</span>
                    <span className="font-bold">₹{Math.round(totalSystemRevenue * 0.05)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CHEF VERIFICATION */}
          {activeTab === 'chefs' && (
            <div className="space-y-6" id="admin-chefs">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Chef Verification Register</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Audit kitchen safety reports, address checks, and FSSAI digital certificates.</p>
              </div>

              <div className="space-y-4">
                {chefs.map((chef) => (
                  <div
                    key={chef.id}
                    className="p-5 bg-gray-50 rounded-2xl border border-gray-100/50 flex flex-col sm:flex-row items-center justify-between text-left gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={chef.avatar}
                        alt={chef.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-gray-900">{chef.name}</h4>
                          <span
                            className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                              chef.isVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {chef.isVerified ? 'VERIFIED' : 'PENDING AUDIT'}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400">Specialty: {chef.specialty} • Pincode: {chef.pinCode}</p>
                        <p className="text-[11px] text-gray-500 mt-1 italic max-w-lg leading-relaxed">"{chef.bio}"</p>
                      </div>
                    </div>

                    {!chef.isVerified && (
                      <button
                        onClick={() => onVerifyChef(chef.id)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-sm flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve Chef</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ALL SYSTEM ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6" id="admin-orders">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">All System Orders</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Global audit logs of all client orders routed inside the platform.</p>
              </div>

              {orders.length === 0 ? (
                <div className="py-12 text-center text-gray-400 space-y-2">
                  <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto" />
                  <p className="text-sm font-semibold">No transactions recorded yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                    <div
                      key={o.id}
                      className="p-4 bg-gray-50 border border-gray-100/30 rounded-2xl text-left flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900">Order #{o.id.slice(0, 8)}</span>
                          <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-full bg-gray-200">
                            {o.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-[10px] mt-0.5">Chef: {o.chefName} • Pin: {o.pinCode}</p>
                        <p className="text-gray-600 mt-1 font-medium">
                          {o.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-auto">
                        <div className="text-left sm:text-right">
                          <span className="text-[9px] text-gray-400 block uppercase">Total Pay</span>
                          <span className="font-black text-gray-900">₹{o.total}</span>
                        </div>

                        {o.status !== 'delivered' && o.status !== 'cancelled' && (
                          <button
                            onClick={() => onCancelOrder(o.id)}
                            className="px-2.5 py-1 text-[10px] font-bold text-red-600 hover:bg-red-50 rounded border border-red-200 cursor-pointer"
                          >
                            Cancel Order ✕
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: USER MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-6" id="admin-users">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">User Management Console</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Toggle membership states or ban users for code-of-conduct violations.</p>
              </div>

              <div className="space-y-3">
                {users.map((u) => (
                  <div
                    key={u.id}
                    className="p-4 bg-gray-50 rounded-2xl border border-gray-100/50 flex items-center justify-between text-left text-xs"
                  >
                    <div>
                      <h4 className="font-extrabold text-gray-900 text-sm">{u.name}</h4>
                      <p className="text-[10px] text-gray-400">Phone: +91 {u.phone} • Completed orders: {u.orders}</p>
                    </div>

                    <button
                      onClick={() => handleToggleUserStatus(u.id)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-[10px] transition-all cursor-pointer ${
                        u.status === 'Active'
                          ? 'border border-red-200 text-red-600 hover:bg-red-50'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                      }`}
                    >
                      {u.status === 'Active' ? 'Block Account ✕' : 'Restore Account ✓'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: COMMISSION SETTINGS */}
          {activeTab === 'commissions' && (
            <div className="space-y-6" id="admin-commissions">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Commission Settings Panel</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Calibrate standard service commission parameters processed on chef gross balances.</p>
              </div>

              <div className="space-y-6 p-6 border border-gray-100 rounded-3xl text-left bg-gray-50/50">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold text-gray-800">
                    <span>Base Commission Rate</span>
                    <span className="text-2xl text-[#FF6B35] font-black">{commissionRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={25}
                    step={1}
                    value={commissionRate}
                    onChange={(e) => setCommissionRate(parseInt(e.target.value))}
                    className="w-full accent-[#FF6B35] h-2 bg-gray-200 rounded-full cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                    <span>5% (Starter Friendly)</span>
                    <span>25% (High Revenue Platform)</span>
                  </div>
                </div>

                <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100/40 flex items-start gap-3">
                  <Settings className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-orange-800 space-y-1">
                    <p className="font-bold">Commission Rate Impact:</p>
                    <p className="leading-relaxed">
                      Calibrating this slider instantly adjusts transaction splits across the whole platform database. A 10% rate is fully optimized for sustaining server overheads, marketing spends, and localized delivery partner incentives in India.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: CUSTOMER SUPPORT */}
          {activeTab === 'support' && (
            <div className="space-y-6" id="admin-support">
              <div className="text-left border-b border-gray-100 pb-4">
                <h3 className="text-lg font-black text-gray-900">Customer Support Desk</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Address customer queries regarding meal parameters or delays.</p>
              </div>

              <div className="space-y-4">
                {supportTickets.map((t) => (
                  <div
                    key={t.id}
                    className="p-5 bg-gray-50 rounded-2xl border border-gray-100/50 text-left space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-gray-800">User: {t.user} ({t.date})</span>
                      <span
                        className={`font-black uppercase text-[9px] px-2 py-0.5 rounded-full ${
                          t.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700 animate-pulse'
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>

                    <p className="text-xs text-gray-700 leading-relaxed font-semibold">Q: {t.query}</p>

                    {t.status === 'Resolved' ? (
                      <div className="p-3 bg-white border border-emerald-100 rounded-xl text-xs text-emerald-800">
                        <strong>Reply sent:</strong> {t.reply}
                      </div>
                    ) : (
                      <div className="space-y-2 pt-2 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          placeholder="Type answer to customer..."
                          value={newReply[t.id] || ''}
                          onChange={(e) => setNewReply({ ...newReply, [t.id]: e.target.value })}
                          className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-[#FF6B35] flex-1"
                        />
                        <button
                          onClick={() => handleSolveTicket(t.id)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded-lg cursor-pointer"
                        >
                          Send Answer
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
