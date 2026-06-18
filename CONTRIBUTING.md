# Contributing to soroban-toolkit

Thanks for your interest in contributing! This guide covers everything you need to get started.

## Prerequisites

- Node.js >= 18
- npm >= 9
- A basic understanding of TypeScript
- Familiarity with Stellar or Soroban is helpful but not required for most issues

## Setup

```bash
# Fork and clone the repo
git clone https://github.com/YOUR_USERNAME/soroban-toolkit.git
cd soroban-toolkit

# Install dependencies
npm install

# Copy the env file
cp .env.example .env

# Build the project
npm run build

# Run unit tests
npm test
```

## Project structure

```
src/
  account/    — AccountManager (keypair generation, balances, history)
  client/     — SorobanClient (RPC connection, transaction submission)
  contract/   — ContractInvoker (simulate and invoke contract calls)
  network/    — Network configurations (testnet, mainnet, futurenet)
  types/      — Shared TypeScript types and interfaces
  utils/      — Args builders and other helpers
  cli/        — CLI entry point (Commander.js)
tests/
  unit/       — Jest unit tests (mocked SDK)
  integration/— Integration tests (real testnet, opt-in)
examples/     — Runnable example scripts
```

## Development workflow

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Make your changes in `src/`
3. Add tests in `tests/unit/`
4. Run `npm run typecheck` — fix any type errors
5. Run `npm run lint` — fix any lint warnings
6. Run `npm test` — make sure all tests pass
7. Commit with a clear message (e.g. `feat: add ContractDeployer class`)

## Commit message format

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add something new
fix: correct a bug
docs: update README
test: add missing tests
refactor: restructure without behaviour change
chore: update dependencies
```

## Submitting a PR

- Keep PRs focused — one feature or fix per PR
- Write a clear description explaining **what** and **why**
- Reference the issue number: `Closes #12`
- Make sure CI passes before requesting review

## Good first issues

Check issues labelled [`good first issue`](https://github.com/YOUR_USERNAME/soroban-toolkit/labels/good%20first%20issue) for well-scoped tasks with clear acceptance criteria.

## Running integration tests

Integration tests hit the real Stellar testnet and are skipped in CI. To run them locally:

```bash
RUN_INTEGRATION=true npm run test:integration
```

## Questions

Open an issue or reach out on the [Stellar Discord](https://discord.gg/stellardev) in the `#soroban` channel.
