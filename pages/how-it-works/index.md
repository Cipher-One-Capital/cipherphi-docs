# How funds move

A gift goes into one pool on Stellar, is split across the 8 categories in the same moment, and leaves only as a payout that 2 of 3 Foundation signers approve. Every step is a public transaction that anyone can check.

## 1. A gift arrives

A donor gives USDC from their own wallet. CipherPhi pays the network fee, so all of the gift reaches the pool.

## 2. The pool splits it

In the same transaction, the pool divides the gift across [the 8 categories](/donors/categories). Each category gets the share that the policy contract holds. From then on, each category has its own balance.

No one can change how a past gift was split, and no one can take a gift back. The pool has no function that returns one.

## 3. A payout is approved

Money leaves a category only as a payout to an approved partner:

- **Governance** approves partners. A new partner waits at least 7 days in public before the approval takes effect.
- **2 of 3 approval signers** must sign each payout, in their own wallets. See [Signing a payout](/approvers/sign-a-payout).
- A payout can never be more than the category holds.

## 4. The partner delivers

The partner receives the USDC at its own address and delivers zakat to the people it serves. Donors see the payout on their [receipt](/donors/receipts) as **Delivered**, by category.

## Who holds which key

| Group | What it can do | How many must agree |
|---|---|---|
| Approval signers | Pay an approved partner from a category | 2 of 3 |
| Governance | Approve partners after a public delay, remove them, and change the policy | 2 of 3 |
| CipherPhi's server | Open donor accounts and pay network fees | It cannot move money out of the pool |

## What CipherPhi cannot do

- Move a gift out of the pool without 2 of 3 approval signers.
- Pay an address that governance did not approve.
- Refund a gift, or change how it was split.
- See who a donor is from the ledger. The ledger holds addresses and amounts, never names.
