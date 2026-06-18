'use strict';

/**
 * Example: Generate an account and fund it on testnet
 *
 * Run with:
 *   node examples/deploy-contract.js
 */

require('dotenv').config();
const { createClient, AccountManager } = require('../src/sdk');

async function main() {
  const client = createClient('testnet');
  const manager = new AccountManager(client);

  console.log('Generating a new keypair...');
  const { publicKey, secretKey } = manager.generateKeypair();
  console.log('Public key:', publicKey);
  console.log('Secret key:', secretKey);
  console.log('\n⚠  Save your secret key — this is the only time it will be shown.\n');

  console.log('Funding via Friendbot...');
  await manager.fundWithFriendbot(publicKey);
  console.log('Account funded!');

  const balance = await manager.getBalance(publicKey);
  console.log('Balance:', balance, 'XLM');
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
