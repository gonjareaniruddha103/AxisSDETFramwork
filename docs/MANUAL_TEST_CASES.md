# SauceDemo checkout manual test cases

| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| MAN_001 | Successful checkout | Logged in; cart has 2 products | Cart > Checkout > enter details > Continue > Finish | Aniruddha/Gonjare/400083 | Order confirmation appears | High |
| MAN_002 | Empty first name | Cart has product | Checkout; leave first name blank; Continue | Last/ZIP valid | Required first-name validation appears | High |
| MAN_003 | Empty last name | Cart has product | Checkout; leave last name blank; Continue | First/ZIP valid | Required last-name validation appears | High |
| MAN_004 | Empty postal code | Cart has product | Checkout; leave ZIP blank; Continue | First/Last valid | Required postal-code validation appears | High |
| MAN_005 | All customer fields blank | Cart has product | Checkout; submit empty form | Blank values | Required field validation appears; cannot proceed | High |
| MAN_006 | Cart has one item | Logged in | Add one product; open cart | Backpack | Correct item and quantity shown | High |
| MAN_007 | Cart has multiple items | Logged in | Add 3 products; open cart | 3 products | All selected products appear exactly once | High |
| MAN_008 | Remove item from cart | Cart has 2 items | Remove one item | Backpack | Removed item disappears and badge decrements | High |
| MAN_009 | Cancel checkout | Cart has item | Open checkout; choose Cancel/back | N/A | Returns to cart/inventory without order | Medium |
| MAN_010 | Verify item subtotal | Cart has 2 items | Continue to overview | Known prices | Item total equals sum of prices; tax/total separate | High |
| MAN_011 | Boundary postal code | Cart has item | Enter short, long and alphanumeric ZIP values | 1 char / 20 chars / ABC123 | No crash or silent data corruption; validation follows product rules | Medium |
| MAN_012 | Refresh checkout | Cart has item | Enter details; refresh | Valid details | Stable state or safe redirect | Medium |
| MAN_013 | Back navigation | Overview visible | Back to Cart | N/A | Cart contents remain consistent | Medium |
| MAN_014 | Double-click Finish | Overview visible | Click Finish rapidly twice | N/A | No duplicate order | High |

## Exploratory investigation: incorrect cart badge after removal
1. Reproduce with 1, 2, 3+ products; remove first/middle/last; repeat quickly and with refresh/back navigation.
2. Compare badge count with visible cart rows and add/remove button states. Record browser, build, account and timestamps.
3. Consider duplicate click handlers, stale client state, async race, incorrect selector, cached state, API response ordering or backend persistence.
4. Inspect DOM and browser console; inspect network requests/responses; compare server-side cart state if exposed; compare another browser/session.
5. Collect screen recording, screenshots, console logs, HAR/network details, steps and test data.

## Sample defect
**Title:** Cart badge does not decrement after removing a product  
**Environment:** QA, Chrome, desktop  
**Preconditions:** User logged in; two products added  
**Steps:** Open cart; remove one product; observe header badge  
**Expected:** Badge decrements from 2 to 1 and one row remains  
**Actual:** Badge continues to display 2 while only one row remains  
**Severity/Priority:** Major / High  
**Evidence:** Before/after screenshots, recording, console and network logs.
