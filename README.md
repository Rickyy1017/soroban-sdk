# soroban-toolkit

A TypeScript SDK and CLI for building, testing, and interacting with Soroban smart contracts on Stellar.

[![CI](https://github.com/YOUR_USERNAME/soroban-toolkit/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/soroban-toolkit/actions)
[![npm version](https://img.shields.io/npm/v/soroban-toolkit.svg)](https://www.npmjs.com/package/soroban-toolkit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](https://nodejs.org)

---

## Why soroban-toolkit?

The official `@stellar/stellar-sdk` is powerful but requires significant boilerplate to do common things — build transactions, sign them, simulate contract calls, poll for confirmation. `soroban-toolkit` wraps all of that into a clean, typed API so you can focus on your application logic.

```ts
// Before soroban-toolkit — lots of boilerplate
const account = await server.getAccount(publicKey);
const contract = new Contract(contractId);
const tx = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase })
  .addOperation(contract.call('transfer', ...args))
  .setTimeout(30)
  .build();
const simResult = await server.simulateTransaction(tx);
const preparedTx = assembleTransaction(tx, simResult).build();
preparedTx.sign(keypair);
const result = await server.sendTransaction(preparedTx);
// ... then poll for confirmation

// After soroban-toolkit — one call
const result = await invoker.invoke({ contractId, method: 'transfer', args });
```

---

## Features

- **TypeScript-first** — full type declarations, strict mode, zero `any`
- **SorobanClient** — connect to any Stellar RPC node in one line
- **ContractInvoker** — simulate or invoke contract functions with automatic transaction assembly
- **AccountManager** — generate keypairs, fund on testnet, check balances, fetch transaction history
- **Args builders** — typed helpers for every Soroban ScVal type (`address`, `i128`, `symbol`, etc.)
- **Network helpers** — pre-configured testnet/mainnet/futurenet, plus env-var and custom network support
- **CLI** — run common tasks directly from your terminal without writing code

---

## Installation

```bash
npm install soroban-toolkit
```

For global CLI access:

```bash
npm install -g soroban-toolkit
```

**Requires Node.js >= 18.**

---

## Quick start

### SDK

```ts
import { createClient, AccountManager, ContractInvoker, Args } from 'soroban-toolkit';

// 1. Create a client (testnet by default)
const client = createClient('testnet', process.env.SECRET_KEY);

// 2. Check a balance
const manager = new AccountManager(client);
const balance = await manager.getNativeBalance('G...');
console.log(balance, 'XLM');

// 3. Simulate a contract call (no transaction, no fees)
const invoker = new ContractInvoker(client);
const sim = await invoker.simulate({
  contractId: 'C...',
  method: 'get_balance',
  args: [Args.address('G...')],
  sourcePublicKey: 'G...',
});

// 4. Invoke a contract function (builds, signs, submits, and polls)
const result = await invoker.invoke({
  contractId: 'C...',
  method: 'transfer',
  args: [
    Args.address('GDESTINATION...'),
    Args.i128(BigInt(1_000_000)),
  ],
});
console.log('Transaction status:', result.status);
```

### CLI

```bash
# Generate a new Stellar keypair
soroban-toolkit account generate

# Fund an account on testnet
soroban-toolkit account fund G...

# Check XLM balance (--json flag for scripting)
soroban-toolkit account balance G... --network testnet --json

# View recent transactions
soroban-toolkit account history G... --limit 5

# Simulate a contract call
soroban-toolkit contract simulate C... myMethod --source G...

# List all network endpoints
soroban-toolkit networks
```

---

## API reference

### `createClient(network?, secretKey?)`

Factory helper — returns a `SorobanClient` connected to the given network.

```ts
const client = createClient('testnet', process.env.SECRET_KEY);
```

---

### `SorobanClient`

| Method | Description |
|---|---|
| `getLatestLedger()` | Fetch latest ledger info from the RPC node |
| `getAccount(publicKey)` | Fetch account details |
| `submitTransaction(tx)` | Submit a signed transaction |
| `waitForTransaction(hash, options?)` | Poll until confirmed or timeout |

---

### `AccountManager`

| Method | Description |
|---|---|
| `generateKeypair()` | Generate a random Stellar keypair |
| `fundWithFriendbot(publicKey)` | Fund an account on testnet |
| `getNativeBalance(publicKey)` | Get XLM balance as a string |
| `getAccountDetails(publicKey)` | Full account object with all balances |
| `getTransactionHistory(horizonUrl, publicKey, limit?)` | Recent transactions from Horizon |

---

### `ContractInvoker`

| Method | Description |
|---|---|
| `simulate(options)` | Simulate a call — no submission, no fees |
| `invoke(options)` | Build, sign, submit, and poll for confirmation |

Both methods accept `{ contractId, method, args?, sourcePublicKey? }`.

---

### `Args` — ScVal builders

```ts
import { Args } from 'soroban-toolkit';

Args.address('G...')         // Stellar address
Args.symbol('transfer')      // Short symbol / enum variant
Args.string('hello')         // UTF-8 string
Args.bool(true)              // Boolean
Args.u32(42)                 // Unsigned 32-bit int
Args.i32(-1)                 // Signed 32-bit int
Args.u64(BigInt(100))        // Unsigned 64-bit int
Args.i128(BigInt(1_000_000)) // Signed 128-bit int (standard token amount)
Args.u128(BigInt(999))       // Unsigned 128-bit int
Args.bytes(Buffer.from([1])) // Raw bytes
```

---

### `NetworkConfig`

```ts
import { getNetworkConfig, customNetworkConfig, getNetworkConfigFromEnv } from 'soroban-toolkit';

// Named network
const config = getNetworkConfig('mainnet');

// Custom RPC
const config = customNetworkConfig('http://localhost:8000', 'Standalone ; 2017');

// From environment variables
// NETWORK=testnet, CUSTOM_RPC_URL=..., NETWORK_PASSPHRASE=...
const config = getNetworkConfigFromEnv();
```

---

## Examples

See the [`examples/`](examples/) directory:

| File | Description |
|---|---|
| [`fund-account.ts`](examples/fund-account.ts) | Generate a keypair and fund it on testnet |
| [`simulate-contract.ts`](examples/simulate-contract.ts) | Simulate a contract method call |

Run an example:

```bash
npx ts-node examples/fund-account.ts
```

---

## Development

```bash
git clone https://github.com/YOUR_USERNAME/soroban-toolkit.git
cd soroban-toolkit
npm install
cp .env.example .env   # fill in SECRET_KEY and CONTRACT_ID

npm run build          # compile TypeScript
npm run typecheck      # type check without emitting
npm run lint           # lint
npm test               # unit tests
npm run format         # auto-format with Prettier
```

### Integration tests (optional)

Integration tests run against the real Stellar testnet. They're skipped in CI:

```bash
RUN_INTEGRATION=true npm run test:integration
```

---

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned features including contract deployment, event streaming, multi-sig support, and SEP-41 token utilities.

---

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a PR. Check the issues labelled [`good first issue`](https://github.com/YOUR_USERNAME/soroban-toolkit/labels/good%20first%20issue) for a good starting point.

---

## License

[MIT](LICENSE)
# soroban-sdk
