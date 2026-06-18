import { Address, nativeToScVal, xdr } from '@stellar/stellar-sdk';

/**
 * Argument builder utilities for Soroban contract calls.
 * These helpers convert JavaScript values into the XDR ScVal types
 * that Soroban contracts expect.
 *
 * @example
 * import { Args } from 'soroban-toolkit';
 *
 * const result = await invoker.invoke({
 *   contractId: 'C...',
 *   method: 'transfer',
 *   args: [
 *     Args.address('GDUMMY...'),
 *     Args.i128(BigInt(1000)),
 *   ],
 * });
 */
export const Args = {
  /**
   * Encode a Stellar address (G... or C...) as an ScVal.
   */
  address(value: string): xdr.ScVal {
    return new Address(value).toScVal();
  },

  /**
   * Encode a string as an ScVal symbol (used for enum variants, short keys).
   */
  symbol(value: string): xdr.ScVal {
    return xdr.ScVal.scvSymbol(value);
  },

  /**
   * Encode a string as an ScVal string.
   */
  string(value: string): xdr.ScVal {
    return xdr.ScVal.scvString(value);
  },

  /**
   * Encode a boolean as an ScVal.
   */
  bool(value: boolean): xdr.ScVal {
    return xdr.ScVal.scvBool(value);
  },

  /**
   * Encode a u32 integer as an ScVal.
   */
  u32(value: number): xdr.ScVal {
    return xdr.ScVal.scvU32(value);
  },

  /**
   * Encode an i32 integer as an ScVal.
   */
  i32(value: number): xdr.ScVal {
    return xdr.ScVal.scvI32(value);
  },

  /**
   * Encode a u64 integer as an ScVal.
   */
  u64(value: bigint): xdr.ScVal {
    return nativeToScVal(value, { type: 'u64' });
  },

  /**
   * Encode an i128 integer as an ScVal.
   * i128 is the standard token amount type in Soroban.
   */
  i128(value: bigint): xdr.ScVal {
    return nativeToScVal(value, { type: 'i128' });
  },

  /**
   * Encode a u128 integer as an ScVal.
   */
  u128(value: bigint): xdr.ScVal {
    return nativeToScVal(value, { type: 'u128' });
  },

  /**
   * Encode raw bytes as an ScVal.
   */
  bytes(value: Buffer | Uint8Array): xdr.ScVal {
    return xdr.ScVal.scvBytes(Buffer.from(value));
  },
};
