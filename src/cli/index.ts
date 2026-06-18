#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import * as dotenv from 'dotenv';
import { createClient, AccountManager, ContractInvoker, NETWORKS } from '../index';
import { NetworkName } from '../types';

dotenv.config();

const program = new Command();

program
  .name('soroban-toolkit')
  .description('CLI for interacting with Soroban smart contracts on Stellar')
  .version('0.2.0');

// ─── account ─────────────────────────────────────────────────────────────────

const account = program.command('account').description('Manage Stellar accounts');

account
  .command('generate')
  .description('Generate a new random Stellar keypair')
  .option('--json', 'Output as JSON')
  .action((opts: { json?: boolean }) => {
    const client = createClient('testnet');
    const manager = new AccountManager(client);
    const kp = manager.generateKeypair();

    if (opts.json) {
      console.log(JSON.stringify(kp, null, 2));
      return;
    }

    console.log(chalk.green('\n✔ New keypair generated\n'));
    console.log(`  ${chalk.bold('Public key:')}  ${kp.publicKey}`);
    console.log(`  ${chalk.bold('Secret key:')}  ${chalk.red(kp.secretKey)}`);
    console.log(chalk.yellow('\n  ⚠  Never share or commit your secret key!\n'));
  });

account
  .command('fund <publicKey>')
  .description('Fund an account on Testnet using Friendbot')
  .action(async (publicKey: string) => {
    const spinner = ora('Requesting funds from Friendbot...').start();
    try {
      const client = createClient('testnet');
      const manager = new AccountManager(client);
      await manager.fundWithFriendbot(publicKey);
      spinner.succeed(chalk.green(`Account ${publicKey} funded on Testnet`));
    } catch (err) {
      spinner.fail(chalk.red(`Funding failed: ${(err as Error).message}`));
      process.exit(1);
    }
  });

account
  .command('balance <publicKey>')
  .description('Get the native XLM balance of an account')
  .option('-n, --network <network>', 'Network to use', 'testnet')
  .option('--json', 'Output as JSON')
  .action(async (publicKey: string, opts: { network: NetworkName; json?: boolean }) => {
    const spinner = ora('Fetching balance...').start();
    try {
      const client = createClient(opts.network);
      const manager = new AccountManager(client);
      const balance = await manager.getNativeBalance(publicKey);

      spinner.stop();

      if (opts.json) {
        console.log(JSON.stringify({ publicKey, balance, unit: 'XLM' }, null, 2));
      } else {
        console.log(`\n  Balance: ${chalk.cyan(balance + ' XLM')}\n`);
      }
    } catch (err) {
      spinner.fail(chalk.red(`Error: ${(err as Error).message}`));
      process.exit(1);
    }
  });

account
  .command('history <publicKey>')
  .description('List recent transactions for an account')
  .option('-n, --network <network>', 'Network to use', 'testnet')
  .option('-l, --limit <number>', 'Number of transactions to show', '10')
  .action(async (publicKey: string, opts: { network: NetworkName; limit: string }) => {
    const spinner = ora('Fetching transaction history...').start();
    try {
      const networkName = opts.network as NetworkName;
      const client = createClient(networkName);
      const manager = new AccountManager(client);
      const horizonUrl = NETWORKS[networkName].horizonUrl;
      const txns = await manager.getTransactionHistory(horizonUrl, publicKey, parseInt(opts.limit));

      spinner.stop();
      console.log(chalk.bold(`\n  Recent transactions for ${publicKey}:\n`));

      if (txns.length === 0) {
        console.log('  No transactions found.\n');
        return;
      }

      txns.forEach((tx, i) => {
        const status = tx.successful ? chalk.green('✔') : chalk.red('✘');
        console.log(`  ${i + 1}. ${status} ${tx.hash.slice(0, 12)}...  ${tx.created_at}`);
      });

      console.log();
    } catch (err) {
      spinner.fail(chalk.red(`Error: ${(err as Error).message}`));
      process.exit(1);
    }
  });

// ─── contract ────────────────────────────────────────────────────────────────

const contract = program.command('contract').description('Interact with Soroban contracts');

contract
  .command('simulate <contractId> <method>')
  .description('Simulate a contract call (read-only, no transaction submitted)')
  .requiredOption('-s, --source <publicKey>', 'Source account public key')
  .option('-n, --network <network>', 'Network to use', 'testnet')
  .action(async (contractId: string, method: string, opts: { source: string; network: NetworkName }) => {
    const spinner = ora(`Simulating ${method}() on ${contractId}...`).start();
    try {
      const client = createClient(opts.network);
      const invoker = new ContractInvoker(client);
      const result = await invoker.simulate({
        contractId,
        method,
        args: [],
        sourcePublicKey: opts.source,
      });

      spinner.succeed('Simulation complete');
      console.log('\nResult:\n', JSON.stringify(result, null, 2));
    } catch (err) {
      spinner.fail(chalk.red(`Simulation failed: ${(err as Error).message}`));
      process.exit(1);
    }
  });

// ─── network ─────────────────────────────────────────────────────────────────

program
  .command('networks')
  .description('List available Stellar networks and their endpoints')
  .action(() => {
    console.log(chalk.bold('\n  Available networks:\n'));
    for (const [name, config] of Object.entries(NETWORKS)) {
      console.log(`  ${chalk.cyan(name)}`);
      console.log(`    RPC:     ${config.rpcUrl}`);
      console.log(`    Horizon: ${config.horizonUrl}`);
      console.log();
    }
  });

program.parse(process.argv);
