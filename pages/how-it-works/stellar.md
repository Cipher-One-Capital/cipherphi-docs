# Stellar and the contracts

CipherPhi runs on 2 smart contracts on Stellar: the pool and the policy.

## Why Stellar

- **USDC is native to Stellar.** Circle issues it there directly.
- **Fees are tiny**, and CipherPhi pays them, so a donor never needs XLM.
- **Transactions settle in about 5 seconds**, and every one is public.
- **Accounts can be sponsored.** CipherPhi pays the deposit that opens a donor's account.

## The pool contract

The pool receives every gift, splits it across the 8 categories, and holds each category's balance. It pays out only:

- to a recipient that governance approved after a public delay of at least 7 days
- with the signatures of 2 of the 3 approval signers
- up to what the category holds

It has no function that refunds a gift.

## The policy contract

The policy holds the rules the pool follows: the share of each category, and the zakat settings the calculator reads, such as the threshold metal and the rate. Only governance can change it.

## Checking it yourself

On a receipt or on the **Pool** tab, open **Check the system**. It lists the contracts, their code hashes and the 2 signer groups, each with a link to [Stellar Expert](https://stellar.expert/explorer/testnet). The code hashes rebuild from the published source code, so a reviewer can confirm that the pool runs the code it claims.

| What | Testnet address |
|---|---|
| Zakat pool | `CD62NFTTDSBS7JVCOOJMU2ANGV7UQME6ZFBVQQBHOPVSHELOAP5C3DMN` |
| Policy | `CBDFTJOZCMTV5U7YLSLXCZXO33QMUZVZFRNLHJJPTHHUWT5PDW2UXNAN` |
| Approval signers, 2 of 3 | `GCP4SHHS7A2JA4KH6S4V3UTEDI263Z34RHSF6TE63DUAMTVN2XYG2BMV` |
| Governance, 2 of 3 | `GCL2VCSOWEF6XUCBCD6TQ5URQAE3R4NAGRPEBZ7VGKPGMMQI6VM3PLXX` |

## Testnet

Everything runs on Stellar testnet today. The contracts are not audited yet, and every key is a test key. The move to Stellar's main network comes later, with the Foundation's terms for real donations.
