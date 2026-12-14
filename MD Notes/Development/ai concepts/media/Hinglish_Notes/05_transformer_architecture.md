# What is Transformer Architecture?

## Quick Summary

Transformer ek model architecture hai jisme attention tokens ke beech relevant relationships pakadne mein help karta hai.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka concept walkthrough aur real-life application hai.

Socho notes revise karte waqt tum current question se related lines highlight karte ho. Attention bhi kisi token ko process karte waqt related tokens ko zyada weight de sakta hai. Sentence mein word order ki information bhi important hoti hai.

### Attention ko sentence se samjho

“Riya ne laptop bag mein rakha kyunki woh travel kar rahi thi.” Jab tum “woh” padte ho, tum earlier words mein dekhte ho ki sentence kis person ki baat kar raha hai. Token ko process karte waqt attention relevant positions se information combine kar sakta hai. Importance har token aur current context ke hisaab se badal sakti hai.

### Token context-aware kaise banta hai?

1. Sentence token sequence ban jaata hai.
2. Model ko token ki numerical representation aur uski position ki information milti hai.
3. Attention related token positions ko score karke useful context combine karta hai.
4. Transformer layers ye updated token representations process karti hain.
5. Language generation mein model current context se agla token score kar sakta hai.

Word order ka role simple example se dekh lo. “Server sent response” aur “Response sent server” mein same words hain, par order alag hone se meaning badal jaata hai.

### Analogy

Notebook mein ek heading ke niche terms scattered hain. Jab koi term samajhni ho, tum relevant definition aur example ko saath dekhte ho. Attention isi tarah context se information select aur combine karne ka intuition deta hai.


### Real-life example — Travel itinerary mein word relationships

Itinerary note hai “The bus to Jaipur leaves after the train to Delhi arrives.” App ko batana hai kaunsa vehicle Jaipur jaata hai aur dependency kya hai. Same city words dikhne ke bawajood ordering aur neighboring context matter karte hain.

1. Embeddings input token IDs ko vectors banati hain. Position information se sequencing available hoti hai.
2. Self-attention mein current position ka Query doosri positions ke Keys se compare hota hai. Result scores indicate karte hain ki kis position ki Value kitni mix hogi.
3. “Jaipur” ke context mein “bus” aur “Delhi” ke context mein “train” connect karne se roles clear ho sakte hain. Diagram learning intuition hai, kisi real model ki measured attention map nahi.
4. Multi-head attention multiple projections ke through relations explore kar sakta hai. Ek projection timing context useful pakad sakti hai aur doosri entity context. Har head ka fixed human-readable job assume karne ki zaroorat nahi.
5. Feed-forward parts representations par aur computation karte hain. Residual paths intermediate information pass karne mein help karte hain.
6. Decoder-only generation mein mask future output positions ko hide karta hai. Original paper ka encoder-decoder design [paper note](06_attention_is_all_you_need.md) mein dekho.

Transformer ek architecture hai. Attention architecture ka mechanism hai. LLM ka actual behavior architecture, learned parameters, training aur current context se milkar aata hai.

### Markdown diagram

```mermaid
flowchart TD
  N0["Token IDs"] --> N1["Embeddings and position"] --> N2["Attention mixes context"] --> N3["Feed-forward updates vectors"] --> N4["Next token scoring"]
```

Plain-text flow: Token IDs → Embeddings and position → Attention mixes context → Feed-forward updates vectors → Next token scoring.

## Code/Formula Breakdown

Tokens → attention se relevant context collect hota hai → token representations update hoti hain → model unhe apne task ke liye use karta hai.

### Toy diagram

`Input tokens + position information → Transformer layers with attention → context-aware representations → language output step`

Is diagram mein arrows data flow dikhate hain. Source screenshot mein lecture title available hai, isliye ye drawing explanation ke liye hai.


## Key Takeaways

- Transformer mein attention context connect karta hai.
- Token ka meaning aas-paas ke tokens se clear ho sakta hai.

**Course sources** [Screenshot 001](../001.png)
