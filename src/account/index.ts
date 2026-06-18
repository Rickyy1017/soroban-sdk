import { Keypair as StellarKeypair } from '@stellar/stellar-sdk';
import { SorobanClient } from '../client';
import { AccountDetails, Keypair, TransactionRecord } from '../types';

/**
 * AccountManager
 *
 * Utilities for creating, funding, and inspecting Stellar accounts.
 *
 * @example
 * const manager = new AccountManager(client);
 * const { publicKey, secretKey } = manager.generateKeypair();
 * await manager.fundWithFriendbot(publicKey);
 * const balance = await manager.getNativeBalance(publicKey);
 */
export class AccountManager {
  constructor(private readonly client: SorobanClient) {}

  /**
   * Generate a new random Stellar keypair.
   *
   * @returns An object with publicKey and secretKey strings
   */
  generateKeypair(): Keypair {
    const kp = StellarKeypair.random();
    return {
      publicKey: kp.publicKey(),
      secretKey: kp.secret(),
    };
  }

  /**
   * Fund an account on Testnet using Friendbot.
   * Only works on testnet and futurenet.
   *
   * @param publicKey - The G... public key to fund
   * @throws {Error} If Friendbot returns a non-OK response
   */
  async fundWithFriendbot(publicKey: string): Promise<void> {
    const url = `https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`;
    const response = await fetch(url);
    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Friendbot funding failed (${response.status}): ${body}`);
    }
  }

  /**
   * Get the native XLM balance of an account.
   *
   * @param publicKey - The G... public key to check
   * @returns The XLM balance as a string (e.g. "100.0000000")
   */
  async getNativeBalance(publicKey: string): Promise<string> {
    const account = await this.client.getAccount(publicKey);
    const native = (account as unknown as AccountDetails).balances?.find(
      (b) => b.asset_type === 'native'
    );
    return native?.balance ?? '0';
  }

  /**
   * Get full account details including all balances.
   *
   * @param publicKey - The G... public key to look up
   */
  async getAccountDetails(publicKey: string): Promise<AccountDetails> {
    const account = await this.client.getAccount(publicKey);
    return account as unknown as AccountDetails;
  }

  /**
   * Fetch recent transactions for an account from Horizon.
   *
   * @param horizonUrl  - The Horizon base URL
   * @param publicKey   - The G... public key
   * @param limit       - Number of records to return (default 10, max 200)
   */
  async getTransactionHistory(
    horizonUrl: string,
    publicKey: string,
    limit = 10
  ): Promise<TransactionRecord[]> {
    const url = `${horizonUrl}/accounts/${encodeURIComponent(publicKey)}/transactions?limit=${limit}&order=desc`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch transaction history: ${response.statusText}`);
    }
    const data = (await response.json()) as {
      _embedded: { records: TransactionRecord[] };
    };
    return data._embedded.records;
  }
}
