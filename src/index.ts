/**
 * soroban-toolkit
 *
 * A TypeScript SDK and CLI for building, testing, and interacting
 * with Soroban smart contracts on Stellar.
 *
 * @packageDocumentation
 */

export { SorobanClient } from './client';
export { ContractInvoker } from './contract';
export { AccountManager } from './account';
export { NETWORKS, getNetworkConfig, customNetworkConfig, getNetworkConfigFromEnv } from './network';
export { Args } from './utils/args';
export type {
  NetworkName,
  NetworkConfig,
  Keypair,
  SimulateOptions,
  InvokeOptions,
  TransactionResult,
  WaitOptions,
  AccountDetails,
  TransactionRecord,
  BalanceEntry,
} from './types';

import { SorobanClient } from './client';
import { getNetworkConfig } from './network';
import { NetworkName } from './types';

/**
 * Convenience factory — create a ready-to-use SorobanClient in one call.
 *
 * @param network  - 'testnet' | 'mainnet' | 'futurenet' (default: 'testnet')
 * @param secretKey - Optional signing key
 *
 * @example
 * import { createClient } from 'soroban-toolkit';
 *
 * const client = createClient('testnet', process.env.SECRET_KEY);
 */
export function createClient(
  network: NetworkName = 'testnet',
  secretKey?: string
): SorobanClient {
  const config = getNetworkConfig(network);
  return new SorobanClient(config, secretKey);
}
