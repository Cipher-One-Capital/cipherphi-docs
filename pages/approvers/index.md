# For approval signers

The pool has 3 approval signers from the Foundation. Each holds one key, in their own wallet. A payout leaves the pool only when 2 of the 3 sign it.

## Your role

You check each payout and sign it if it is right. You work at [admin.cipherphi.ch](https://admin.cipherphi.ch). Each signer has a seat with a name, such as Executive Director or Shariah authority.

A payout always:

- goes to a partner that governance approved after a public delay of at least 7 days
- comes from one category, and can never be more than that category holds
- pays USDC straight to the partner's address

You cannot pay anyone else, and no single signer can pay alone.

## What you need

- A Stellar wallet that holds your approval signer key, such as Varial (formerly Freighter), xBull, Albedo or Lobstr.
- On testnet, your key is a test key.

## Signing in

1. Open [admin.cipherphi.ch](https://admin.cipherphi.ch) and tap **Connect your wallet**.
2. Choose your wallet. It asks you to sign a one-time challenge. This proves you hold the key, and nothing moves.
3. The admin shows your seat at the top, for example "You sign for the Shariah authority seat".

![The admin sign-in](/images/admin-sign-in.png)

If the admin says **This wallet is not an approval signer of the pool**, connect the wallet that holds your signer key.

## Your key stays with you

The admin holds no key. Your wallet signs, and the server checks each signature against your key before it counts. The admin also shows you exactly what your wallet signs. See [Signing a payout](/approvers/sign-a-payout).
