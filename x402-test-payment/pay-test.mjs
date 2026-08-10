import { wrapFetchWithPayment } from '@x402/fetch';
import { x402Client } from '@x402/core/client';
import { ExactEvmScheme } from '@x402/evm';
import { privateKeyToAccount } from 'viem/accounts';

const PRIVATE_KEY = process.env.TEST_WALLET_PRIVATE_KEY;
const API_URL = process.env.API_URL ?? 'http://localhost:8787/api/v1/chokepoints/hormuz';

if (!PRIVATE_KEY) {
  console.error('Set TEST_WALLET_PRIVATE_KEY first (see generate-wallet.mjs output).');
  process.exit(1);
}

const account = privateKeyToAccount(PRIVATE_KEY);
console.log('Paying from:', account.address);
console.log('Requesting:', API_URL);
console.log('');

const client = new x402Client().register('eip155:84532', new ExactEvmScheme(account));
const fetchWithPayment = wrapFetchWithPayment(fetch, client);

try {
  const response = await fetchWithPayment(API_URL);
  console.log('HTTP status:', response.status);

  const paymentResponseHeader = response.headers.get('PAYMENT-RESPONSE');
  if (paymentResponseHeader) {
    console.log('Payment settled — PAYMENT-RESPONSE header present:');
    console.log(Buffer.from(paymentResponseHeader, 'base64').toString('utf-8'));
    console.log('');
  }

  const body = await response.json();
  console.log('Response body:');
  console.log(JSON.stringify(body, null, 2));
} catch (err) {
  console.error('Request failed:', err instanceof Error ? err.message : err);
  process.exit(1);
}
