'use strict';

const { StellarSdk } = require('../utils/stellar');

/**
 * SorobanClient
 * Core client for connecting to a Stellar RPC node and submitting transactions.
 */
class SorobanClient {
  /**
   * @param {object} networkConfig - { rpcUrl, networkPassphrase }
   * @param {string|null} secretKey - Ed25519 secret key for signing transactions
   */
  constructor(networkConfig, secretKey = null) {
    this.rpcUrl = networkConfig.rpcUrl;
    this.networkPassphrase = networkConfig.networkPassphrase;
    this.server = new StellarSdk.SorobanRpc.Server(this.rpcUrl, {
      allowHttp: this.rpcUrl.startsWith('http://'),
    });

    if (secretKey) {
      this.keypair = StellarSdk.Keypair.fromSecret(secretKey);
    }
  }

  /**
   * Fetch the latest ledger information from the RPC node.
   * @returns {Promise<object>} latest ledger info
   */
  async getLatestLedger() {
    return this.server.getLatestLedger();
  }

  /**
   * Fetch account details for a given public key.
   * @param {string} publicKey
   * @returns {Promise<object>} account object
   */
  async getAccount(publicKey) {
    return this.server.getAccount(publicKey);
  }

  /**
   * Submit a signed transaction to the network.
   * @param {object} transaction - signed StellarSdk.Transaction
   * @returns {Promise<object>} submission result
   */
  async submitTransaction(transaction) {
    const result = await this.server.sendTransaction(transaction);
    if (result.status === 'ERROR') {
      throw new Error(`Transaction failed: ${JSON.stringify(result.errorResult)}`);
    }
    return result;
  }

  /**
   * Poll for a transaction result until it's confirmed or times out.
   * @param {string} txHash - transaction hash
   * @param {number} [timeoutMs=30000] - timeout in milliseconds
   * @returns {Promise<object>} confirmed transaction result
   */
  async waitForTransaction(txHash, timeoutMs = 30000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const result = await this.server.getTransaction(txHash);
      if (result.status !== 'NOT_FOUND') {
        return result;
      }
      await new Promise((r) => setTimeout(r, 1500));
    }
    throw new Error(`Transaction ${txHash} not confirmed within ${timeoutMs}ms`);
  }
}

module.exports = { SorobanClient };
