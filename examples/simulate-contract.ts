/**
 * Example: Simulate a Soroban contract method call
 *
 * Set SECRET_KEY and CONTRACT_ID in your .env file, then run:
 *   npx ts-node examples/simulate-contract.ts
 */

import * as dotenv from 'dotenv';
import { createClient, ContractInvoker, Args } from '../src/index';

dotenv.config();

const CONTRACT_ID = process.env.CONTRACT_ID ?? '';
const SECRET_KEY = process.env.SECRET_KEY ?? '';

async function main(): Promise<void> {
  if (!SECRET_KEY) {
    throw new Error('Set SECRET_KEY in your .env file');
  }
  if (!CONTRACT_ID) {
    throw new Error('Set CONTRACT_ID in your .env file');
  }

  const client = createClient('testnet', SECRET_KEY);
  const invoker = new ContractInvoker(client);

  console.log(`Simulating hello() on contract ${CONTRACT_ID}...`);

  const result = await invoker.simulate({
    contractId: CONTRACT_ID,
    method: 'hello',
    args: [Args.symbol('World')],
    sourcePublicKey: client.keypair!.publicKey(),
  });

  console.log('\nSimulation result:');
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err: Error) => {
  console.error('Error:', err.message);
  process.exit(1);
});
