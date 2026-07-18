import React, { useState } from 'react';
import { Bell, CheckCheck, Trash2, ShieldCheck, Heart, Award, BellOff } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationCenterProps {
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllRead: () => void;
  onClearAll: () => void;
}

export default function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllRead,
  onClearAll
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <Award className="w-5 h-5 text-orange-500" />;
      case 'earning':
        return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'info':
        return <Heart className="w-5 h-5 text-[#FF6B35]" />;
      default:
        return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="relative inline-block text-left" id="notification-center-container">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        id="notification-bell-btn"
      >
        <Bell className="w-5 h-5 text-gray-700" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-orange-600 text-[10px] text-white font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-gray-100 shadow-2xl py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
            id="notification-panel"
          >
            <div className="flex items-center justify-between px-4 pb-2 border-b border-gray-100 mb-2">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-gray-800">Alerts & Updates</h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold text-orange-700 bg-orange-50 rounded-full">
                    {unreadCount} New
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={onMarkAllRead}
                    title="Mark all as read"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                )}
                {notifications.length > 0 && (
                  <button
                    onClick={onClearAll}
                    title="Clear all alerts"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto px-1 divide-y divide-gray-50">
              {notifications.length === 0 ? (
                <div className="py-8 px-4 text-center flex flex-col items-center gap-2">
                  <BellOff className="w-8 h-8 text-gray-300" />
                  <p className="text-sm text-gray-400">All caught up! No notifications yet.</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => onMarkAsRead(n.id)}
                    className={`p-3 rounded-xl transition-all cursor-pointer flex gap-3 ${
                      n.read ? 'bg-transparent opacity-75' : 'bg-orange-50/30 font-medium'
                    } hover:bg-orange-50/20`}
                  >
                    <div className="mt-0.5 flex-shrink-0">{getIcon(n.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs ${n.read ? 'text-gray-700' : 'text-gray-900 font-bold'}`}>
                          {n.title}
                        </p>
                        <span className="text-[10px] text-gray-400 flex-shrink-0">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed line-clamp-2">
                        {n.message}
                      </p>
                      {!n.read && (
                        <span className="inline-block w-1.5 h-1.5 bg-[#FF6B35] rounded-full mt-1" />
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
