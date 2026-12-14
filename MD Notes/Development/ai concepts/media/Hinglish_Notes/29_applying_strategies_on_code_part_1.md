# Applying Strategies on Code (Part 1)

## Quick Summary

Screenshot mein PromptShop ka wishlist demo, test/build status aur cart quantity comparison prompt dikhte hain.

## Detailed Notes (with analogies)

![PromptShop wishlist and cart quantity demonstration](../022-applying-strategies-on-code-2%20parts.png)

1. **Wishlist:** product ka heart click karke favorite karo. Header se Wishlist view kholo. Refresh karke browser storage verify karo. Bag mein add karne ke baad favorite saved rehta hai. Empty-state message aur mobile spacing bhi demo result mein listed hain.
2. **Demo ka status:** pehle four existing tests aur targeted wishlist logic checks pass report hue. Vite unavailable hone se build blocked tha aur browser behavior verify nahi hua tha. `Run the app to show me the changes` ke baad existing dependencies install hui, build pass report hua aur web preview mein eight sample products available the.
3. **Pros & Cons:** screenshot ke end mein cart quantity ke liye number input vs plus/minus buttons compare karne ka prompt dikh raha hai. Number input mein quantity seedha type kar sakte ho. Buttons mein one-at-a-time changes clear hote hain.

Wishlist ko bookmark samjho. Item pasand aaya toh save kar lo aur baad mein Wishlist se dobara dekho.

### Wishlist transcript ko order mein padho

1. Visible checklist mein header se Wishlist view open hota hai. Favorites browser storage mein persist hote hain. Adding to bag keeps favorites saved. Empty-state messaging aur mobile spacing report mein included hain.
2. React explanation mein useState favorites store karta hai. useEffect unke change par save karta hai. Updater callback latest list leta hai. Spread syntax existing list copy karke naya product ID end mein jodti hai.
3. Initial report: four existing tests aur targeted wishlist logic checks pass; Vite installed nahi tha, build pending aur browser unverified; new packages add nahi hue.
4. User message “Run the app to show me the changes.”
5. Later report: app browser mein running/opened, eight sample products available, existing dependencies install hui, build pass aur web preview card available.
6. Next visible prompt number input versus plus/minus buttons compare karne ki request hai. PDF har option ke do pros aur do cons aur beginner recommendation maangti hai.

### Browser acceptance practice

Product heart click karo, header se Wishlist kholo aur item confirm karo. Refresh karo aur same favorite dobara visible dekho. Favorite ko bag mein add karke Wishlist dobara check karo. Empty state aur narrow viewport spacing bhi demo checklist ka part hain.

Bookmark aur shopping bag ko alag boxes samjho. Same product dono mein ho sakta hai. Bag action favorite list ko khud clear nahi karta.


### Real-life example — Bookmarked product regression check

Customer favorites mug, buys it later and comes back the next morning. Demo wishlist should still show favorite after bag action and refresh.

1. Initial state: show inactive heart. Clicking heart update function current list reads and produces a new array with selected ID if add action is chosen.
2. UI may show desired state immediately. Persistence effect saves wishlist, which browser same storage context can read after reload.
3. Navbar toggles to Wishlist. Item still visible after bag addition, because cart behavior and wishlist behavior have distinct UI purposes.
4. Empty and mobile views verify separately. Empty list may show a message; narrow screen should leave actions usable.
5. Separate reports: unit checks pass, build initially blocked on missing Vite, later dependencies installed and preview opens. Browser manual replay gives additional user-facing confidence.

Annotated screenshot snippets show syntax pattern, while starter repo files describe the baseline. Demo status and actual current working copy should be read on their own evidence.

### Markdown diagram

```mermaid
flowchart TD
  N0["Favorite heart"] --> N1["React state callback"] --> N2["Wishlist UI updated"] --> N3["Browser storage saved"] --> N4["Reload"] --> N5["Wishlist restored"]
```

Plain-text flow: Favorite heart → React state callback → Wishlist UI updated → Browser storage saved → Reload → Wishlist restored.

## Code/Formula Breakdown

Screenshot mein `useState` favorites rakhta hai, `useEffect` favorites change hone par save karta hai, `setWishlist(previous => ...)` latest state se update karta hai aur `[...previous, id]` list copy karke ID add karta hai. Neeche visible syntax ko ek line mein joda hai. `id` selected product ki ID hai.

```js
setWishlist(previous => [...previous, id]); // Latest wishlist copy karo aur selected product ID jodo.
```

Screen demo wishlist build dikhata hai. Downloadable `App.jsx` starter version mein cart persistence aur catalog ka baseline milta hai.

### Inline syntax ko manually trace karo

If previous array mein mug ID hai aur current selected ID notebook hai, spread expression next array mein mug aur notebook dono rakhegi. Callback ka naam previous humein batata hai ki update latest state se calculate ho raha hai.


## Key Takeaways

- Demo ke acceptance checks ko user actions mein likho.
- Tests, build aur browser check ke results alag-alag read karo.

**Course sources** [Screenshot 022-applying-strategies-on-code-2 parts](../022-applying-strategies-on-code-2%20parts.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf) · [client/src/App.jsx](../docs/promptshop-code-conversational-ai-lecture/client/src/App.jsx)
