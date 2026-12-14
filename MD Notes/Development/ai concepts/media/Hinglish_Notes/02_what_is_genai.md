# What is GenAI?

## Quick Summary

Generative AI, ya GenAI, input ke basis par text, image ya code jaisa output bana sakta hai.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka short concept recap hai.

Prompt mein tum batate ho ki kya chahiye. Model training ke dauran seekhe patterns use karke response generate karta hai. Socho tum kisi dost ko email ke liye brief dete ho aur woh ek draft bana deta hai.

### Generate karne ka concrete matlab

Agar tum input dete ho, “Website launch delay ka email likho,” model sentences jodkar ek draft bana sakta hai. Subject aur body ki wording model generate karta hai. Agar dates aur reason prompt mein absent hain, output generic ho sakta hai. Course ke later email demo mein isi wajah se placeholders aaye the.

### Same example ko do rounds mein dekho

1. **Pehla prompt:** “Write an email about the project delay.” Model ko kaam pata hai. Recipient, actual delay, reason aur revised deadline abhi unknown hain. Ek reusable template plausible output hai.
2. **Doosra prompt:** Mr. Sharma, original date 10 December, revised date 20 December, payment gateway security testing aur polite tone do. Ab model subject aur body mein in concrete details ka use kar sakta hai.
3. **Review:** dekho kya email mein sahi date, reason aur next step hai. Wording achhi lagne par bhi given facts check karo.

Model training se patterns seekhta hai. Current prompt mein tum jo specific facts dete ho, woh draft ke liye current context ban jaate hain. Dono milkar explain karte hain ki same model se alag prompts par alag output kyun aata hai.

### Analogy

Ek dost ko email ka format aata hai. Tum “delay ka email” bologe toh woh ek basic draft bana dega. Usko client aur dates pata hongi toh woh actual situation ke hisaab se draft karega. GenAI ke saath prompt detail ka role isi tarah socho.


## Code/Formula Breakdown

Example flow: prompt mein email ka brief do → model ek draft generate kare → draft padhkar facts aur tone check karo.

### Example ka breakdown

| Input mein kya hai | Output mein kya check karo |
| --- | --- |
| Sirf task | General draft aur missing information ke placeholders |
| Task + dates + reason | Dates sahi direction mein hain aur reason supplied facts se match karta hai |
| Tone + word limit | Wording polite hai aur output required length mein hai |

Title screenshot se GenAI section ka place confirm hota hai. Email exercise ka complete version [Prompt like a Pro](26_prompt_like_a_pro.md) mein hai.


## Key Takeaways

- GenAI output generate karta hai.
- Prompt model ko task samjhata hai.

**Course sources** [Screenshot 001](../001.png)
