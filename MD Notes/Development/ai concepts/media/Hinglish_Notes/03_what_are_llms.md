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
