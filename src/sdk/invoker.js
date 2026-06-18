'use strict';

const { StellarSdk } = require('../utils/stellar');

/**
 * ContractInvoker
 * Handles building, simulating, and submitting Soroban contract invocation transactions.
 */
class ContractInvoker {
  /**
   * @param {import('./client').SorobanClient} client
   */
  constructor(client) {
    this.client = client;
  }

  /**
   * Simulate a contract function call without submitting to the network.
   * Useful for reading state or estimating fees.
   *
   * @param {object} options
   * @param {string} options.contractId - Soroban contract ID (C...)
   * @param {string} options.method - function name to invoke
   * @param {Array}  options.args - array of StellarSdk.xdr.ScVal arguments
   * @param {string} options.sourcePublicKey - public key of the source account
   * @returns {Promise<object>} simulation result
   */
  async simulate({ contractId, method, args = [], sourcePublicKey }) {
    const account = await this.client.getAccount(sourcePublicKey);
    const contract = new StellarSdk.Contract(contractId);

    const tx = new StellarSdk.TransactionBuilder(account, {
      fee: StellarSdk.BASE_FEE,
      networkPassphrase: this.client.networkPassphrase,
    })
      .addOperation(contract.call(method, ...args))
      .setTimeout(30)
      .build();

    return this.client.server.simulateTransaction(tx);
  }

  /**
   * Invoke a contract function and submit the transaction.
   * Requires a keypair to be set on the client.
   *
   * @param {object} options
   * @param {string} options.contractId
   * @param {string} options.method
   * @param {Array}  options.args
   * @returns {Promise<object>} confirmed transaction result
   */
  async invoke({ contractId, method, args = [] }) {
    if (!this.client.keypair) {
      throw new Error('No signing keypair set on client. Pass secretKey when creating the client.');
    }

    const publicKey = this.client.keypair.publicKey();
    const simResult = await this.simulate({ contractId, method, args, sourcePublicKey: publicKey });

    if (StellarSdk.SorobanRpc.Api.isSimulationError(simResult)) {
      throw new Error(`Simulation error: ${simResult.error}`);
    }

    const account = await this.client.getAccount(publicKey);
    const contract = new StellarSdk.Contract(contractId);

    const tx = new StellarSdk.TransactionBuilder(account, {
      fee: simResult.minResourceFee,
      networkPassphrase: this.client.networkPassphrase,
    })
      .addOperation(contract.call(method, ...args))
      .setTimeout(30)
      .build();

    const preparedTx = StellarSdk.SorobanRpc.assembleTransaction(tx, simResult).build();
    preparedTx.sign(this.client.keypair);

    const submitResult = await this.client.submitTransaction(preparedTx);
    return this.client.waitForTransaction(submitResult.hash);
  }
}

module.exports = { ContractInvoker };
