#!/usr/bin/env node
'use strict';

const { Command } = require('commander');
const chalk = require('chalk');
const ora = require('ora');
const { createClient, AccountManager, NETWORKS } = require('../sdk');

const program = new Command();

program
  .name('soroban-toolkit')
  .description('CLI for interacting with Soroban smart contracts on Stellar')
  .version('0.1.0');

// ─── account commands ────────────────────────────────────────────────────────

const account = program.command('account').description('Manage Stellar accounts');

account
  .command('generate')
  .description('Generate a new random Stellar keypair')
  .action(() => {
    const client = createClient('testnet');
    const manager = new AccountManager(client);
    const { publicKey, secretKey } = manager.generateKeypair();
    console.log(chalk.green('\n✔ New keypair generated\n'));
    console.log(`  ${chalk.bold('Public key:')}  ${publicKey}`);
    console.log(`  ${chalk.bold('Secret key:')}  ${chalk.red(secretKey)}`);
    console.log(chalk.yellow('\n  ⚠  Never share or commit your secret key!\n'));
  });

account
  .command('fund <publicKey>')
  .description('Fund an account on testnet using Friendbot')
  .action(async (publicKey) => {
    const spinner = ora('Funding account via Friendbot...').start();
    try {
      const client = createClient('testnet');
      const manager = new AccountManager(client);
      await manager.fundWithFriendbot(publicKey);
      spinner.succeed(chalk.green(`Account ${publicKey} funded on testnet`));
    } catch (err) {
      spinner.fail(chalk.red(`Funding failed: ${err.message}`));
      process.exit(1);
    }
  });

account
  .command('balance <publicKey>')
  .description('Check the XLM balance of an account')
  .option('-n, --network <network>', 'Network to use', 'testnet')
  .action(async (publicKey, opts) => {
    const spinner = ora('Fetching balance...').start();
    try {
      const client = createClient(opts.network);
      const manager = new AccountManager(client);
      const balance = await manager.getBalance(publicKey);
      spinner.succeed(`Balance: ${chalk.cyan(balance + ' XLM')}`);
    } catch (err) {
      spinner.fail(chalk.red(`Error: ${err.message}`));
      process.exit(1);
    }
  });

// ─── contract commands ───────────────────────────────────────────────────────

const contract = program.command('contract').description('Interact with Soroban contracts');

contract
  .command('simulate <contractId> <method>')
  .description('Simulate a contract call (read-only, no transaction submitted)')
  .requiredOption('-s, --source <publicKey>', 'Source account public key')
  .option('-n, --network <network>', 'Network to use', 'testnet')
  .action(async (contractId, method, opts) => {
    const spinner = ora(`Simulating ${method} on ${contractId}...`).start();
    try {
      const { ContractInvoker } = require('../sdk/invoker');
      const client = createClient(opts.network);
      const invoker = new ContractInvoker(client);
      const result = await invoker.simulate({
        contractId,
        method,
        args: [],
        sourcePublicKey: opts.source,
      });
      spinner.succeed('Simulation complete');
      console.log('\nResult:', JSON.stringify(result, null, 2));
    } catch (err) {
      spinner.fail(chalk.red(`Simulation failed: ${err.message}`));
      process.exit(1);
    }
  });

// ─── network commands ─────────────────────────────────────────────────────────

program
  .command('networks')
  .description('List available networks and their RPC endpoints')
  .action(() => {
    console.log(chalk.bold('\nAvailable networks:\n'));
    for (const [name, config] of Object.entries(NETWORKS)) {
      console.log(`  ${chalk.cyan(name)}`);
      console.log(`    RPC:     ${config.rpcUrl}`);
      console.log(`    Horizon: ${config.horizonUrl}\n`);
    }
  });

program.parse(process.argv);
