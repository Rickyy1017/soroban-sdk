'use strict';

const { NetworkConfig, NETWORKS } = require('../src/utils/networks');

describe('NetworkConfig', () => {
  describe('get()', () => {
    it('returns testnet config', () => {
      const config = NetworkConfig.get('testnet');
      expect(config).toHaveProperty('rpcUrl');
      expect(config).toHaveProperty('networkPassphrase');
      expect(config.rpcUrl).toContain('testnet');
    });

    it('returns mainnet config', () => {
      const config = NetworkConfig.get('mainnet');
      expect(config.networkPassphrase).toContain('Public Global Stellar Network');
    });

    it('throws for unknown network', () => {
      expect(() => NetworkConfig.get('devnet')).toThrow(/Unknown network/);
    });
  });

  describe('custom()', () => {
    it('returns a custom config object', () => {
      const config = NetworkConfig.custom('http://localhost:8000', 'Standalone Network ; February 2017');
      expect(config.rpcUrl).toBe('http://localhost:8000');
      expect(config.networkPassphrase).toBe('Standalone Network ; February 2017');
    });
  });

  describe('NETWORKS', () => {
    it('includes testnet, mainnet, and futurenet', () => {
      expect(NETWORKS).toHaveProperty('testnet');
      expect(NETWORKS).toHaveProperty('mainnet');
      expect(NETWORKS).toHaveProperty('futurenet');
    });
  });
});
