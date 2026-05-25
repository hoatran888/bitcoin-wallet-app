import * as bip39       from 'bip39';
import { BIP32Factory } from 'bip32';
import * as ecc         from '@bitcoinerlab/secp256k1';
import * as bitcoin     from 'bitcoinjs-lib';
import { Buffer }       from 'buffer';

if (typeof window !== 'undefined' && !window.Buffer) window.Buffer = Buffer;

bitcoin.initEccLib(ecc);
const bip32 = BIP32Factory(ecc);

// BIP84: native SegWit (bc1q... addresses, lowest fees)
const DEFAULT_PATH = "m/84'/0'/0'/0/0";

export function generateWallet(wordCount = 12) {
  const strength = wordCount === 24 ? 256 : 128;
  const mnemonic = bip39.generateMnemonic(strength);
  return deriveFromMnemonic(mnemonic);
}

export function deriveFromMnemonic(mnemonic, path = DEFAULT_PATH) {
  if (!bip39.validateMnemonic(mnemonic)) {
    throw new Error('Invalid mnemonic phrase');
  }
  const seed  = bip39.mnemonicToSeedSync(mnemonic);
  const root  = bip32.fromSeed(seed);
  const child = root.derivePath(path);

  const { address } = bitcoin.payments.p2wpkh({ pubkey: child.publicKey });

  return {
    mnemonic,
    address,
    privateKey: child.toWIF(),
    publicKey:  Buffer.from(child.publicKey).toString('hex'),
    path,
  };
}

export function validateMnemonic(mnemonic) {
  return bip39.validateMnemonic(mnemonic.trim().toLowerCase());
}

export function validateAddress(address) {
  try {
    bitcoin.address.toOutputScript(address);
    return true;
  } catch {
    return false;
  }
}

export const BIP39_WORDLIST = bip39.wordlists.english;
