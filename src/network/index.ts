import { NetworkConfig, NetworkName } from '../types';

/** Pre-configured Stellar network endpoints */
export const NETWORKS: Record<NetworkName, NetworkConfig> = {
  testnet: {
    rpcUrl: 'https://soroban-testnet.stellar.org',
    networkPassphrase: 'Test SDF Network ; September 2015',
    horizonUrl: 'https://horizon-testnet.stellar.org',
  },
  mainnet: {
    rpcUrl: 'https://soroban-mainnet.stellar.org',
    networkPassphrase: 'Public Global Stellar Network ; September 2015',
    horizonUrl: 'https://horizon.stellar.org',
  },
  futurenet: {
    rpcUrl: 'https://rpc-futurenet.stellar.org',
    networkPassphrase: 'Test SDF Future Network ; October 2022',
    horizonUrl: 'https://horizon-futurenet.stellar.org',
  },
};

/**
 * Get the network configuration for a named network.
 *
 * @param name - The network name ('testnet' | 'mainnet' | 'futurenet')
 * @throws {Error} If the network name is not recognised
 *
 * @example
 * const config = getNetworkConfig('testnet');
 */
export function getNetworkConfig(name: NetworkName): NetworkConfig {
  const config = NETWORKS[name];
  if (!config) {
    throw new Error(
      `Unknown network "${name}". Valid options: ${Object.keys(NETWORKS).join(', ')}`
    );
  }
  return config;
}

/**
 * Build a custom network configuration.
 *
 * @example
 * const config = customNetworkConfig(
 *   'http://localhost:8000',
 *   'Standalone Network ; February 2017',
 *   'http://localhost:8000'
 * );
 */
export function customNetworkConfig(
  rpcUrl: string,
  networkPassphrase: string,
  horizonUrl = ''
): NetworkConfig {
  return { rpcUrl, networkPassphrase, horizonUrl };
}

/**
 * Resolve network config from environment variables.
 * Falls back to testnet if NETWORK is not set.
 *
 * Env vars:
 *   NETWORK             — 'testnet' | 'mainnet' | 'futurenet'
 *   CUSTOM_RPC_URL      — override RPC endpoint
 *   NETWORK_PASSPHRASE  — override network passphrase
 */
export function getNetworkConfigFromEnv(): NetworkConfig {
  const name = (process.env.NETWORK as NetworkName) ?? 'testnet';

  if (process.env.CUSTOM_RPC_URL && process.env.NETWORK_PASSPHRASE) {
    return customNetworkConfig(
      process.env.CUSTOM_RPC_URL,
      process.env.NETWORK_PASSPHRASE,
      process.env.HORIZON_URL ?? ''
    );
  }

  return getNetworkConfig(name);
}
