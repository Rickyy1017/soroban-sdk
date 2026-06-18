'use strict';

/**
 * Example: Simulate a Soroban contract call
 *
 * Set your env vars first:
 *   SECRET_KEY=S...  CONTRACT_ID=C...
 *
 * Run with:
 *   node examples/invoke-contract.js
 */

require('dotenv').config();
const { createClient, ContractInvoker } = require('../src/sdk');

const CONTRACT_ID = process.env.CONTRACT_ID || 'CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2KM';
const SECRET_KEY = process.env.SECRET_KEY;

async function main() {
  if (!SECRET_KEY) {
    console.error('Set SECRET_KEY in your .env file or environment.');
    process.exit(1);
  }

  const client = createClient('testnet', SECRET_KEY);
  const invoker = new ContractInvoker(client);

  console.log(`Simulating call to contract: ${CONTRACT_ID}`);
  const result = await invoker.simulate({
    contractId: CONTRACT_ID,
    method: 'hello',
    args: [],
    sourcePublicKey: client.keypair.publicKey(),
  });

  console.log('Simulation result:', JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
