import { AccountManager } from '../../src/account';
import { SorobanClient } from '../../src/client';
import { getNetworkConfig } from '../../src/network';

// Mock the Stellar SDK so tests run without a network
jest.mock('@stellar/stellar-sdk', () => ({
  Keypair: {
    random: () => ({
      publicKey: () => 'GDUMMYPUBLICKEY1234567890ABCDEFGHIJ',
      secret: () => 'SDUMMYSECRETKEY1234567890ABCDEFGHIJ',
    }),
    fromSecret: (_s: string) => ({
      publicKey: () => 'GDUMMYPUBLICKEY1234567890ABCDEFGHIJ',
    }),
  },
  SorobanRpc: {
    Server: jest.fn().mockImplementation(() => ({
      getAccount: jest.fn(),
    })),
  },
}));

describe('AccountManager', () => {
  let manager: AccountManager;
  let mockGetAccount: jest.Mock;

  beforeEach(() => {
    const config = getNetworkConfig('testnet');
    const client = new SorobanClient(config);
    mockGetAccount = jest.fn();
    client.getAccount = mockGetAccount;
    manager = new AccountManager(client);
  });

  describe('generateKeypair()', () => {
    it('returns an object with publicKey and secretKey strings', () => {
      const kp = manager.generateKeypair();
      expect(kp).toHaveProperty('publicKey');
      expect(kp).toHaveProperty('secretKey');
      expect(typeof kp.publicKey).toBe('string');
      expect(typeof kp.secretKey).toBe('string');
    });

    it('returns non-empty strings', () => {
      const { publicKey, secretKey } = manager.generateKeypair();
      expect(publicKey.length).toBeGreaterThan(0);
      expect(secretKey.length).toBeGreaterThan(0);
    });
  });

  describe('getNativeBalance()', () => {
    it('returns the native XLM balance when present', async () => {
      mockGetAccount.mockResolvedValue({
        balances: [
          { asset_type: 'native', balance: '500.0000000' },
          { asset_type: 'credit_alphanum4', balance: '10.0' },
        ],
      });

      const balance = await manager.getNativeBalance('GDUMMY...');
      expect(balance).toBe('500.0000000');
    });

    it('returns "0" when no native balance entry exists', async () => {
      mockGetAccount.mockResolvedValue({ balances: [] });
      const balance = await manager.getNativeBalance('GDUMMY...');
      expect(balance).toBe('0');
    });

    it('propagates errors from getAccount', async () => {
      mockGetAccount.mockRejectedValue(new Error('Account not found'));
      await expect(manager.getNativeBalance('GBAD...')).rejects.toThrow('Account not found');
    });
  });

  describe('getAccountDetails()', () => {
    it('returns account details from the client', async () => {
      const mockDetails = {
        id: 'GDUMMY...',
        sequence: '12345',
        balances: [{ asset_type: 'native', balance: '100.0' }],
      };
      mockGetAccount.mockResolvedValue(mockDetails);

      const details = await manager.getAccountDetails('GDUMMY...');
      expect(details.id).toBe('GDUMMY...');
      expect(details.sequence).toBe('12345');
    });
  });
});
