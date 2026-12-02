# How payouts reach you

A payout is a transfer of USDC from one category of the pool to your address. It happens only when 2 of the Foundation's 3 approval signers sign it.

## What happens

1. A Foundation signer drafts the payout: your address, the category it is paid from, and the amount.
2. A second signer checks and signs it. 2 of 3 signatures are needed.
3. One of them submits it to Stellar. The USDC arrives at your address in the same transaction.

When the payout is submitted, the pool refuses it if your address is not approved, and Stellar refuses it if the address has no USDC trustline. Either way, nothing leaves the pool.

## What you receive

- USDC, straight to your Stellar address. Nothing is held in between.
- One category per payout. If the Foundation pays you from 2 categories, that is 2 payouts.
- The amount can never be more than the category holds.

## What others can see

Every payout is public on Stellar. Donors see it on their receipts as **Delivered**, with the category it was paid from. Each category's page lists its payouts under **Paid from here**, with your address.

## Testnet

On testnet, payouts are in test USDC, which has no value.
