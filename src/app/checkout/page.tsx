import { Headphones, Package, RotateCcw, ShieldCheck } from 'lucide-react';
import { AddressForm } from '@/components/checkout/AddressForm';
import { DeliveryDetails } from '@/components/checkout/DeliveryDetails';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { PaymentOptions } from '@/components/checkout/PaymentOptions';

const checkoutBenefits = [
  { title: 'Secure Payments', text: '100% protected', Icon: ShieldCheck },
  { title: 'Fast Delivery', text: 'Across Tamil Nadu', Icon: Package },
  { title: 'Easy Returns', text: '7 days return policy', Icon: RotateCcw },
  { title: '24/7 Support', text: "We're here to help", Icon: Headphones },
];

export default function CheckoutPage() {
  return (
    <main className="checkout-reference-page">
      <section className="checkout-reference-shell">
        <div className="checkout-main-column">
          <article className="checkout-panel">
            <div className="checkout-step-title"><b>1</b><h2 className="font-heading text-3xl font-bold text-primary">Delivery Address</h2></div>
            <AddressForm />
          </article>

          <article className="checkout-panel">
            <div className="checkout-step-title"><b>2</b><h2 className="font-heading text-3xl font-bold text-primary">Delivery Details</h2></div>
            <DeliveryDetails />
          </article>

          <article className="checkout-panel">
            <div className="checkout-step-title"><b>3</b><h2 className="font-heading text-3xl font-bold text-primary">Payment Options</h2></div>
            <PaymentOptions />
          </article>

          <div className="checkout-benefits">
            {checkoutBenefits.map(({ title, text, Icon }) => (
              <div key={title}>
                <span><Icon className="h-6 w-6" /></span>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            ))}
          </div>
        </div>

        <OrderSummary />
      </section>
    </main>
  );
}
