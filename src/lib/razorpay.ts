interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  amount: number;
  orderId: string;
  customerName: string;
  onSuccess: (response: RazorpaySuccessResponse) => Promise<void>;
  onFailure: () => void;
}

interface RazorpayConstructor {
  new (options: Record<string, unknown>): { open: () => void };
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function openRazorpay(options: RazorpayOptions): Promise<void> {
  const loaded = await loadRazorpayScript();
  if (!loaded || !window.Razorpay) {
    options.onFailure();
    return;
  }

  const razorpay = new window.Razorpay({
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: options.amount * 100,
    currency: 'INR',
    name: 'Ezhil Thozhil Koodam',
    description: 'Homemade Tamil food products',
    order_id: options.orderId,
    prefill: { name: options.customerName },
    handler: async (response: RazorpaySuccessResponse) => {
      // SECURITY: These IDs must be verified by backend HMAC-SHA256 before marking an order paid.
      await options.onSuccess(response);
    },
    modal: { ondismiss: options.onFailure },
  });

  razorpay.open();
}
