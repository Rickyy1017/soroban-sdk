import {
  BASE_FEE,
  Contract,
  SorobanRpc,
  TransactionBuilder,
} from '@stellar/stellar-sdk';
import { SorobanClient } from '../client';
import { InvokeOptions, SimulateOptions, TransactionResult } from '../types';

/**
 * ContractInvoker
 *
 * Builds, simulates, and submits Soroban contract invocation transactions.
 *
 * @example
 * const invoker = new ContractInvoker(client);
 *
 * // Read-only simulation (no fees, no signature needed)
 * const result = await invoker.simulate({
 *   contractId: 'C...',
 *   method: 'get_balance',
 *   args: [],
 *   sourcePublicKey: 'G...',
 * });
 *
 * // Full invocation (requires keypair on client)
 * const tx = await invoker.invoke({
 *   contractId: 'C...',
 *   method: 'transfer',
 *   args: [...],
 * });
 */
export class ContractInvoker {
  constructor(private readonly client: SorobanClient) {}

  /**
   * Simulate a contract function call without submitting to the network.
   * Use this for read-only calls or fee estimation.
   */
  async simulate(
    options: SimulateOptions
  ): Promise<SorobanRpc.Api.SimulateTransactionResponse> {
    const { contractId, method, args = [], sourcePublicKey } = options;

    const account = await this.client.getAccount(sourcePublicKey);
    const contract = new Contract(contractId);

    const tx = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: this.client.networkPassphrase,
    })
      .addOperation(contract.call(method, ...args))
      .setTimeout(30)
      .build();

    return this.client.server.simulateTransaction(tx);
  }

  /**
   * Invoke a contract function and submit the transaction to the network.
   * Requires a signing keypair to be set on the client.
   *
   * @throws {Error} If no keypair is set on the client
   * @throws {Error} If simulation fails
   */
  async invoke(options: InvokeOptions): Promise<TransactionResult> {
    if (!this.client.keypair) {
      throw new Error(
        'No signing keypair found. Pass a secretKey when creating the client.'
      );
    }

    const publicKey = this.client.keypair.publicKey();
    const simResult = await this.simulate({
      ...options,
      sourcePublicKey: publicKey,
    });

    if (SorobanRpc.Api.isSimulationError(simResult)) {
      throw new Error(`Simulation error: ${simResult.error}`);
    }

    const account = await this.client.getAccount(publicKey);
    const contract = new Contract(options.contractId);

    const tx = new TransactionBuilder(account, {
      fee: simResult.minResourceFee ?? BASE_FEE,
      networkPassphrase: this.client.networkPassphrase,
    })
      .addOperation(contract.call(options.method, ...(options.args ?? [])))
      .setTimeout(30)
      .build();

    const preparedTx = SorobanRpc.assembleTransaction(tx, simResult).build();
    preparedTx.sign(this.client.keypair);

    const sendResult = await this.client.submitTransaction(preparedTx);
    return this.client.waitForTransaction(sendResult.hash);
  }
}
