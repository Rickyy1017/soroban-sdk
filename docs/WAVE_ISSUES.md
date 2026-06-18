# Stellar Wave — Issues to Open on GitHub

Open all 5 of these after pushing the repo. Use the `good first issue` template for issues 1–3.

---

## Issue 1 — Add `ContractDeployer` class [Small]
**Labels:** `good first issue`, `enhancement`, `Stellar Wave`

Add a `ContractDeployer` class to `src/contract/deployer.ts` that uploads a compiled WASM file and deploys a Soroban contract.

**What needs to be done:**
- [ ] Create `src/contract/deployer.ts` with `uploadWasm(wasmBuffer)` and `deployContract(wasmHash)` methods
- [ ] Export `ContractDeployer` from `src/index.ts`
- [ ] Add unit tests in `tests/unit/deployer.test.ts`
- [ ] Add JSDoc comments

**Relevant files:** `src/contract/`, `src/index.ts`
**Complexity:** Small

---

## Issue 2 — Add `--network` flag to `account history` command [Trivial]
**Labels:** `good first issue`, `enhancement`, `Stellar Wave`

The `account history` CLI command currently hardcodes the Horizon URL. It should use the `--network` flag to resolve the correct Horizon URL from `NETWORKS`.

**What needs to be done:**
- [ ] Read `horizonUrl` from `NETWORKS[opts.network]` instead of hardcoding
- [ ] Verify it works across testnet, mainnet, and futurenet
- [ ] Update the help text

**Relevant files:** `src/cli/index.ts`, `src/network/index.ts`
**Complexity:** Trivial

---

## Issue 3 — Add `Args.vec()` for array arguments [Small]
**Labels:** `good first issue`, `enhancement`, `Stellar Wave`

Soroban contracts can accept `Vec<T>` arguments. Add `Args.vec(items)` to `src/utils/args.ts` that wraps an array of `xdr.ScVal` into an `scvVec`.

**What needs to be done:**
- [ ] Add `Args.vec(items: xdr.ScVal[])` method
- [ ] Add unit tests in `tests/unit/args.test.ts`
- [ ] Add JSDoc with an example

**Relevant files:** `src/utils/args.ts`, `tests/unit/args.test.ts`
**Complexity:** Small

---

## Issue 4 — Add `SorobanClient.getContractData()` method [Medium]
**Labels:** `enhancement`, `Stellar Wave`

Add a `getContractData(contractId, key)` method to `SorobanClient` that reads a contract's persistent storage entry by key using the `getLedgerEntries` RPC method.

**What needs to be done:**
- [ ] Add `getContractData(contractId: string, key: xdr.ScVal)` to `src/client/index.ts`
- [ ] Return the decoded `xdr.ScVal` value
- [ ] Add unit tests with mocked RPC responses
- [ ] JSDoc with usage example

**Relevant files:** `src/client/index.ts`, `tests/unit/client.test.ts`
**Complexity:** Medium

---

## Issue 5 — Add retry logic with exponential backoff to `waitForTransaction()` [Medium]
**Labels:** `enhancement`, `Stellar Wave`

`waitForTransaction()` currently polls with a fixed interval. Add configurable exponential backoff to handle network congestion more gracefully.

**What needs to be done:**
- [ ] Add `backoffMultiplier` and `maxPollIntervalMs` to `WaitOptions` in `src/types/index.ts`
- [ ] Implement backoff in `waitForTransaction()` in `src/client/index.ts`
- [ ] Keep defaults backward-compatible
- [ ] Add unit tests using Jest fake timers

**Relevant files:** `src/client/index.ts`, `src/types/index.ts`, `tests/unit/client.test.ts`
**Complexity:** Medium
