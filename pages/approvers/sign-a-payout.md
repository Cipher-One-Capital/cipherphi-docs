# Signing a payout

A payout is drafted, signed by 2 of the 3 signers in their own wallets, then submitted. Any signer can draft, and any signer can submit once 2 have signed.

The pictures on this page show example data.

## Drafting a payout

1. On the **Payouts** tab, tap **New payout**.
2. Choose **To**: the approved partner.
3. Choose **From**: the category it is paid from. The line under the amount shows what that category holds.
4. Enter the **Amount in USDC**. It cannot be more than the category holds.
5. Tap **Draft it**.

![Drafting a new payout](/images/admin-draft.png)

A draft moves nothing. It waits for 2 of 3 signatures.

## Checking what you sign

Each draft shows the 3 seats and who has signed. Before you sign, the draft lists exactly what your wallet will sign. These lines are read from the draft itself, not from the form.

| Line | Check that |
|---|---|
| Contract | It is the pool |
| Function | It is `distribute`, a payout |
| Recipient | The partner and address are right |
| Asset | USDC, testnet |
| Amount | The amount is right |
| Category | The category is right |

![A draft waiting for signatures](/images/admin-waiting.png)

## Signing

Tap **Sign in your wallet**, check the request in your wallet, and approve it. The draft then says "You signed. It needs one more signer." Once 2 have signed, the third seat shows **Not needed**.

## Submitting

When 2 of 3 have signed, the draft shows **Submit the payout**. Any signer can tap it. The payout goes to Stellar, and the draft shows **Paid on Stellar** with a link to the transaction.

![A draft with 2 of 3 signatures, ready to submit](/images/admin-ready.png)

![A payout paid on Stellar](/images/admin-sent.png)

## Expiry

A draft expires about 24 hours after it is made. The draft shows the ledger it expires at. An expired draft cannot be paid. Tap **Draft it again** to make a new one, and sign it again.

![An expired draft](/images/admin-expired.png)

## If a payout is refused

The draft says why, and offers the one step that can follow, such as **Sign again** or **Submit again**.

| Message | What to do |
|---|---|
| No USDC trustline at the recipient | Ask the partner to add the USDC trustline, then tap **Submit again**. The signatures stay valid until the draft expires. |
| A signer key was removed after signing | The signer group changed. Tap **Sign again**. |
| Recipient removed after signing | Nothing can be paid to this address. A removal is final. |
| Stellar refused the payout | The draft says why. Tap **Submit again** once it is fixed. |

When a payout is refused, nothing leaves the pool.
