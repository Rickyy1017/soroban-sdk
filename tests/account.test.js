'use strict';

const { AccountManager } = require('../src/sdk/account');

// Mock the StellarSdk to avoid real network calls
jest.mock('../src/utils/stellar', () => ({
  StellarSdk: {
    Keypair: {
      random: () => ({
        publicKey: () => 'GDUMMYPUBLICKEY123456789',
        secret: () => 'SDUMMYSECRETKEY123456789',
      }),
    },
  },
}));

describe('AccountManager', () => {
  let manager;

  beforeEach(() => {
    const mockClient = { getAccount: jest.fn() };
    manager = new AccountManager(mockClient);
  });

  describe('generateKeypair()', () => {
    it('returns an object with publicKey and secretKey', () => {
      const result = manager.generateKeypair();
      expect(result).toHaveProperty('publicKey');
      expect(result).toHaveProperty('secretKey');
    });

    it('returns non-empty strings', () => {
      const { publicKey, secretKey } = manager.generateKeypair();
      expect(typeof publicKey).toBe('string');
      expect(publicKey.length).toBeGreaterThan(0);
      expect(typeof secretKey).toBe('string');
      expect(secretKey.length).toBeGreaterThan(0);
    });
  });

  describe('getBalance()', () => {
    it('returns the native XLM balance', async () => {
      manager.client.getAccount = jest.fn().mockResolvedValue({
        balances: [
          { asset_type: 'native', balance: '100.0000000' },
          { asset_type: 'credit_alphanum4', balance: '50.0' },
        ],
      });

      const balance = await manager.getBalance('GDUMMYPUBLICKEY');
      expect(balance).toBe('100.0000000');
    });

    it('returns "0" when account has no native balance', async () => {
      manager.client.getAccount = jest.fn().mockResolvedValue({ balances: [] });
      const balance = await manager.getBalance('GDUMMYPUBLICKEY');
      expect(balance).toBe('0');
    });
  });
});
