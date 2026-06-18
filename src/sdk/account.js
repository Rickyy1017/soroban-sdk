'use strict';

const { StellarSdk } = require('../utils/stellar');

/**
 * AccountManager
 * Utilities for generating, funding (testnet), and inspecting Stellar accounts.
 */
class AccountManager {
  constructor(client) {
    this.client = client;
  }

  /**
   * Generate a new random Stellar keypair.
   * @returns {{ publicKey: string, secretKey: string }}
   */
  generateKeypair() {
    const keypair = StellarSdk.Keypair.random();
    return {
      publicKey: keypair.publicKey(),
      secretKey: keypair.secret(),
    };
  }

  /**
   * Fund an account on Testnet using Friendbot.
   * Only works on testnet/futurenet.
   * @param {string} publicKey
   * @returns {Promise<object>} friendbot response
   */
  async fundWithFriendbot(publicKey) {
    const friendbotUrl = `https://friendbot.stellar.org?addr=${publicKey}`;
    const response = await fetch(friendbotUrl);
    if (!response.ok) {
      throw new Error(`Friendbot funding failed: ${response.statusText}`);
    }
    return response.json();
  }

  /**
   * Get the XLM balance of an account.
   * @param {string} publicKey
   * @returns {Promise<string>} balance in XLM
   */
  async getBalance(publicKey) {
    const account = await this.client.getAccount(publicKey);
    const nativeBalance = account.balances.find((b) => b.asset_type === 'native');
    return nativeBalance ? nativeBalance.balance : '0';
  }
}

module.exports = { AccountManager };
