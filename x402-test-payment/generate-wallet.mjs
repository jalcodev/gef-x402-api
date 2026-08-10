import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts';

const privateKey = generatePrivateKey();
const account = privateKeyToAccount(privateKey);

console.log('New test wallet generated (Base Sepolia — testnet only, no real value):');
console.log('');
console.log('Address:     ', account.address);
console.log('Private key: ', privateKey);
console.log('');
console.log('1. Fund the ADDRESS above with test USDC at https://faucet.circle.com (select Base Sepolia)');
console.log('2. Export the PRIVATE KEY for the payment script:');
console.log(`   export TEST_WALLET_PRIVATE_KEY="${privateKey}"`);
console.log('');
console.log('This is a throwaway testnet-only key — fine to print to a terminal, never do this for a real key.');
