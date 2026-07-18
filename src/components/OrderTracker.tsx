import React from 'react';
import { ChefHat, ShoppingBag, Truck, CheckCircle2, Navigation } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackerProps {
  order: Order;
  onAdvanceStep?: (orderId: string) => void;
}

export default function OrderTracker({ order, onAdvanceStep }: OrderTrackerProps) {
  const steps = [
    { title: 'Order Placed', desc: 'Secure payment received', icon: ShoppingBag },
    { title: 'Chef Prepares', desc: 'Sourcing fresh ingredients', icon: ChefHat },
    { title: 'In Transit', desc: 'Flash delivery underway', icon: Truck },
    { title: 'Delivered', desc: 'Enjoy your warm home food!', icon: CheckCircle2 },
  ];

  const currentStepIndex = order.trackingStep - 1; // 1 to 4 maps to index 0 to 3

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-lg max-w-xl mx-auto" id={`order-tracker-${order.id}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-4 border-b border-gray-50 gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
            Active Tracking
          </span>
          <h4 className="font-bold text-gray-800 text-sm mt-1">Order #{order.id.slice(0, 8)}</h4>
          <p className="text-xs text-gray-400 mt-0.5">Chef: {order.chefName}</p>
        </div>
        <div className="text-right sm:text-right w-full sm:w-auto">
          <p className="text-xs font-semibold text-gray-500">Method: {order.paymentMethod}</p>
          <p className="text-sm font-black text-gray-900 mt-0.5">₹{order.total}</p>
        </div>
      </div>

      {/* Visual Progress Steps */}
      <div className="relative flex flex-col sm:flex-row justify-between gap-6 sm:gap-2 my-4">
        {/* Connecting Line */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden sm:block w-[80%] h-1 bg-gray-100 -z-10">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${Math.max(0, (currentStepIndex / 3) * 100)}%` }}
          />
        </div>

        {steps.map((step, idx) => {
          const StepIcon = step.icon;
          const isCompleted = idx < currentStepIndex;
          const isActive = idx === currentStepIndex;
          const isPending = idx > currentStepIndex;

          return (
            <div key={idx} className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 flex-1">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    : isActive
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25 scale-115 animate-pulse'
                    : 'bg-gray-50 text-gray-400 border border-gray-100'
                }`}
              >
                <StepIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p
                  className={`text-xs font-bold ${
                    isActive ? 'text-[#FF6B35]' : isCompleted ? 'text-emerald-700' : 'text-gray-700'
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-[10px] text-gray-400 leading-normal mt-0.5 max-w-[120px]">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Map / Delivery details */}
      <div className="mt-5 p-4 bg-gray-50 rounded-2xl flex items-center justify-between gap-3 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
            <Navigation className="w-5 h-5 text-[#FF6B35] animate-bounce" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800">Homestyle Delivery</p>
            <p className="text-[10px] text-gray-500">Shipping to Pin: <span className="font-bold">{order.pinCode}</span></p>
          </div>
        </div>

        {onAdvanceStep && order.status !== 'delivered' && (
          <button
            onClick={() => onAdvanceStep(order.id)}
            className="text-[11px] font-bold text-white bg-gray-800 hover:bg-black px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-sm"
          >
            Advance Step ➔
          </button>
        )}
      </div>
    </div>
  );
}
