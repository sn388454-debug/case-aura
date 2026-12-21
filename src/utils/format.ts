export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getDiscountPercent(mrp: number, price: number): number {
  if (mrp <= price || mrp <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export interface DeliveryEstimate {
  valid: boolean;
  message: string;
  window?: string;
  codAvailable?: boolean;
  zone?: string;
}

export function checkPinCodeDelivery(rawPin: string): DeliveryEstimate {
  const pin = rawPin.trim();
  if (!/^[1-9][0-9]{5}$/.test(pin)) {
    return {
      valid: false,
      message: 'Please enter a valid 6-digit Indian PIN code.',
    };
  }

  // Hyderabad / Telangana local dispatch hub (Bandlaguda, Hyderabad)
  if (pin.startsWith('500') || pin.startsWith('501') || pin.startsWith('502')) {
    return {
      valid: true,
      zone: 'Hyderabad Local Dispatch',
      window: 'Express delivery in 1–2 business days',
      message: 'Dispatched directly from our Bandlaguda, Hyderabad studio.',
      codAvailable: true,
    };
  }

  // Telangana & Andhra Pradesh
  if (pin.startsWith('50') || pin.startsWith('51') || pin.startsWith('52') || pin.startsWith('53')) {
    return {
      valid: true,
      zone: 'South India Priority',
      window: 'Estimated delivery in 2–4 business days',
      message: 'Free shipping on orders above ₹999.',
      codAvailable: true,
    };
  }

  // Major Indian metros (Delhi NCR, Mumbai, Bengaluru, Chennai, Kolkata, Pune, Ahmedabad)
  const metroPrefixes = ['110', '122', '201', '400', '411', '560', '600', '700', '380'];
  if (metroPrefixes.some((p) => pin.startsWith(p))) {
    return {
      valid: true,
      zone: 'Metro Air Courier',
      window: 'Estimated delivery in 3–4 business days',
      message: 'Secure cushioned packaging with transit insurance.',
      codAvailable: true,
    };
  }

  // Northeast & island PINs slightly longer
  if (pin.startsWith('78') || pin.startsWith('79') || pin.startsWith('744') || pin.startsWith('19')) {
    return {
      valid: true,
      zone: 'Extended Surface Network',
      window: 'Estimated delivery in 6–9 business days',
      message: 'Prepaid shipping recommended for faster dispatch.',
      codAvailable: false,
    };
  }

  return {
    valid: true,
    zone: 'Standard India Delivery',
    window: 'Estimated delivery in 4–7 business days',
    message: 'Easy 7-day replacement guarantee included.',
    codAvailable: true,
  };
}
