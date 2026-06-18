# Roadmap

This document outlines planned features and improvements for `soroban-toolkit`. Community contributions are welcome on any of these items — check the [issues](https://github.com/YOUR_USERNAME/soroban-toolkit/issues) for ones labelled `good first issue`.

---

## v0.3.0 — Contract Deployment

- [ ] `ContractDeployer` class — upload WASM and deploy contracts programmatically
- [ ] `soroban-toolkit contract deploy <wasm-file>` CLI command
- [ ] `soroban-toolkit contract upload <wasm-file>` CLI command
- [ ] Contract address lookup by deploy hash

## v0.4.0 — Event Streaming

- [ ] `ContractEventListener` — subscribe to Soroban contract events via RPC
- [ ] Filter events by contract ID, topic, or ledger range
- [ ] CLI: `soroban-toolkit contract events <contractId>`

## v0.5.0 — Multi-sig & Authorization

- [ ] Multi-signature transaction builder
- [ ] Soroban auth envelope helpers
- [ ] `soroban-toolkit account sign <txXDR>` CLI command

## v0.6.0 — Token Utilities

- [ ] SEP-41 token interface helpers (balance, transfer, allowance)
- [ ] XLM / token amount formatting utilities
- [ ] Built-in support for the Stellar Asset Contract (SAC)

## Ongoing

- [ ] Improve test coverage to > 85%
- [ ] Add JSDoc-generated API docs site
- [ ] Publish to npm
- [ ] Example projects using soroban-toolkit as a dependency
