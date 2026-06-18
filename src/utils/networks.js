'use strict';

const NETWORKS = {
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

class NetworkConfig {
  /**
   * Get configuration for a named network.
   * @param {'testnet'|'mainnet'|'futurenet'} name
   * @returns {object}
   */
  static get(name) {
    const config = NETWORKS[name];
    if (!config) {
      throw new Error(`Unknown network "${name}". Choose from: ${Object.keys(NETWORKS).join(', ')}`);
    }
    return config;
  }

  /**
   * Create a custom network configuration.
   * @param {string} rpcUrl
   * @param {string} networkPassphrase
   * @param {string} [horizonUrl]
   * @returns {object}
   */
  static custom(rpcUrl, networkPassphrase, horizonUrl = '') {
    return { rpcUrl, networkPassphrase, horizonUrl };
  }
}

module.exports = { NetworkConfig, NETWORKS };
