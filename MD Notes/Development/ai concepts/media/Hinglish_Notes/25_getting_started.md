# Getting Started

## Quick Summary

Level 100 mein developers conversational AI ko prompts aur follow-up messages se guide karte hain.

## Detailed Notes (with analogies)

![Level 100 Conversational AI title slide](../018-get-start.png)

Screenshot title slide hai. Agle supplied lesson examples mein email drafting aur MERN debugging dikhte hain. Socho teammate ko ticket de rahe ho. Usko problem, zaroori background aur expected result ek saath bataoge.

### Conversation loop step by step

1. **Ask:** ek clear task do, jaise “cart quantity UI options compare karo.”
2. **Context:** project, existing behavior aur target user batao. Code task mein relevant file aur checked errors include karo.
3. **Format:** comparison table, minimal fix, ya short explanation maango.
4. **Read:** response mein kaunse claims code ya evidence se confirm hain, dekho.
5. **Follow up:** missing decision ho toh use ek short message mein specify karo. Example: original price sorting options available rehne chahiye.
6. **Verify:** code ho toh diff aur actual app behavior check karo. Draft ho toh facts, recipient aur tone check karo.

### Mini practice dialogue

**Tum:** “Cart ke number input aur plus/minus buttons compare karo.”  
**Follow-up:** “Har option ke do advantages aur do disadvantages do. Beginner ke liye recommendation explain karo.”  
**Review:** compare karo ki recommendation current app complexity aur user action se match karti hai.

Source ek title slide hai. Ye dialogue supplied later cart prompt se guided practice hai. Ise teammate ko specific assignment dene jaisa samjho.


### Real-life example — Apne first code-help conversation ko structure karna

React registration form submit ho raha hai par success message refresh se pehle visible nahi. Isko vague complaint se focused conversation mein convert karte hain.

1. Start with task: explain why success UI stale hai after successful request.
2. Stack and evidence share: React client, Express backend, request successful, no console error, relevant handler aur render conditions.
3. Expected output specify: cause explain, minimal change, no unrelated edit.
4. AI asks current handler or state details, toh relevant excerpt do and observed network response se cross-check karo.
5. Fix verify: submit once, immediate message, error case unchanged, no refresh needed. This completes one conversational loop.

First response useful hypothesis de sakta hai. Actual state transition inspect karke fix accept karo.

### Markdown diagram

```mermaid
flowchart TD
  N0["Describe symptom"] --> N1["Add code and evidence"] --> N2["Agree output"] --> N3["Follow up"] --> N4["Verify app"]
```

Plain-text flow: Describe symptom → Add code and evidence → Agree output → Follow up → Verify app.

## Code/Formula Breakdown

Practice flow: task batao → AI ka first response padho → jo detail missing hai woh add karo → final output review karo.

### Flow

`Task → context → expected output → response → focused follow-up → verify`


## Key Takeaways

- Prompt AI ko kaam batata hai.
- Follow-up message se response refine kar sakte ho.

**Course sources** [Screenshot 018-get-start](../018-get-start.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf)
