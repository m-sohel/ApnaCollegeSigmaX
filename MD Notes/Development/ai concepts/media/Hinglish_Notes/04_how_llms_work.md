# How do LLMs work?

## Quick Summary

LLM input ko tokens mein process karta hai aur ek baar mein ek naya token generate karke response banata hai.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka short concept recap hai.

Token word, word ka part, ya punctuation ho sakta hai. Socho sentence complete karte waqt tum pehle likhe words dekhte ho. Model bhi available tokens se agle token ki probabilities estimate karta hai.

### Step 1 — Tokenization

Model prompt ko token IDs ki sequence ke roop mein process karta hai. Token ek word, word ka tukda, punctuation ya text ka doosra chhota piece ho sakta hai. Exact split tokenizer par depend karta hai. Isliye kisi sentence mein words count karke exact token count assume karna reliable nahi hai.

### Step 2 — Context process karna

Pehle se diye gaye tokens input context bante hain. “The website launch was delayed because” ke baad kai completions ban sakte hain. Agar pehle context mein payment gateway testing diya ho, toh relevant completion us reason ko reflect kar sakta hai.

### Step 3 — Next token generate karna

Model possible next tokens ko scores deta hai. Selection ke baad chosen token response mein judta hai. Agle step ka context original input ke saath ab tak bana response bhi include karta hai. Ye cycle baar-baar hoti hai.

### Step 4 — Response complete hona

Generation kisi stopping condition par rukti hai. Output ko app readable text ke roop mein dikhata hai. Fluent response dekhkar bhi original requirement ke against facts, wording aur end result verify karo.

### Toy example

Imagine context mein “The launch moves from 10 December to” aata hai. Agar prompt ne revised date 20 December di ho, output us date ko complete kar sakta hai. “20”, “December” aur punctuation ka exact split tokenizer par depend karega. Yeh sequence process samjhane ka example hai.


## Code/Formula Breakdown

1. Prompt tokens mein badalta hai.
2. Model next token ke possible options score karta hai.
3. Selected token output mein judta hai.
4. Process repeat hota hai jab tak response complete ho.

| Stage | Kya badalta hai |
| --- | --- |
| Before generation | Prompt ke tokens input mein hain |
| First generation step | Pehla output token choose hota hai |
| Next step | Input ke saath previous output token bhi available hai |
| End | Generated tokens readable response ban jaate hain |

Useful distinction: ek token generate karna process ka ek step hai. Ek useful response ke liye aise kai steps lag sakte hain.


## Key Takeaways

- Text generation token by token hoti hai.
- Pehle se available tokens agle token ko influence karte hain.

**Course sources** [Screenshot 001](../001.png)
