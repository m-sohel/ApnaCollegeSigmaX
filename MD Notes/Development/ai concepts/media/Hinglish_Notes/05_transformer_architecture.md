# What is Transformer Architecture?

## Quick Summary

Transformer ek model architecture hai jisme attention tokens ke beech relevant relationships pakadne mein help karta hai.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka short concept recap hai.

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


## Code/Formula Breakdown

Tokens → attention se relevant context collect hota hai → token representations update hoti hain → model unhe apne task ke liye use karta hai.

### Toy diagram

`Input tokens + position information → Transformer layers with attention → context-aware representations → language output step`

Is diagram mein arrows data flow dikhate hain. Source screenshot mein lecture title available hai, isliye ye drawing explanation ke liye hai.


## Key Takeaways

- Transformer mein attention context connect karta hai.
- Token ka meaning aas-paas ke tokens se clear ho sakta hai.

**Course sources** [Screenshot 001](../001.png)
