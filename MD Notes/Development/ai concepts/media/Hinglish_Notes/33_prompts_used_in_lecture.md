# Prompts used in Lecture

## Quick Summary

Lecture PDF ke prompts ko isi order mein revise karo. Har group ke saath uski annotated note linked hai.

## Detailed Notes (with analogies)

1. **Bad vs Good Prompts (p. 1)** — project delay email aur React task-list debugging. [Examples padho](26_prompt_like_a_pro.md).
2. **Prompting Fundamentals (pp. 2–3)** — food delivery database prompt ko Task → Role → Context → Format → Constraints se improve karo. [Steps padho](27_prompting_fundamentals.md).
3. **Strategies for a MERN Project (pp. 4–6)** — Starting Prompt, Q&A for wishlist, Pros & Cons for quantity controls, Prompt Chaining for sorting, Chain of Thought shipping bug, Tree of Thought Clear cart aur Few Shot shipping message. [Strategy notes](28_strategies_for_devs.md) · [Code exercises](30_applying_strategies_on_code_part_2.md).

Ise bookmarks ki list samjho. Pehle apne task jaisa example dhoondho, phir project name aur relevant files fill karo.

### Prompt reference by PDF page

| Page | Prompt in source order | What to carry into your task |
| --- | --- | --- |
| 1 | Non-tech vague email and a detailed client email | Recipient, original and revised deadline, reason, tone, call offer, word limit and subject |
| 1 | Technical vague bug report and a detailed TaskList prompt | Actual behavior, expected behavior, console and POST 201 evidence, only relevant component, minimal edit |
| 2 | Task → role → context | Food-delivery database, senior backend role, MERN/Mongoose, single city, three roles and delivery scope |
| 3 | Format → constraints | Collections table, relationships, Order schema, two weeks, six collections, price snapshot, cash on delivery and embedding/reference rationale |
| 4 | Starting prompt | Read relevant code, simple JavaScript, small changes, explain unfamiliar React syntax, ask before extras |
| 4 | Q&A | Inspect catalog/cart, up to four focused questions, one at a time, choices, trade-offs and recommendation, then approval |
| 4 | Pros & Cons | Number input vs plus/minus, two advantages and disadvantages each, beginner recommendation |
| 4–5 | Prompt Chaining | Inspect current sorting, add Name A to Z with localeCompare, verify with category filter, build and manual steps |
| 5 | Chain of Thought (lecture label) | Explain current decision, exact boundary bug, fix, ₹498/₹499/₹500 and existing tests |
| 5 | Tree of Thought (lecture label) | Immediate clear vs confirm vs Undo, compare ease and accidental clicks |
| 6 | Few Shot | Use four exact shipping messages, non-negative whole rupees and utility export, UI wiring later |

### How to reuse the prompts

Socho original prompt ek sample ticket hai. Replace bracketed app name aur path se actual project aur filename do. Keep expected behavior, output format aur supplied limits. Strategy prompts mein jahan evaluation aur implementation ke separate steps hain, wahi handoff follow karo. For example sorting mein pehle inspection answer review karo, phir minimal change aur test evidence maango.

Complete guided versions [Prompt like a Pro](26_prompt_like_a_pro.md), [Prompting Fundamentals](27_prompting_fundamentals.md), [Strategies for Devs](28_strategies_for_devs.md) aur [Part 2](30_applying_strategies_on_code_part_2.md) mein hain.


## Code/Formula Breakdown

Practice sequence: baseline behavior inspect karo → change decide karo → expected output define karo → tests aur manual checks se verify karo. PDF mein strategy prompts instructions, comparison choices aur input-output examples ke form mein hain.

### Prompt family and response contract

- **Drafting:** usable subject and body with supplied facts.
- **Debugging:** cause, supporting evidence and minimal changed lines.
- **Design:** specified table/relationship format and constrained schema.
- **Decision support:** compare choices or gather missing requirements.
- **Code practice:** behavior, boundary examples and verification steps.


## Key Takeaways

- PDF aur notes ke links se original prompt aur easy breakdown dono milenge.
- Prompt mein apne project ka actual name, code aur constraints fill karo.

**Course sources** [Screenshot 005](../005.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf)
