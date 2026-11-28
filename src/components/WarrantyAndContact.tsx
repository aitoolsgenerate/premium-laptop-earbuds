import React, { useState } from 'react';
import { CheckCircle2, Search, ShieldCheck, Truck } from 'lucide-react';
import { OrderRecord } from '../types';
import { formatPKR } from '../data/products';

interface WarrantyAndContactProps {
  orders: OrderRecord[];
}

export const WarrantyAndContact: React.FC<WarrantyAndContactProps> = ({
  orders,
}) => {
  const [lookupId, setLookupId] = useState('');
  const [lookupResult, setLookupResult] = useState<OrderRecord | 'not_found' | null>(
    null
  );
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim().toUpperCase().replace(/^#/, '');
    if (!cleaned) return;
    const found = orders.find((o) => o.orderId.toUpperCase() === cleaned);
    setLookupResult(found || 'not_found');
  };

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim() || !inquiryMessage.trim()) {
      return;
    }
    setInquirySent(true);
    setInquiryName('');
    setInquiryPhone('');
    setInquiryMessage('');
  };

  return (
    <section
      id="warranty"
      className="bg-white border-t border-slate-200 py-14 lg:py-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Store Standards */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#1D4ED8]">
              Waseem Electronics Standards
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 [text-wrap:balance]">
              Transparent Pricing &amp; Verified Checking Warranty
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <ShieldCheck className="w-6 h-6 text-[#1D4ED8]" />
              <h3 className="font-display text-base font-semibold text-slate-900 mt-4">
                3-Month Laptop Checking Warranty
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Every HP, Dell, and Lenovo laptop undergoes thermal, battery, keyboard, and display diagnostics before dispatch, backed by 3-day replacement and 3-month hardware support.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Truck className="w-6 h-6 text-[#1D4ED8]" />
              <h3 className="font-display text-base font-semibold text-slate-900 mt-4">
                Free Delivery Over Rs. 5,000
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Nationwide Cash on Delivery via tracked courier. Orders of Rs. 5,000 or more—including all laptops and flagship earbuds—ship free across Pakistan.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <CheckCircle2 className="w-6 h-6 text-[#1D4ED8]" />
              <h3 className="font-display text-base font-semibold text-slate-900 mt-4">
                Sealed Earbuds &amp; Fixed Tiers
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Wireless earbuds are clearly organized across Rs. 3,000, Rs. 4,000, and Rs. 5,000 tiers with 6-month brand warranty and sealed-box quality assurance.
              </p>
            </div>
          </div>
        </div>

        {/* Order Tracking & Store Contact */}
        <div
          id="contact"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-slate-200"
        >
          {/* Order Verification */}
          <div className="lg:col-span-6 p-6 rounded-xl border border-slate-200 bg-white">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Track Your Order
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Enter your Waseem Electronics Order ID (e.g. WE-1042) to inspect dispatch status.
            </p>

            <form onSubmit={handleLookup} className="mt-4 flex gap-2">
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Order ID (e.g. WE-4821)"
                className="flex-1 px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>Check Status</span>
              </button>
            </form>

            {orders.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>Recent orders:</span>
                {orders.slice(0, 3).map((ord) => (
                  <button
                    key={ord.orderId}
                    type="button"
                    onClick={() => {
                      setLookupId(ord.orderId);
                      setLookupResult(ord);
                    }}
                    className="font-mono-tabular text-[#1D4ED8] hover:underline"
                  >
                    {ord.orderId}
                  </button>
                ))}
              </div>
            )}

            {lookupResult === 'not_found' && (
              <p className="mt-4 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
                No order matched that ID on this device. Double-check your receipt reference or contact our store desk.
              </p>
            )}

            {lookupResult && lookupResult !== 'not_found' && (
              <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-900">
                  <span className="font-mono-tabular">{lookupResult.orderId}</span>
                  <span className="text-emerald-700">{lookupResult.status}</span>
                </div>
                <p className="text-slate-600">
                  {lookupResult.customerName} · {lookupResult.city} ·{' '}
                  <span className="font-mono-tabular font-medium">
                    {formatPKR(lookupResult.total)}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Direct Store Inquiry */}
          <div className="lg:col-span-6 p-6 rounded-xl border border-slate-200 bg-white">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Bulk &amp; Showroom Inquiry
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Need custom RAM/SSD upgrades on HP, Dell, or Lenovo laptops or corporate earbud orders? Message Waseem Electronics directly.
            </p>

            {inquirySent ? (
              <div className="mt-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-3">
                <span>
                  Inquiry received. Our showroom representative will call you back shortly.
                </span>
                <button
                  type="button"
                  onClick={() => setInquirySent(false)}
                  className="font-semibold underline whitespace-nowrap"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="mt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                  <input
                    type="tel"
                    required
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Model or quantity inquiry (e.g., HP 840 G7 or 5x Pebble Earbuds)"
                    className="flex-1 px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
