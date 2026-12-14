# Common Mistakes

## Quick Summary

Slide ke five mistakes yaad rakho. Inhe prompt bhejne aur output accept karne se pehle quick check ki tarah use kar sakte ho.

## Detailed Notes (with analogies)

![Five conversational AI mistakes from the lecture](../023-common-mistakes.png)

1. **Overloading:** ek prompt mein bahut saare tasks bhar dena. Kaam ko chhote steps mein do.
2. **Vague prompt:** stack, context ya constraints missing rehna. Relevant details add karo.
3. **Ignoring context limits:** lambi thread mein purani details available context se nikal sakti hain. Important decisions summarize karo.
4. **Code without review:** generated changes padhkar behavior aur tests check karo.
5. **Sharing secrets:** credentials, API keys ya proprietary code paste karna. Share karne se pehle sensitive values hatao aur sharing permissions check karo.

Socho teammate ko help ke liye ticket bhej rahe ho. Relevant files aur behavior do, phir returned diff review karo.

### Five mistakes ko symptom se connect karo

| Mistake | Symptom | Repair |
| --- | --- | --- |
| Overloading one prompt | Wishlist aur sorting saath mein maangne se diff bada | Ek task pick karo, phir verify aur next step |
| Vague prompt | Stack aur expected sort missing | Stack, current state, target behavior aur constraints do |
| Ignoring context limits | Long thread ka earlier decision miss ho jaata hai | Current decisions ka short recap do |
| Accepting code without review | Build passes but shipping threshold wrong | Diff read karo aur boundary cases test karo |
| Pasting secrets/credentials/proprietary code | Config value prompt mein share ho jaati hai | Sensitive values redact karo aur allowed relevant excerpt use karo |

### Apply it to sorting exercise

“Cart aur sorting improve karo” ka scope open hai. Pehle current sort locate karwao aur explanation maango. Agla prompt A to Z implementation ko existing options preserve karne ke saath define kare. Last prompt build, category check aur manual steps le. Is pattern mein prompt size, clarity aur verification ek hi exercise mein practice hote hain.


### Real-life example — Recovering an overloaded coding chat

A student asks “fix checkout, redesign cart, add login and wishlist” and attaches full repo including local config. Response proposes unrelated changes and misses shipping equality.

1. Remove secrets and use sanitized relevant excerpt. Share only code you can share.
2. Split into requests. First “inspect current shipping calculation and explain boundary behavior.” Later ask about actual change.
3. Provide specific expected values and preserve existing behavior. Keep rupees exercise and actual starter cents rule distinct.
4. Long thread recap: current file, current rule, expected tests, what is already confirmed. No need to repeat unrelated debate.
5. Generated change acceptance: read diff, run tests/build as relevant, manually verify workflow. Never treat verbal pass claim as sole evidence.

Five slide mistakes are preventable at different steps: safe input, focused scope, context carryover and independent review.

### Markdown diagram

```mermaid
flowchart TD
  N0["Redact input"] --> N1["Select one task"] --> N2["Supply evidence and constraints"] --> N3["Review proposed change"] --> N4["Run targeted checks"]
```

Plain-text flow: Redact input → Select one task → Supply evidence and constraints → Review proposed change → Run targeted checks.

## Code/Formula Breakdown

Review flow: targeted prompt → generated diff padho → relevant test/build → actual behavior check karo. Placeholder jaise `YOUR_API_KEY` example samjhane ke liye kaafi hai.

### Before sending and after receiving

Send se pehle task and context clear karo aur sensitive content remove karo. Response ke baad requested scope, observed behavior aur test output compare karo.


## Key Takeaways

- Clear scope aur concise context se AI ko direction milti hai.
- Generated output review karo aur sensitive data protect karo.

**Course sources** [Screenshot 023-common-mistakes](../023-common-mistakes.png)
