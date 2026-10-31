import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { saveQuoteRequest } from "@/lib/supabase";
import { Trash2, Plus, Minus } from "lucide-react";
import { toast } from "sonner";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    delivery_location: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const cartItemsSummary = items.map((item) => ({
        product_slug: item.product.slug,
        product_name: item.product.name,
        brand: item.product.brand,
        quantity: item.quantity,
        price: item.product.price || 0,
      }));

      const { error } = await saveQuoteRequest({
        ...formData,
        cart_items: cartItemsSummary,
      });

      if (error) throw error;

      toast.success("Quote request submitted successfully! We will get in touch with you shortly.");
      clearCart();
      setIsOpen(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        delivery_location: "",
        notes: "",
      });
    } catch (err) {
      console.error("Failed to submit quote request", err);
      toast.error("Failed to submit quote request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md bg-ink text-cream border-cream/10 overflow-y-auto no-scrollbar">
        <SheetHeader className="border-b border-cream/10 pb-4">
          <SheetTitle className="text-xl font-serif text-cream">Request a Quote</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-sm text-cream/50">Your cart is empty</p>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 border border-accent text-accent px-4 py-2 text-xs tracking-wider uppercase hover:bg-accent/10 transition-colors"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="flex flex-col h-full justify-between">
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 no-scrollbar max-h-[40vh]">
              {items.map((item) => (
                <div key={item.product.slug} className="flex gap-4 border-b border-cream/5 pb-4 items-center justify-between">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover bg-muted rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-serif truncate">{item.product.name}</h4>
                    {item.product.size && (
                      <p className="text-[11px] text-cream/40 mt-0.5">{item.product.size}</p>
                    )}
                    <p className="text-xs text-accent mt-1">Price on Request</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center border border-cream/20 rounded">
                      <button
                        onClick={() => updateQuantity(item.product.slug, item.quantity - 1)}
                        className="p-1 hover:bg-cream/10 text-cream/60 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.slug, item.quantity + 1)}
                        className="p-1 hover:bg-cream/10 text-cream/60 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.slug)}
                      className="text-red-400 hover:text-red-300 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="border-t border-cream/10 pt-4 space-y-4 pb-8">
              <h3 className="text-sm tracking-[0.2em] text-accent uppercase font-medium">Contact Details</h3>
              
              <div>
                <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Delivery Location</label>
                <input
                  type="text"
                  required
                  value={formData.delivery_location}
                  onChange={(e) => setFormData({ ...formData, delivery_location: e.target.value })}
                  placeholder="Jhansi, UP"
                  className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Notes / Instructions</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Specify sizes, attributes, or delivery requirements..."
                  rows={2}
                  className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-accent hover:bg-accent/90 disabled:bg-accent/40 text-ink font-semibold tracking-widest text-xs uppercase transition-colors"
              >
                {submitting ? "Submitting Request..." : "Request a Quote"}
              </button>
            </form>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
