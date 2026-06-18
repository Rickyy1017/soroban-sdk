import { Args } from '../../src/utils/args';

jest.mock('@stellar/stellar-sdk', () => ({
  Address: jest.fn().mockImplementation((addr: string) => ({
    toScVal: () => ({ type: 'address', value: addr }),
  })),
  nativeToScVal: (value: unknown, opts: { type: string }) => ({
    type: opts.type,
    value,
  }),
  xdr: {
    ScVal: {
      scvSymbol: (v: string) => ({ type: 'symbol', value: v }),
      scvString: (v: string) => ({ type: 'string', value: v }),
      scvBool: (v: boolean) => ({ type: 'bool', value: v }),
      scvU32: (v: number) => ({ type: 'u32', value: v }),
      scvI32: (v: number) => ({ type: 'i32', value: v }),
      scvBytes: (v: Buffer) => ({ type: 'bytes', value: v }),
    },
  },
}));

describe('Args', () => {
  it('Args.symbol() returns an scvSymbol', () => {
    const val = Args.symbol('transfer') as { type: string; value: string };
    expect(val.type).toBe('symbol');
    expect(val.value).toBe('transfer');
  });

  it('Args.string() returns an scvString', () => {
    const val = Args.string('hello') as { type: string; value: string };
    expect(val.type).toBe('string');
    expect(val.value).toBe('hello');
  });

  it('Args.bool() returns an scvBool', () => {
    const val = Args.bool(true) as { type: string; value: boolean };
    expect(val.type).toBe('bool');
    expect(val.value).toBe(true);
  });

  it('Args.u32() wraps a number', () => {
    const val = Args.u32(42) as { type: string; value: number };
    expect(val.type).toBe('u32');
    expect(val.value).toBe(42);
  });

  it('Args.i128() wraps a bigint', () => {
    const val = Args.i128(BigInt(1_000_000)) as { type: string; value: bigint };
    expect(val.type).toBe('i128');
    expect(val.value).toBe(BigInt(1_000_000));
  });

  it('Args.bytes() wraps a Buffer', () => {
    const buf = Buffer.from([1, 2, 3]);
    const val = Args.bytes(buf) as { type: string; value: Buffer };
    expect(val.type).toBe('bytes');
  });
});
