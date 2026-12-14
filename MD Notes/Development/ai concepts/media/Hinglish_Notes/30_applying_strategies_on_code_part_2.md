# Applying Strategies on Code (Part 2)

## Quick Summary

Part 2 ka title sidebar mein hai. Visible demo Part 1 ka hai, isliye yahan lecture PDF ke remaining code exercises ka recap hai.

## Detailed Notes (with analogies)

1. **Prompt Chaining:** pehle current product sorting ka location aur working max five sentences mein samjho, changes ke bina. Phir existing options ke saath `Name: A to Z` add karwao, `localeCompare` use karo aur changed lines explain karwao. Aakhir mein category filter ke saath check karo, build run karo aur manual testing ke three simple steps maango.
2. **Chain of Thought** (PDF label), shipping bug exercise. Current condition aur exact bug line explain karwao, fix dikhao, ₹498/₹499/₹500 verify karo aur tests run karwao. Ise boundary par gate check karna samjho: threshold par khada order bhi eligible hai.
3. **Tree of Thought** (PDF label), Clear cart ke three options. Immediately clear karo, `window.confirm` se confirm karo, ya clear karke kuch seconds ka Undo do. Ease, accidental clicks aur beginner fit compare karo. Is stage par decision lo.
4. **Few Shot Prompting:** whole non-negative rupee subtotal lekar `getShippingMessage(subtotal)` export karo. PDF ka example file `client/src/utils.js` hai. UI wiring baad mein hogi.

### Prompt Chaining — sorting in three clear requests

First prompt current sorting locate karwata hai aur max five sentences mein explanation maangta hai. Code change hold karo. Second prompt `Name: A to Z` add karwata hai, existing options keep karta hai, JavaScript `localeCompare` use karta hai aur changed lines explain karwata hai. Third prompt alphabetical sort category filter ke saath check karwata hai, build run karwata hai aur three manual checks maangta hai. Example manual steps: alphabetical option select karo, category narrow karke names ka order check karo, price sort pe switch karke old option check karo.

### Chain of Thought (PDF label) — shipping

Current function shipping decision kaise leta hai? Bug wali exact line kaunsi hai aur kyun? Fixed condition kya hai? ₹498, ₹499 aur ₹500 par outputs kya hain? Existing tests run karke status report karo. Agar example condition `subtotal > 499` ho, equality exclude ho jaati hai. `subtotal >= 499` exact threshold ko include karti hai.

### Tree of Thought (PDF label) — Clear cart

| Approach | Flow | Ease and accidental click |
| --- | --- | --- |
| Immediately clear | Click par cart empty | Simple; accidental click ka recovery step is flow mein nahi hai. |
| Confirmation | `window.confirm` se user confirm/cancel kare | Small change; cancel se cart intact rehta hai. |
| Clear + Undo | Cart empty karke short time ke liye Undo | Prior state aur timeout manage karna padta hai; accidental click recover ho sakta hai. |

Prompt options ka behavior, ease, accidental click protection aur beginner recommendation maangta hai. Comparison finish hone par decision liya jaata hai.

### Few Shot — message function

Empty cart case pehle check karo. Payment threshold case second. Baaki whole non-negative subtotals paid shipping message return karte hain. Function client utility se export ho, UI connection exercise mein abhi requested nahi hai.


## Code/Formula Breakdown

Shipping exercise rule **₹499 ya zyada → free**, warna **₹40**. Is exercise mein threshold check `subtotal >= 499` hai. Starter repo ke actual cents rule ko [Code used in Lecture](34_code_used_in_lecture.md) mein dekho.

| Subtotal | Shipping exercise |
| --- | --- |
| ₹498 | ₹40 |
| ₹499 | ₹0 |
| ₹500 | ₹0 |

Few-shot examples ke exact messages

| Call | Message |
| --- | --- |
| `getShippingMessage(0)` | `Your cart is empty.` |
| `getShippingMessage(300)` | `Shipping costs ₹40.` |
| `getShippingMessage(499)` | `You qualify for free shipping.` |
| `getShippingMessage(800)` | `You qualify for free shipping.` |

Ye example implementation PDF ke inputs aur outputs ko follow karti hai.

```js
export function getShippingMessage(subtotal) { // Whole rupees mein subtotal lo aur function export karo.
  if (subtotal === 0) return 'Your cart is empty.'; // Empty cart ka message pehle return karo.
  if (subtotal >= 499) return 'You qualify for free shipping.'; // Threshold aur uske upar free shipping dikhayo.
  return 'Shipping costs ₹40.'; // Baaki non-empty carts par paid shipping dikhayo.
} // Function yahan khatam hota hai.
```

### Comparator aur boundary

`a.name.localeCompare(b.name)` ka negative result a ko pehle, positive result b ko pehle rakhta hai. Zero means equal comparison. Existing category filter se jo products bache, unka order check karo. Shipping rule mein ₹498 paid, ₹499 free aur ₹500 free exercise boundary table se verify karo.


## Key Takeaways

- Chaining mein inspect, implement aur verify ko chhote prompts mein rakho.
- Boundary tests aur few-shot examples rule ko clear banate hain.

**Course sources** [Screenshot 005](../005.png) · [Screenshot 022-applying-strategies-on-code-2 parts](../022-applying-strategies-on-code-2%20parts.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf) · [server/utils/checkout.js](../docs/promptshop-code-conversational-ai-lecture/server/utils/checkout.js)
