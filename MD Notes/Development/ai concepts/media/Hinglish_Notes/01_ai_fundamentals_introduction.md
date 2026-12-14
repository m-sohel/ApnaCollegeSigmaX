# Introduction — Understanding AI Fundamentals

## Quick Summary

Is module mein AI se shuru karke GenAI, LLMs aur Transformer tak jaoge. Phir model parameters, context window aur developer levels dekhenge.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka concept walkthrough aur real-life application hai.

Socho pehle tool ka naam samajh rahe ho, phir dekh rahe ho ki woh andar se kya karta hai aur kaam mein kahan fit hota hai. Yahi is module ka flow hai.

### Pehle poora module map samjho

1. **Introduction** mein module ki direction dekho. Pehle basic vocabulary, phir language model ke andar ka flow, aur end mein developers ke liye AI ka roadmap.
2. **What is GenAI?** mein focus output par hai. Jab prompt se email draft ya code example banta hai, us behavior ko Generative AI se connect karo.
3. **What are LLMs?** mein scope language par aata hai. Bade text input ko handle karke response dene wala model kya hai, ye pehle clear karo.
4. **How do LLMs work?** mein token se next token tak ka flow dekho.
5. **Transformer Architecture** mein attention samjho. Uske turant baad course sidebar paper ki reading dikhata hai.
6. **LLM Parameters** aur **Context Window** ko saath revise karo. Ek mein training se learned values aati hain. Doosre mein current request ka token budget.
7. **Quiz 1** ke baad **AI for Developers — Levels** aata hai. Yahin se chat tools, app builders, LLM APIs, AI-assisted development aur AI Engineering ka roadmap connect hota hai.

### Ek example poore module mein carry karo

Socho tum prompt dete ho, “Mere project delay ke liye ek polite email draft banao.” Draft banana GenAI ka example hai. Agar language model draft kar raha hai, LLM ka role samajh aata hai. Draft ke text tokens mein bante hain. “Polite” aur “project delay” jaisi details prompt ke context se aati hain. Tum dates aur reason add karoge toh model ke paas zyada specific information hogi. Draft ko read aur edit karna tumhare workflow ka hissa rahega.

Screenshot mein introduction lecture ka title aur sidebar order dikhte hain. Ye example aage ke supplied prompt lesson se liya gaya orientation example hai.


### Real-life example — Ek college helpdesk ka AI assistant

College fest ke volunteers ko same questions roz mil rahe hain: registration kab close hai, fee kitni hai, aur venue kahan hai. Tumhara goal hai AI se aisa draft banwana jise volunteer check karke bhej sake. Is small problem ko poore module ke beech reference example bana lo.

1. **GenAI** registration question ke liye ek naya reply draft karta hai. Agar exact date chahiye, brief mein current notice ki date do.
2. **LLM** question aur notice ko language inputs ki tarah process karta hai. “Can I register after Friday?” aur “Friday ke baad entry milegi?” same kind ki request ho sakti hai.
3. **Next-token generation** draft ko chhote sequential steps mein banati hai. Answer screen par stream ho raha ho toh tumhe text dheere-dheere aata dikhega.
4. **Transformer attention** question aur notice ke related parts connect karne mein help karti hai. Deadline ke question mein venue wali line secondary hai.
5. **Parameters** model ke learned numbers hain. **Context window** ke andar aaj ka notice aur question fit hote hain. Notice update karne ka easiest route prompt mein correct version dena hai.
6. **Review** mein volunteer notice ke saath date aur fee match karta hai. Is example mein reply ka fluent hona aur actual rule sahi hona do separate checks hain.

Agar notice mein fee missing hai, sourced reply fee ko unconfirmed mark kare. Is example se tum prompt context aur output review dono revise kar sakte ho.

### Markdown diagram

```mermaid
flowchart TD
  N0["Question aur latest notice"] --> N1["LLM reads context"] --> N2["Draft generated"] --> N3["Volunteer verifies dates"] --> N4["Reply ready"]
```

Plain-text flow: Question aur latest notice → LLM reads context → Draft generated → Volunteer verifies dates → Reply ready.

## Code/Formula Breakdown

Is introduction ke liye screenshot mein course outline dikh rahi hai.

### Is example ko trace karo

- Input: user ka email brief.
- Model task: supplied details se draft generate karna.
- Output: subject aur email body ka draft.
- Review: recipient, dates, reason aur tone check karna.


## Key Takeaways

- Pehle concepts ke naam aur unka order yaad rakho.
- Har lecture ek naya sawaal answer karta hai.

**Course sources** [Screenshot 001](../001.png)
