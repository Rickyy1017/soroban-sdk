import {
  Keypair,
  SorobanRpc,
  Transaction,
  xdr,
} from '@stellar/stellar-sdk';
import { NetworkConfig, TransactionResult, WaitOptions } from '../types';

/**
 * SorobanClient
 *
 * Core client for connecting to a Stellar Soroban RPC node.
 * Handles account fetching, transaction submission, and polling.
 *
 * @example
 * const client = new SorobanClient(config, process.env.SECRET_KEY);
 * const ledger = await client.getLatestLedger();
 */
export class SorobanClient {
  public readonly server: SorobanRpc.Server;
  public readonly networkPassphrase: string;
  public readonly rpcUrl: string;
  public keypair?: Keypair;

  constructor(networkConfig: NetworkConfig, secretKey?: string) {
    this.rpcUrl = networkConfig.rpcUrl;
    this.networkPassphrase = networkConfig.networkPassphrase;
    this.server = new SorobanRpc.Server(this.rpcUrl, {
      allowHttp: this.rpcUrl.startsWith('http://'),
    });

    if (secretKey) {
      this.keypair = Keypair.fromSecret(secretKey);
    }
  }

  /**
   * Fetch the latest ledger information from the RPC node.
   */
  async getLatestLedger(): Promise<SorobanRpc.Api.GetLatestLedgerResponse> {
    return this.server.getLatestLedger();
  }

  /**
   * Fetch account details for a given public key.
   *
   * @param publicKey - Stellar G... public key
   */
  async getAccount(publicKey: string): Promise<SorobanRpc.Api.GetAccountResponse> {
    return this.server.getAccount(publicKey);
  }

  /**
   * Submit a signed transaction to the network.
   *
   * @param transaction - A signed Stellar Transaction
   * @throws {Error} If the transaction is rejected by the network
   */
  async submitTransaction(
    transaction: Transaction
  ): Promise<SorobanRpc.Api.SendTransactionResponse> {
    const result = await this.server.sendTransaction(transaction);
    if (result.status === 'ERROR') {
      throw new Error(
        `Transaction submission failed: ${JSON.stringify(result.errorResult)}`
      );
    }
    return result;
  }

  /**
   * Poll the RPC node until a transaction is confirmed or times out.
   *
   * @param txHash - Transaction hash to poll
   * @param options - Timeout and poll interval options
   */
  async waitForTransaction(
    txHash: string,
    options: WaitOptions = {}
  ): Promise<TransactionResult> {
    const { timeoutMs = 30_000, pollIntervalMs = 1_500 } = options;
    const deadline = Date.now() + timeoutMs;

    while (Date.now() < deadline) {
      const result = await this.server.getTransaction(txHash);

      if (result.status !== SorobanRpc.Api.GetTransactionStatus.NOT_FOUND) {
        return {
          status: result.status,
          hash: txHash,
          ledger: result.status === 'SUCCESS' ? (result as SorobanRpc.Api.GetSuccessfulTransactionResponse).ledger : undefined,
          returnValue:
            result.status === 'SUCCESS'
              ? (result as SorobanRpc.Api.GetSuccessfulTransactionResponse).returnValue as xdr.ScVal
              : undefined,
        };
      }

      await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
    }

    throw new Error(
      `Transaction ${txHash} was not confirmed within ${timeoutMs}ms`
    );
  }
}
