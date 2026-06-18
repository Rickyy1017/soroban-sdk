import { xdr } from '@stellar/stellar-sdk';

/** Supported Stellar network names */
export type NetworkName = 'testnet' | 'mainnet' | 'futurenet';

/** Network configuration object */
export interface NetworkConfig {
  rpcUrl: string;
  networkPassphrase: string;
  horizonUrl: string;
}

/** A generated Stellar keypair */
export interface Keypair {
  publicKey: string;
  secretKey: string;
}

/** Options for simulating a contract call */
export interface SimulateOptions {
  /** Soroban contract ID (C...) */
  contractId: string;
  /** Name of the contract function to call */
  method: string;
  /** XDR-encoded arguments */
  args?: xdr.ScVal[];
  /** Public key of the source account */
  sourcePublicKey: string;
}

/** Options for invoking (submitting) a contract call */
export interface InvokeOptions {
  contractId: string;
  method: string;
  args?: xdr.ScVal[];
}

/** Result of a confirmed transaction */
export interface TransactionResult {
  status: string;
  hash?: string;
  ledger?: number;
  returnValue?: xdr.ScVal;
}

/** A single account balance entry */
export interface BalanceEntry {
  asset_type: string;
  asset_code?: string;
  balance: string;
}

/** Account details from the Horizon API */
export interface AccountDetails {
  id: string;
  sequence: string;
  balances: BalanceEntry[];
}

/** A transaction record from Horizon */
export interface TransactionRecord {
  id: string;
  hash: string;
  created_at: string;
  fee_charged: string;
  operation_count: number;
  successful: boolean;
}

/** Options for waitForTransaction */
export interface WaitOptions {
  timeoutMs?: number;
  pollIntervalMs?: number;
}
