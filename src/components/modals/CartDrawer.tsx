import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Truck,
  Tag,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  CreditCard,
  Phone,
  User,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FREE_SHIPPING_THRESHOLD = 3500;

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    showToast,
    selectedCity,
  } = useApp();

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  // Checkout modal state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'payment' | 'success'>('details');

  // Checkout form state
  const [shippingForm, setShippingForm] = useState({
    fullName: 'Fatima Zahra',
    phone: '0300 1234567',
    city: selectedCity && selectedCity !== 'All Pakistan' ? selectedCity : 'Lahore',
    address: 'House 42, Street 8, Block D, Model Town',
    bazaarNearby: 'Liberty Market',
    notes: 'Please call before doorstep delivery',
  });

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'easypaisa' | 'jazzcash' | 'card'>('cod');
  const [placedOrderId, setPlacedOrderId] = useState('');

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const isFreeDelivery = subtotal >= FREE_SHIPPING_THRESHOLD;
  const deliveryFee = subtotal === 0 ? 0 : isFreeDelivery ? 0 : 250;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);
  const progressToFreeShipping = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'ZYRAHH10' || code === 'ZAYRAH10') {
      setDiscountPercent(10);
      setPromoApplied(true);
      showToast('Promo Code Applied 🎉', '10% discount applied to your order.', 'success');
    } else if (code === 'WELCOME20') {
      setDiscountPercent(20);
      setPromoApplied(true);
      showToast('VIP Promo Applied 🎉', '20% welcome discount applied.', 'success');
    } else if (code === 'FREESHIP') {
      setDiscountPercent(5);
      setPromoApplied(true);
      showToast('Free Shipping Code 🚚', 'Special discount promo applied.', 'success');
    } else {
      showToast('Invalid Promo', 'Try using code ZYRAHH10 or WELCOME20', 'warning');
    }
  };

  const handleStartCheckout = () => {
    if (cart.length === 0) {
      showToast('Cart is Empty', 'Please add some bazaar products first.', 'warning');
      return;
    }
    setIsCheckoutOpen(true);
    setCheckoutStep('details');
  };

  const handleConfirmOrder = () => {
    const orderId = `ZYR-${Math.floor(100000 + Math.random() * 900000)}`;
    setPlacedOrderId(orderId);
    setCheckoutStep('success');
    clearCart();
    showToast('Order Placed Successfully! 🛍️', `Order #${orderId} has been sent to bazaar shopkeepers.`, 'success');
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
        >
          {/* Cart Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-[#FAF9F5]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-[#064E3B] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900">Your Shopping Bag</h2>
                <p className="text-xs text-stone-500">{cart.length} unique item{cart.length === 1 ? '' : 's'}</p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200 transition"
              aria-label="Close Cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="p-4 bg-emerald-50/80 border-b border-emerald-100">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-emerald-900 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#064E3B]" />
                {isFreeDelivery ? 'Free Delivery Unlocked!' : `Add Rs. ${(FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString()} for Free Delivery`}
              </span>
              <span className="font-bold text-[#064E3B]">{progressToFreeShipping}%</span>
            </div>
            <div className="w-full h-2 bg-emerald-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#064E3B] transition-all duration-500 rounded-full"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-800">Your bag is empty</h3>
                  <p className="text-xs text-stone-500 mt-1 max-w-xs">
                    Explore unstitched lawn, handmade khussa, and jewelry directly from Pakistan's most famous bazaars.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition shadow-xs"
                >
                  Start Exploring Bazaars
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3.5 rounded-2xl bg-white border border-stone-200 flex gap-3 shadow-2xs hover:border-stone-300 transition"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-stone-100"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-stone-900 truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-stone-400 hover:text-rose-600 transition"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[10px] text-stone-500 mt-0.5">
                        {item.product.sellerName} • {item.product.bazaarName.split(',')[0]}
                      </p>

                      {item.selectedVariants && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {Object.entries(item.selectedVariants).map(([k, v]) => (
                            <span key={k} className="text-[9px] bg-stone-100 px-1.5 py-0.2 rounded text-stone-600">
                              {k}: {v}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-stone-100 mt-2">
                      <span className="text-xs font-bold text-[#064E3B]">
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </span>

                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-stone-600 hover:text-stone-900"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-stone-800">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-stone-600 hover:text-stone-900"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer / Checkout summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-[#FAF9F5] space-y-4">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter ZYRAHH10 or WELCOME20"
                    className="w-full bg-white border border-stone-300 rounded-xl pl-8 pr-3 py-2 text-xs uppercase font-medium focus:ring-2 focus:ring-[#064E3B] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-stone-800 hover:bg-stone-900 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                >
                  Apply
                </button>
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount ({discountPercent}%)</span>
                    <span>-Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Shipping Fee (TCS/Leopards)</span>
                  <span>{deliveryFee === 0 ? <span className="text-emerald-700 font-bold">FREE</span> : `Rs. ${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-200">
                  <span>Total Amount</span>
                  <span className="text-[#064E3B]">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleStartCheckout}
                className="w-full bg-[#064E3B] hover:bg-[#043327] active:scale-[0.99] text-white font-bold py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Embedded Pakistan Checkout Flow Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setIsCheckoutOpen(false)}
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-5">
              <div>
                <h3 className="text-lg font-serif-luxury font-bold text-stone-900">
                  {checkoutStep === 'details' && 'Step 1: Delivery Address'}
                  {checkoutStep === 'payment' && 'Step 2: Choose Payment Method'}
                  {checkoutStep === 'success' && 'Order Placed!'}
                </h3>
                <p className="text-xs text-stone-500">
                  {checkoutStep === 'details' && 'Direct delivery from traditional market stalls across Pakistan'}
                  {checkoutStep === 'payment' && 'Secure Cash on Delivery or Mobile Wallets'}
                  {checkoutStep === 'success' && 'Your bazaar order is being packed'}
                </p>
              </div>

              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 1: Address Details */}
            {checkoutStep === 'details' && (
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={shippingForm.fullName}
                      onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Phone / WhatsApp</label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={shippingForm.phone}
                        onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                        className="w-full border border-stone-300 rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">City</label>
                    <select
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                    >
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Multan">Multan</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Quetta">Quetta</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Complete Street Address</label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
                    <textarea
                      rows={2}
                      value={shippingForm.address}
                      onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-stone-400 block">Payable Total:</span>
                    <span className="font-bold text-sm text-[#064E3B]">Rs. {total.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => setCheckoutStep('payment')}
                    className="bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-bold px-6 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Proceed to Payment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment Selection */}
            {checkoutStep === 'payment' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  {[
                    { id: 'cod', title: 'Cash on Delivery (COD)', desc: 'Pay cash when courier delivers package to your home', icon: '💵', badge: 'Most Popular' },
                    { id: 'easypaisa', title: 'Easypaisa Mobile Wallet', desc: 'Instant mobile account transfer: 0300-1234567', icon: '🟢' },
                    { id: 'jazzcash', title: 'JazzCash Wallet', desc: 'Instant payment via JazzCash app/till ID', icon: '🔴' },
                    { id: 'card', title: 'Debit / Credit Card / PayPak', desc: 'Visa, Mastercard & 1LINK PayPak accepted', icon: '💳' },
                  ].map((method) => (
                    <label
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as any)}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                        paymentMethod === method.id
                          ? 'border-[#064E3B] bg-emerald-50/50 ring-1 ring-[#064E3B]'
                          : 'border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{method.icon}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-stone-900">{method.title}</span>
                            {method.badge && (
                              <span className="bg-emerald-100 text-[#064E3B] text-[10px] font-bold px-1.5 py-0.2 rounded">
                                {method.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-stone-500">{method.desc}</p>
                        </div>
                      </div>

                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        paymentMethod === method.id ? 'border-[#064E3B] bg-[#064E3B]' : 'border-stone-300'
                      }`}>
                        {paymentMethod === method.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </label>
                  ))}
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <button
                    onClick={() => setCheckoutStep('details')}
                    className="text-xs text-stone-500 hover:text-stone-800"
                  >
                    Back to Address
                  </button>

                  <button
                    onClick={handleConfirmOrder}
                    className="bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow-md"
                  >
                    Place Order (Rs. {total.toLocaleString()})
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Success Confirmation */}
            {checkoutStep === 'success' && (
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#064E3B] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs uppercase font-bold text-amber-700 tracking-wider">
                    Order Confirmed
                  </span>
                  <h4 className="text-xl font-serif-luxury font-bold text-stone-900 mt-1">
                    Shukriya for Shopping Local!
                  </h4>
                  <p className="text-xs text-stone-600 mt-1 max-w-sm mx-auto">
                    Your order <span className="font-bold text-[#064E3B]">{placedOrderId}</span> has been dispatched to the bazaar shopkeepers in {shippingForm.city}.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Recipient:</span>
                    <span className="font-bold text-stone-800">{shippingForm.fullName} ({shippingForm.phone})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Delivery Address:</span>
                    <span className="font-bold text-stone-800">{shippingForm.address}, {shippingForm.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Payment:</span>
                    <span className="font-bold text-[#064E3B] uppercase">{paymentMethod}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setIsCartOpen(false);
                  }}
                  className="w-full bg-[#064E3B] text-white text-xs font-bold py-3 rounded-xl hover:bg-[#043327] transition"
                >
                  Continue Browsing Bazaars
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};
