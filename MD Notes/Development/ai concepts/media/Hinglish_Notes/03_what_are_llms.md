# What are LLMs?

## Quick Summary

LLM ka full form **Large Language Model** hai. Ye language patterns seekhkar text process aur generate karta hai.

## Detailed Notes (with analogies)

Screenshot mein `LLMs` heading dikh rahi hai. Basic idea ye hai ki model input ko padhta hai aur uske context se relevant text produce karta hai. Socho phone autocomplete ka ek zyada capable version, jo lambi instructions aur text ke saath kaam kar sakta hai.

### Full form ko teen parts mein samjho

- **Large:** model bade scale par train hota hai. Learned values ko model parameters ke chapter mein detail se dekhenge.
- **Language:** model ke saath input aur output text ke through interact kar sakte ho. Prompt, supplied code aur error message bhi text context ka part ban sakte hain.
- **Model:** training ke baad mila computational system, jo input process karke output generate karta hai.

### Ek debugging example

Suppose React app mein task database mein save hota hai, par refresh se pehle list mein nahi dikhta. Agar tum sirf “fix my code” bolte ho, LLM ko issue ka scope guess karna padta hai. Jab tum bataate ho ki POST status 201 ke saath new task return kar raha hai, console mein error nahi hai aur expected behavior immediate list update hai, model ke paas frontend update inspect karne ka concrete reason hota hai. Relevant component dekhne par hi exact changed lines verify ki ja sakti hain.

### LLM aur chat app ka relation

Chat app woh interface hai jisme tum message type karte ho. LLM message aur available context process karke response bana sakta hai. Course ka developer roadmap aage dikhata hai ki LLM API se apna app bhi model call kar sakta hai.

Autocomplete analogy yahan prediction ka starting point samjhati hai. LLM longer context se email, explanation aur code draft jaisi responses bhi compose kar sakta hai.


### Real-life example — Housing society maintenance inbox

Tenants messages alag styles mein bhejte hain. “Third floor ka lift button jam hai” aur “Lift level 3 button does not respond” ko comparable language requests samjha ja sakta hai. Society manager ko issue category, location aur one-line draft reply chahiye.

1. LLM ko raw message aur response format do. Format mein issue, reported location aur reply draft fields ho sakti hain.
2. Model semantic similarity use karke both phrasings ko lift issue ke category mein map kar sakta hai.
3. “Third floor” aur “level 3” text se copy hone chahiye. Door number missing ho toh message se guess karne ke bajaye clarification ke liye tag karna practical hai.
4. LLM output ko maintenance booking system mein actual ticket create karne se pehle app validate kar sakti hai. Language interpretation aur backend action alag steps hain.
5. Agar same event ke two complaints aaye, possible duplicate identify karna aur final merge approve karna society ke workflow ka decision hai.

Language fluency useful hai, lekin model ke paas current elevator repair status tabhi hoga jab platform us data ko request context mein provide kare.

### Markdown diagram

```mermaid
flowchart TD
  N0["Tenant message"] --> N1["LLM processes wording"] --> N2["Structured draft"] --> N3["App validates fields"] --> N4["Manager routes ticket"]
```

Plain-text flow: Tenant message → LLM processes wording → Structured draft → App validates fields → Manager routes ticket.

## Code/Formula Breakdown

`Large` model ke scale ko, `Language` text ke saath kaam ko aur `Model` trained system ko refer karta hai.

### Input se outcome

1. Input mein stack, symptoms aur relevant component do.
2. LLM text context process karta hai.
3. Output mein suspected cause aur minimal suggested change mil sakta hai.
4. Task add karke verify karo ki refresh ke bina new list item dikhta hai.

Screenshot board par lecture ka heading visible hai. Debugging example supplied prompt material ka hai.


## Key Takeaways

- LLM text ke saath kaam karne wala trained model hai.
- Uska output input aur available context par depend karta hai.

**Course sources** [Screenshot 001](../001.png)
