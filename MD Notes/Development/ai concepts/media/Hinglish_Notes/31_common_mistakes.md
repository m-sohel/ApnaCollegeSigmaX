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


## Code/Formula Breakdown

Review flow: targeted prompt → generated diff padho → relevant test/build → actual behavior check karo. Placeholder jaise `YOUR_API_KEY` example samjhane ke liye kaafi hai.

### Before sending and after receiving

Send se pehle task and context clear karo aur sensitive content remove karo. Response ke baad requested scope, observed behavior aur test output compare karo.


## Key Takeaways

- Clear scope aur concise context se AI ko direction milti hai.
- Generated output review karo aur sensitive data protect karo.

**Course sources** [Screenshot 023-common-mistakes](../023-common-mistakes.png)
