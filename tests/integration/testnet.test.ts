/**
 * Integration tests — hit the real Stellar Testnet.
 *
 * These are skipped in CI to keep the suite fast and reliable.
 * To run locally:
 *
 *   RUN_INTEGRATION=true npx jest tests/integration
 */

import { createClient, AccountManager } from '../../src/index';

const RUN = process.env.RUN_INTEGRATION === 'true';
const describeIf = RUN ? describe : describe.skip;

describeIf('Testnet integration', () => {
  jest.setTimeout(60_000); // Friendbot can be slow

  let publicKey: string;
  let manager: AccountManager;

  beforeAll(async () => {
    const client = createClient('testnet');
    manager = new AccountManager(client);

    const kp = manager.generateKeypair();
    publicKey = kp.publicKey;

    await manager.fundWithFriendbot(publicKey);
  });

  it('newly funded account has a non-zero XLM balance', async () => {
    const balance = await manager.getNativeBalance(publicKey);
    const amount = parseFloat(balance);
    expect(amount).toBeGreaterThan(0);
  });

  it('getAccountDetails() returns the expected public key', async () => {
    const details = await manager.getAccountDetails(publicKey);
    expect(details.id).toBe(publicKey);
  });

  it('getTransactionHistory() returns at least the funding transaction', async () => {
    const txns = await manager.getTransactionHistory(
      'https://horizon-testnet.stellar.org',
      publicKey,
      5
    );
    expect(txns.length).toBeGreaterThanOrEqual(1);
  });
});
