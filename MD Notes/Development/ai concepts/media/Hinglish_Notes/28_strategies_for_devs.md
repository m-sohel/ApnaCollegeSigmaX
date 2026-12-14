# Strategies for Devs

## Quick Summary

Screenshot ki strategy list ka order **Pros & Cons → Q&A Strategy → Few Shot Prompting** hai.

## Detailed Notes (with analogies)

![Three developer prompting strategies from the lecture](../021-strategies-for-devs-in-prompting.png)

1. **Pros & Cons:** cart quantity ke number input aur plus/minus buttons compare karwao. Har option ke do pros aur do cons, ek beginner recommendation aur comparison ke dauran code edits se rukne ko bolo.
2. **Q&A Strategy:** wishlist se pehle product catalog aur cart inspect karwao. Up to four focused questions, one at a time, har question ke two or three options, short trade-off aur recommendation. Answers ke baad agreed behavior, files aur acceptance criteria review karke implementation approve karo.
3. **Few Shot Prompting:** kuch input-output examples do, jisse model expected pattern follow kar sake. Shipping message ke liye empty cart, paid shipping aur threshold ke examples PDF mein hain.

Socho senior tumhe pehle design choices samjhata hai, phir examples se expected behavior confirm karta hai. Isi tarah technique task ke hisaab se choose karo.

### Starting Prompt as session brief

> Senior software engineer ki tarah mere MERN project [app name] mein help karo. Suggestions se pehle relevant code read karo. Simple JavaScript use karo aur small changes rakho. Unfamiliar React syntax explain karo. Extra package, unrelated edit ya extra feature ki need ho toh pehle reason do aur approval lo.

### Slide ki strategy order

1. **Pros & Cons:** “Cart quantity change easy karna hai. A: number input keep karo. B: plus/minus buttons. Har option ke two advantages aur two disadvantages do. Beginner ke liye easiest recommend karo. Abhi code edit mat karo.” Socho user single step change karta hai ya exact number directly type karna chahta hai. Dono experiences comparison mein cover ho sakte hain.
2. **Q&A:** “Wishlist add karni hai. Product catalog aur cart inspect karo. Maximum four focused questions poochho jo existing code answer nahi kar sakta. Ek question ek time par. Har question ke two or three choices, short trade-off aur recommendation do. Answers ke baad agreed behavior, likely files aur acceptance criteria summarize karo. Mere approval ke baad implementation.” Example decision: refresh ke baad favorites persist karni chahiye?
3. **Few Shot:** “Whole non-negative rupees mein subtotal ke examples se getShippingMessage banao. 0 empty, 300 paid, 499 aur 800 free. Export client utilities se karo, UI mat wire karo aur simple explanation do.” Exact output strings [Part 2](30_applying_strategies_on_code_part_2.md) mein hain.

Analogy: requirement open ho toh senior pehle sawaal poochta hai, options clear ho toh compare karta hai, aur rules fixed hon toh examples dekar consistency check karta hai.


### Real-life example — Online bookstore ke three AI prompts

Team wishlist behavior decide karegi, checkout quantity picker compare karegi aur shipping message implement karegi. Work type ke hisaab se strategy pick karo.

1. Wishlist unclear hai. Q&A prompt asks persistence, empty state, product card action and post-add behavior only when code cannot answer. After decisions, acceptance criteria review karo.
2. Quantity known alternatives hain. Pros & Cons with two benefits/trade-offs each. Existing stock/max constraint ya keyboard behavior verify karna comparison ko concrete karta hai.
3. Shipping wording fixed hai. Few-shot inputs 0, 300, 499 and 800 coverage show karte hain. Exact threshold example regression prevent karta hai.
4. Starter preamble small changes, relevant code first, simple JavaScript and approval for scope additions defines working style.
5. Decide whether request is asking for options, missing requirement answers, or implementation. Assistant output should match stage.

Strategy naam se zyada important expected outcome hai: agreed behavior, ranked options, ya exact function output.

### Markdown diagram

```mermaid
flowchart TD
  A["New task"] --> B{"What do you need first?"}
  B -->|"Missing requirements"| C["Q and A"]
  B -->|"Two known choices"| D["Pros and Cons"]
  B -->|"Exact outputs from examples"| E["Few Shot"]
  C --> F["Review agreed behavior"]
  D --> G["Review recommendation"]
  E --> H["Verify expected output strings"]
```

Plain-text flow: Identify task type → Q and A for decisions or Pros and Cons for choices or Few Shot for examples → Review deliverable → Implement when requested.

## Code/Formula Breakdown

Starter prompt mein senior MERN engineer ka role, relevant code pehle padhna, simple JavaScript, small edits aur unfamiliar React syntax ki explanation maango. PDF example extra packages, unrelated changes aur add-ons ke liye pehle reason aur approval maangta hai.

Few-shot examples: `0 → empty`, `300 → ₹40`, `499 → free`, `800 → free`. [Exact strings aur breakdown](30_applying_strategies_on_code_part_2.md).

### Map strategy to task

| Need | Best fit in this exercise |
| --- | --- |
| Two known choices | Pros & Cons |
| Missing decisions | Q&A |
| Known input/output behavior | Few Shot |


## Key Takeaways

- Choices compare karne ke liye Pros & Cons aur missing decisions ke liye Q&A use karo.
- Few-shot examples boundary behavior dikhate hain.

**Course sources** [Screenshot 021-strategies-for-devs-in-prompting](../021-strategies-for-devs-in-prompting.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf)
