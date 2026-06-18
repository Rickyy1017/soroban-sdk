import {
  NETWORKS,
  getNetworkConfig,
  customNetworkConfig,
  getNetworkConfigFromEnv,
} from '../../src/network';

describe('getNetworkConfig()', () => {
  it('returns testnet config with correct passphrase', () => {
    const config = getNetworkConfig('testnet');
    expect(config.networkPassphrase).toContain('Test SDF Network');
    expect(config.rpcUrl).toContain('testnet');
  });

  it('returns mainnet config', () => {
    const config = getNetworkConfig('mainnet');
    expect(config.networkPassphrase).toContain('Public Global Stellar Network');
  });

  it('returns futurenet config', () => {
    const config = getNetworkConfig('futurenet');
    expect(config.rpcUrl).toContain('futurenet');
  });

  it('throws for an unrecognised network name', () => {
    expect(() => getNetworkConfig('devnet' as never)).toThrow(/Unknown network/);
  });
});

describe('customNetworkConfig()', () => {
  it('returns the exact values passed in', () => {
    const config = customNetworkConfig(
      'http://localhost:8000',
      'Standalone Network ; February 2017',
      'http://localhost:8000'
    );
    expect(config.rpcUrl).toBe('http://localhost:8000');
    expect(config.networkPassphrase).toBe('Standalone Network ; February 2017');
  });

  it('defaults horizonUrl to empty string if not provided', () => {
    const config = customNetworkConfig('http://localhost:8000', 'Test');
    expect(config.horizonUrl).toBe('');
  });
});

describe('NETWORKS', () => {
  it('contains testnet, mainnet, and futurenet', () => {
    expect(NETWORKS).toHaveProperty('testnet');
    expect(NETWORKS).toHaveProperty('mainnet');
    expect(NETWORKS).toHaveProperty('futurenet');
  });

  it('every network has rpcUrl, networkPassphrase, and horizonUrl', () => {
    for (const config of Object.values(NETWORKS)) {
      expect(config).toHaveProperty('rpcUrl');
      expect(config).toHaveProperty('networkPassphrase');
      expect(config).toHaveProperty('horizonUrl');
    }
  });
});

describe('getNetworkConfigFromEnv()', () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it('defaults to testnet when NETWORK env var is not set', () => {
    delete process.env.NETWORK;
    const config = getNetworkConfigFromEnv();
    expect(config.rpcUrl).toBe(NETWORKS.testnet.rpcUrl);
  });

  it('uses mainnet when NETWORK=mainnet', () => {
    process.env.NETWORK = 'mainnet';
    const config = getNetworkConfigFromEnv();
    expect(config.rpcUrl).toBe(NETWORKS.mainnet.rpcUrl);
  });

  it('uses custom config when CUSTOM_RPC_URL and NETWORK_PASSPHRASE are set', () => {
    process.env.CUSTOM_RPC_URL = 'http://custom-rpc:8000';
    process.env.NETWORK_PASSPHRASE = 'Custom Network ; 2024';
    const config = getNetworkConfigFromEnv();
    expect(config.rpcUrl).toBe('http://custom-rpc:8000');
    expect(config.networkPassphrase).toBe('Custom Network ; 2024');
  });
});
