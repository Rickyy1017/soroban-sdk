# Changelog

All notable changes to `soroban-toolkit` will be documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
This project uses [Semantic Versioning](https://semver.org/).

---

## [0.2.0] — 2026-06-17

### Added
- Full TypeScript rewrite with strict mode and declaration files
- `Args` utility with typed helpers for all Soroban ScVal types (`address`, `symbol`, `string`, `bool`, `u32`, `i32`, `u64`, `i128`, `u128`, `bytes`)
- `AccountManager.getTransactionHistory()` — fetch recent transactions from Horizon
- `AccountManager.getAccountDetails()` — full account object with all balances
- `getNetworkConfigFromEnv()` — resolve network config from environment variables
- `--json` output flag on `account generate` and `account balance` CLI commands
- `account history` CLI command
- Integration test suite (skipped in CI, opt-in via `RUN_INTEGRATION=true`)
- Prettier config and `format` script

### Changed
- SDK entry point is now `dist/index.js` (compiled output)
- CLI entry point is now `dist/cli/index.js`
- `getBalance()` renamed to `getNativeBalance()` for clarity
- `waitForTransaction()` now accepts configurable `pollIntervalMs`

### Fixed
- `waitForTransaction()` now correctly surfaces the `returnValue` from successful transactions

---

## [0.1.0] — 2026-06-10

### Added
- Initial release
- `SorobanClient` — connect to Stellar RPC nodes
- `ContractInvoker` — simulate and invoke Soroban contract functions
- `AccountManager` — generate keypairs, fund via Friendbot, check balances
- `NetworkConfig` — pre-configured testnet, mainnet, futurenet endpoints
- CLI: `account generate`, `account fund`, `account balance`, `contract simulate`, `networks`
- GitHub Actions CI pipeline
- Jest unit test suite
