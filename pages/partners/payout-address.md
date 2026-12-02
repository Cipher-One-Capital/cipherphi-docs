# Your payout address

Your payout address is the Stellar address the pool pays. The pool can pay it only when 2 things are true: the address holds a USDC trustline, and it is an approved recipient.

## Checking your address

1. Open [partners.cipherphi.ch](https://partners.cipherphi.ch).
2. Paste your address into **Stellar address** and tap **Check**.
3. Read the 2 lines under **Payout address**.

| Line | Green means | If not |
|---|---|---|
| USDC trustline | **Ready**: the address can hold USDC | **Missing**: add the trustline, see below |
| Approved recipient | **Approved**: the pool can pay this address | See the states below |

When both are green, the page says **Ready for a payout**.

## Adding the USDC trustline

A trustline tells Stellar that your address accepts USDC. Add it in the wallet that holds the address: look for "add asset" or "add trustline", and choose USDC from Circle. Adding a trustline needs a little XLM in the account for Stellar's deposit. On testnet, Stellar's friendbot can give test XLM.

## Approval states

| State | Meaning |
|---|---|
| Approved | The pool can pay this address. |
| Not on the list | The address is not approved. [Contact the Foundation](https://zakat.ch/what-we-do/contact/) first. |
| Waiting | Governance proposed the address. The page shows a **Public delay** timeline with the date it can take effect, at least 7 days after the proposal. |
| Removed | The pool refuses every payout to this address. A removal is final. |

![The partner check for an address that is not approved](/images/partners-not-approved.png)

## Changing your address

Only the Foundation's governance group can approve a new address, with the same public delay of at least 7 days. [Contact the Foundation](https://zakat.ch/what-we-do/contact/) to ask. Add the USDC trustline to the new address before it is approved.
