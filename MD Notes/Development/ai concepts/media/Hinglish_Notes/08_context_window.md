# What is Context Window?

## Quick Summary

Context window model ki token limit hai jiske andar woh current request aur supplied conversation ko process karta hai.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka short concept recap hai.

Socho tumhari desk par kuch hi pages khul sakte hain. Jo pages desk par hain, unko ek saath refer kar sakte ho. Lambi conversation mein purani details available context se bahar ja sakti hain, isliye zaroori details current prompt mein short recap karna helpful hai.

### Window mein kya aa sakta hai?

Current instruction, supplied chat history, pasted error logs aur relevant code sab text context ka part ho sakte hain. Inka size tokens mein count hota hai. Long content ke saath available space ka pressure badhta hai. App ya model ke rules decide karte hain ki request mein kitni history bheji jaati hai aur response ke liye kitni capacity rehti hai.

### PromptShop example

Socho tum sorting par 30 messages ke baad bug report karte ho. Pehle agreed constraints, jaise “existing sort options keep karo” aur “category filter intact rakho,” discussion mein bahut upar hain. Current request mein unko short recap karne se important details ek saath available hoti hain.

### Long thread ko practical tareeke se manage karo

1. Abhi ka task ek sentence mein batao.
2. Open decision, expected behavior aur unchanged requirements list karo.
3. Relevant code snippet aur actual result do.
4. Purane unrelated logs aur duplicate code avoid karo.
5. Answer ke liye desired format specify karo.

Desk analogy mein current prompt, relevant pages aur answer ke liye space sab ek hi desk share karte hain.


## Code/Formula Breakdown

Prompt, supplied history aur relevant pasted text tokens lete hain. Response ke liye bhi token space chahiye, jiska exact budget model aur tool par depend karta hai.

### Token budget samajhne ka model

`Supplied instructions + history + code/logs + generated response` context capacity se related hote hain. Exact accounting tool/model par depend karti hai. Ek word hamesha ek token nahi hota.


## Key Takeaways

- Context window tokens mein count hoti hai.
- Lambi thread mein relevant details ko short aur current rakho.

**Course sources** [Screenshot 002](../002.png)
