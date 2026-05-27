
export interface ChargilyCheckoutParams {
  amount: number;
  currency: string;
  successUrl: string;
  failureUrl: string;
  metadata?: Record<string, unknown>;
}

export async function createChargilyCheckout(params: ChargilyCheckoutParams) {
  const apiKey = process.env.CHARGILY_SECRET_KEY;
  if (!apiKey) {
    console.warn('CHARGILY_SECRET_KEY is missing. Simulating fake checkout session.');
    return {
      id: "fake_chk_" + Date.now(),
      checkout_url: params.successUrl + (params.successUrl.includes('?') ? '&fake=true' : '?fake=true')
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  const payload = {
    amount: params.amount,
    currency: params.currency,
    success_url: params.successUrl,
    failure_url: params.failureUrl,
    metadata: params.metadata || {},
    webhook_endpoint: `${baseUrl}/api/payments/webhook`,
  };

  // Default to test environment if not specified, but ideally this should be an env var.
  // Using the URL found in existing code.
  const apiUrl = 'https://pay.chargily.net/test/api/v2/checkouts';

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error('Chargily Error:', data);
    throw new Error(data.message || 'Failed to create checkout session');
  }

  return data;
}
