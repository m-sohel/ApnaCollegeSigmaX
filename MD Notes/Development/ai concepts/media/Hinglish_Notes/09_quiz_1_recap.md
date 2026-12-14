# Quiz 1 — Test your Understanding

## Quick Summary

GenAI, LLMs, Transformer, parameters aur context window ko recall karo.

## Detailed Notes (with analogies)

Source mein quiz ka title dikh raha hai. Ye revision ke liye self-check hai.

Ise whiteboard practice samjho. Pehle apne words mein batao ki LLM response kaise banata hai. Phir attention ka kaam explain karo.

### Self-check pehle khud try karo

1. **Email draft generate karna kis concept ka example hai?** GenAI ka. Model prompt se naya output banata hai.
2. **LLM ka full form?** Large Language Model. Text related tasks is module ka focus hain.
3. **Model output generate karte waqt kaunsi unit process karta hai?** Token. Text words aur unke pieces mein tokenize ho sakta hai.
4. **“Server sent response” mein token order kyun useful hai?** Order se sentence ka meaning samajhne mein help milti hai.
5. **Attention se kya milta hai?** Relevant positions ka context combine karne ka mechanism.
6. **Training mein kya learn hota hai?** Model parameters.
7. **Purani discussion current response mein miss ho to kaunsa concept relevant hai?** Context window aur app ki history handling.

Ise viva jaisa try karo. Answer dekhne se pehle ek small example bol do.


### Real-life example — Helpdesk scenario se viva revision

College event assistant ko yesterday ka registration notice diya gaya. Aaj office updated schedule release karta hai. Same question par latest date use karwana hai.

1. Identify the task: current notice se response draft karna GenAI output hai.
2. Language model text input handle karta hai. The target is a short reply, so expected format specify karo.
3. New notice context mein add karo. Har updated notice ke liye model parameters change karna necessary nahi hota.
4. Agar latest date miss ho, context window aur actual supplied message inspect karo. Old date conflicting ho toh authority aur timestamp clear karo.
5. Transformer attention notice aur question ke parts combine kar sakti hai. Verification mein generated date ko latest notice se directly compare karo.
6. Try this without reading: context window double hone par learned parameter count badhega? Ye separate model properties hain.

Self-check ka strongest answer har term ko actual step se connect karta hai. Definitions ke saath one example bolkar practice karo.

### Markdown diagram

```mermaid
flowchart TD
  N0["User question"] --> N1["Find latest notice"] --> N2["Fit input context"] --> N3["Draft answer"] --> N4["Verify the exact date"]
```

Plain-text flow: User question → Find latest notice → Fit input context → Draft answer → Verify the exact date.

## Code/Formula Breakdown

- **Output ki unit?** Token.
- **Training mein kya adjust hota hai?** Model parameters.
- **Current text kitna fit hota hai?** Context window us limit ko describe karti hai.

### One-minute trace

`Prompt → tokens → relevant context process → next token generation → output review`

Is trace ke side par do labels lagao. Parameters model ko computation karne mein help karte hain. Context window decide karti hai ki current input/output ke kitne tokens fit hote hain.


## Key Takeaways

- Attention related context use karne mein help karta hai.
- Parameters aur context window ka difference apne words mein bata pao.

**Course sources** [Screenshot 002](../002.png)
