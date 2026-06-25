import { useCart, type CartItem } from "../context/CartContext";
import {
  X,
  ShoppingCart,
  Trash2,
  CreditCard,
  Smartphone,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";

function MPesaForm({ total }: { total: string }) {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
          <Smartphone className="w-8 h-8 text-green-400" />
        </div>
        <h4 className="text-lg font-bold text-white mb-2">STK Push Sent!</h4>
        <p className="text-gray-400 text-sm">
          Enter your M-PESA PIN on your phone to complete payment of{" "}
          <span className="text-green-400 font-semibold">{total}</span>
        </p>
        <p className="text-gray-500 text-xs mt-2">
          Phone: {phone}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
          <Smartphone className="w-5 h-5 text-green-400" />
        </div>
        <div>
          <h4 className="font-bold text-white">M-PESA</h4>
          <p className="text-xs text-gray-500">Pay via M-PESA STK Push</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1.5">
            M-PESA Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 0712345678"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all"
          />
        </div>

        <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10">
          <p className="text-sm text-gray-400">
            Total: <span className="text-green-400 font-bold text-lg">{total}</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            You'll receive an STK push on your phone. Enter PIN to confirm.
          </p>
        </div>

        <button
          onClick={() => {
            if (phone.length >= 10) setSubmitted(true);
          }}
          disabled={phone.length < 10}
          className="w-full py-3.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Smartphone className="w-5 h-5" />
          Pay with M-PESA
        </button>
      </div>
    </div>
  );
}

function PayPalForm({ total }: { total: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
          <CreditCard className="w-8 h-8 text-blue-400" />
        </div>
        <h4 className="text-lg font-bold text-white mb-2">Redirecting to PayPal...</h4>
        <p className="text-gray-400 text-sm">
          Complete your payment of{" "}
          <span className="text-blue-400 font-semibold">{total}</span> on PayPal's secure page.
        </p>
        <p className="text-gray-500 text-xs mt-2">
          Email: {email}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h4 className="font-bold text-white">PayPal</h4>
          <p className="text-xs text-gray-500">Pay securely with PayPal</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1.5">
            PayPal Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
          />
        </div>

        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
          <p className="text-sm text-gray-400">
            Total: <span className="text-blue-400 font-bold text-lg">{total}</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            You'll be redirected to PayPal to complete your payment securely.
          </p>
        </div>

        <button
          onClick={() => {
            if (email.includes("@")) setSubmitted(true);
          }}
          disabled={!email.includes("@")}
          className="w-full py-3.5 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <CreditCard className="w-5 h-5" />
          Pay with PayPal
        </button>
      </div>
    </div>
  );
}

export default function CartSidebar() {
  const {
    items,
    cartOpen,
    setCartOpen,
    paymentOpen,
    setPaymentOpen,
    removeItem,
    clearCart,
    totalKES,
    formatPrice,
  } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"mpesa" | "paypal">("mpesa");

  const total = formatPrice(totalKES);

  return (
    <>
      {/* Cart Sidebar */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          cartOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            cartOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setCartOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-full max-w-md bg-gray-950 border-l border-white/10 shadow-2xl transition-transform duration-300 flex flex-col ${
            cartOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-yellow-400" />
              <h2 className="text-lg font-bold text-white">Your Cart</h2>
              <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 text-xs font-bold">
                {items.length}
              </span>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-800 mb-4" />
                <h3 className="text-lg font-semibold text-gray-400 mb-2">
                  Your cart is empty
                </h3>
                <p className="text-sm text-gray-600">
                  Add plans or tracks to get started
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <CartItemCard key={item.id} item={item} onRemove={removeItem} formatPrice={formatPrice} />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-white/10 p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 font-medium">Total</span>
                <span className="text-xl font-black text-yellow-400">{total}</span>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false);
                  setPaymentOpen(true);
                  setPaymentMethod("mpesa");
                }}
                className="w-full py-3.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold rounded-xl hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-lg shadow-yellow-500/25 flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                Proceed to Checkout
              </button>

              <button
                onClick={clearCart}
                className="w-full py-2.5 text-gray-500 hover:text-red-400 text-sm font-medium flex items-center justify-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear Cart
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-300 ${
          paymentOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            paymentOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setPaymentOpen(false)}
        />

        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div
            className={`relative w-full max-w-lg bg-gray-950 border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ${
              paymentOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
          >
            {/* Payment Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10">
              <h2 className="text-lg font-bold text-white">Checkout</h2>
              <button
                onClick={() => setPaymentOpen(false)}
                className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {/* Order Summary */}
              <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/5">
                <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                  Order Summary
                </h3>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-300 truncate pr-4">{item.title}</span>
                      <span className="text-gray-400 flex-shrink-0">
                        {item.type === "track" ? formatPrice(item.price) : formatPrice(item.price) + "/mo"}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex justify-between">
                  <span className="font-bold text-white">Total</span>
                  <span className="font-bold text-yellow-400">{total}</span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                  Payment Method
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod("mpesa")}
                    className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      paymentMethod === "mpesa"
                        ? "border-green-500 bg-green-500/10"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <Smartphone
                      className={`w-6 h-6 ${
                        paymentMethod === "mpesa" ? "text-green-400" : "text-gray-500"
                      }`}
                    />
                    <span
                      className={`text-sm font-bold ${
                        paymentMethod === "mpesa" ? "text-green-400" : "text-gray-400"
                      }`}
                    >
                      M-PESA
                    </span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("paypal")}
                    className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      paymentMethod === "paypal"
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <CreditCard
                      className={`w-6 h-6 ${
                        paymentMethod === "paypal" ? "text-blue-400" : "text-gray-500"
                      }`}
                    />
                    <span
                      className={`text-sm font-bold ${
                        paymentMethod === "paypal" ? "text-blue-400" : "text-gray-400"
                      }`}
                    >
                      PayPal
                    </span>
                  </button>
                </div>
              </div>

              {/* Payment Form */}
              {paymentMethod === "mpesa" ? (
                <MPesaForm total={total} />
              ) : (
                <PayPalForm total={total} />
              )}

              {/* WhatsApp Alternative */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-center text-gray-500 text-xs mb-3">
                  Or pay via WhatsApp
                </p>
                <a
                  href={`https://wa.me/+254732784153?text=${encodeURIComponent(
                    `Hi DJ TUFF REAL, I'd like to pay ${total} for:\n${items
                      .map((i) => `- ${i.title}`)
                      .join("\n")}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-white/10 text-gray-400 font-semibold rounded-xl hover:bg-white/5 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Pay via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function CartItemCard({
  item,
  onRemove,
  formatPrice,
}: {
  item: CartItem;
  onRemove: (id: string) => void;
  formatPrice: (kes: number) => string;
}) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
      <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
        {item.type === "plan" ? (
          <CreditCard className="w-4 h-4 text-yellow-400" />
        ) : (
          <ShoppingCart className="w-4 h-4 text-yellow-400" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{item.title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-500 capitalize">{item.type}</span>
          {item.category && (
            <span className="text-xs text-gray-600">• {item.category}</span>
          )}
        </div>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span className="text-sm font-semibold text-yellow-400">
          {formatPrice(item.price)}
          {item.type === "plan" && "/mo"}
        </span>
        <button
          onClick={() => onRemove(item.id)}
          className="p-1 text-gray-600 hover:text-red-400 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
