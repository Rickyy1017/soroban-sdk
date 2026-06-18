/**
 * Example: Generate a keypair and fund it on Testnet
 *
 * Run with:
 *   npx ts-node examples/fund-account.ts
 */

import * as dotenv from 'dotenv';
import { createClient, AccountManager } from '../src/index';

dotenv.config();

async function main(): Promise<void> {
  const client = createClient('testnet');
  const manager = new AccountManager(client);

  console.log('Generating new keypair...');
  const { publicKey, secretKey } = manager.generateKeypair();
  console.log('Public key:', publicKey);
  console.log('Secret key:', secretKey);
  console.log('\n⚠  Save your secret key — it will not be shown again.\n');

  console.log('Requesting funds from Friendbot...');
  await manager.fundWithFriendbot(publicKey);
  console.log('Funded!\n');

  const balance = await manager.getNativeBalance(publicKey);
  console.log(`Balance: ${balance} XLM`);
}

main().catch((err: Error) => {
  console.error('Error:', err.message);
  process.exit(1);
});
