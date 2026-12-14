# Quiz 3 — Test your Understanding

## Quick Summary

Level 100 ke prompts, strategies, mistakes aur AI failure modes ko recall karo.

## Detailed Notes (with analogies)

Screenshot mein quiz ka title dikh raha hai. Ye revision self-check hai.

Socho tum PromptShop mein chhota change karwana chahte ho. Pehle task aur desired behavior apne words mein batao. Phir batao ki change accept karne se pehle kya verify karoge.

### Full revision exercise

1. **Vague email:** output placeholders kyun aaye? Recipient, actual project delay aur dates supplied nahi the. Detailed prompt mein information do.
2. **To-do app:** POST 201 aata hai par list refresh tak stale hai. Prompt mein kaunsi extra detail useful hai? Relevant TaskList, expected update, network evidence aur no console error.
3. **Food delivery design:** Task, Role, Context, Format aur Constraints ka output mein effect explain karo. Order price snapshot historical totals preserve karta hai.
4. **Wishlist:** code inspect karne ke baad missing decisions kaise settle honge? Q&A, one at a time, options aur approval.
5. **Cart UI:** do known choices ko kaise compare karo? Pros & Cons with beginner recommendation.
6. **Sorting:** inspect, modify aur check kaise split karo? Prompt Chaining.
7. **Clear cart:** immediate, confirm aur Undo mein accidental click ka role compare karo.
8. **Shipping messages:** few-shot examples above, at, below threshold aur empty cart ko define karte hain.
9. **Review:** AI build success claim se kya prove hota hai aur further kya check karoge? Actual behavior, boundaries, scope aur validation.
10. **Prompt safety:** sharing se pehle API keys, credentials aur proprietary code ke relevant permissions check karo.

Analogy: is quiz ko ek mock code review samjho. Sirf strategy naam yaad karne ke saath ek concrete example aur acceptance check bolna practice karo.


### Real-life example — A junior hands over one complete PromptShop improvement

Review sample scenario: rename sorting choices or add Name A to Z, with requirement to preserve existing catalog behavior.

1. State current behavior with evidence from App.jsx and tested UI.
2. Provide task, role, context, format and constraints.
3. Chain prompts inspect, implement, verify. Category and existing sorting tested alongside new option.
4. Reviewer checks false API claims, unnecessary refactor and missed constraints. If requirement uncertain, first ask Q&A.
5. Add one boundary exercise: why different unit thresholds in PDF and starter matter. Provide correct at-threshold expected outputs in each.
6. Review diff and screenshots against observed action. This practical quiz tests both prompting and code outcome.

Correct self-check answer includes why technique fits and what evidence would make you accept the output.

### Markdown diagram

```mermaid
flowchart TD
  N0["Describe ticket"] --> N1["Choose strategy"] --> N2["Verify existing behavior"] --> N3["Review changed behavior"] --> N4["Explain evidence"]
```

Plain-text flow: Describe ticket → Choose strategy → Verify existing behavior → Review changed behavior → Explain evidence.

## Code/Formula Breakdown

- **Role ke baad prompt fundamentals mein kya aata hai?** Context, Format aur Constraints.
- **Design decisions missing hain?** Q&A Strategy.
- **Teen stages mein change verify karna hai?** Prompt Chaining.
- **Expected pattern examples se dena hai?** Few Shot Prompting.
- **Model ne API invent ki?** Repo aur relevant docs mein verify karo.

### Answers at three different thresholds

In lecture PDF practice, ₹498 → paid shipping, ₹499 → free and ₹500 → free. Starter repo uses integer cents and $75/$5. Avoid mixing the lecture exercise with the starter currency when checking actual code.


## Key Takeaways

- Clear prompt likho aur returned output check karo.
- Strategy task ki zaroorat ke hisaab se choose karo.

**Course sources** [Screenshot 005](../005.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf)
