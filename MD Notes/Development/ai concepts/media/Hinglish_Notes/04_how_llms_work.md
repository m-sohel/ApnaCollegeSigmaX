# How do LLMs work?

## Quick Summary

LLM input ko tokens mein process karta hai aur ek baar mein ek naya token generate karke response banata hai.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka concept walkthrough aur real-life application hai.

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


### Real-life example — Courier tracking reply ko token-by-token trace karo

A customer writes “My parcel status says out for delivery since yesterday.” Support prompt mein confirmed tracking status aur rule diya hai ki delivery time guarantee mat karo.

1. **Tokenizer** customer text, tracking note aur instructions ko token IDs banata hai. Split language aur tokenizer ke vocabulary rules par depend karega.
2. **Input processing** model ko yesterday aur out for delivery jaisi related information use karne deta hai. Supplied tracking note latest fact ka reference hai.
3. **Prediction** mein model agle token ke scores produce karta hai. Example continuation “Your parcel is still marked as out for delivery” ke har piece ko turn by turn add kiya ja sakta hai.
4. **Decoding** ke next step mein selected token output prefix ka part ho jaata hai. Early phrase change ho toh later continuation bhi change ho sakti hai.
5. **Stopping** end token ya configured output limit par ho sakti hai. Agar output midway cut ho, service ko incomplete answer handle karna hai.
6. **Validation** tracking metadata se claims compare kar sakti hai. Model ka generated tomorrow 10 AM original tracking source mein na ho toh reply se hatao.

Generation repeat hoti hai; aaj ka tracking lookup external app ka kaam hai. Model learned language use karke supplied status ko customer-friendly sentence bana sakta hai.

### Markdown diagram

```mermaid
flowchart TD
  N0["Text and tracking facts"] --> N1["Tokenizer gives IDs"] --> N2["Model scores next token"] --> N3["Selected token extends text"] --> N4["Repeat or stop"] --> N5["Decode and review"]
```

Plain-text flow: Text and tracking facts → Tokenizer gives IDs → Model scores next token → Selected token extends text → Repeat or stop → Decode and review.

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
