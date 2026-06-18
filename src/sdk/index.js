'use strict';

const { SorobanClient } = require('./client');
const { ContractInvoker } = require('./invoker');
const { AccountManager } = require('./account');
const { NetworkConfig, NETWORKS } = require('../utils/networks');

/**
 * soroban-toolkit
 * A developer SDK for interacting with Soroban smart contracts on Stellar
 */

module.exports = {
  SorobanClient,
  ContractInvoker,
  AccountManager,
  NetworkConfig,
  NETWORKS,

  /**
   * Quick-start helper — creates a ready-to-use client for a given network
   * @param {'testnet'|'mainnet'|'futurenet'} network
   * @param {string} [secretKey] - optional signer secret key
   * @returns {SorobanClient}
   */
  createClient(network = 'testnet', secretKey = null) {
    const config = NetworkConfig.get(network);
    return new SorobanClient(config, secretKey);
  },
};
