# Prompt like a Pro

## Quick Summary

AI ko exact task aur useful details dene se output review karna aasaan ho jaata hai.

## Detailed Notes (with analogies)

![Prompt like a Pro lecture outline](../019-prompt-like-pro.png)

![Vague email prompt and resulting template](../0019-bad-prompt-eg.png)

![Detailed React TaskList debugging prompt](../0019-good-prompt-eg.png)

Slide ka order hai **Fundamentals → Strategies → Common Mistakes → Where AI Fails?**

**Email example.** Vague prompt `Write an email about the project delay.` se subject `Update on Project Timeline` aur generic draft aata hai. Screenshot mein recipient, project name, delay reason, new deadline aur sender placeholders hain. Specific prompt mein professional project manager ka role, client Mr. Sharma, website launch 10 December se 20 December, payment gateway ki extra security testing, polite aur reassuring tone, brief apology, customer payment safety, is week short call aur 150 words se kam clear-subject email maango.

**Technical example.** `My code is not working. Fix it.` ke saath 200 lines dene par AI ko issue dhoondhna padta hai. Socho mechanic ko seedha bata rahe ho ki problem brake lagate waqt aati hai. Diagnosis focused ho jaata hai.

### Vague email response, paragraph by paragraph

Source prompt “Write an email about the project delay.” hai. Chat reply card ka subject **Update on Project Timeline** hai. Recipient greeting placeholder se start hoti hai. Opening mein project name aur delay reason ke placeholders hain, aur original deadline miss hone ki baat hai. Next paragraph inconvenience acknowledge karta hai aur timeline impact minimize karne ki baat karta hai. Phir revised deadline ka placeholder aur updates share karne ka promise hai. Closing patience, understanding aur support ke liye thanks aur sender name placeholder dikhati hai. Card ke baad assistant kehta hai ki tone professional, accountable aur reassuring hai aur reason/new deadline placeholders use hue hain.

### Complete email prompt brief

> Professional project manager ki role mein Mr. Sharma ke liye client email banao. Website launch 10 December se 20 December delay hoga. Payment gateway integration ko extra security testing chahiye. Tone polite aur reassuring rakho. Short apology do aur batao ki ye testing customers ke payments safe rakhne mein help karti hai. Is week short call offer karo. Clear subject do aur email 150 words se kam rakho.

### Complete code prompt brief

> React frontend aur Express + MongoDB backend se to-do app bana raha hoon. Add Task click par task DB mein save hota hai, lekin refresh se pehle screen par appear nahi hota. Expected behavior immediate list update hai. Console mein error nahi. POST 201 aur new task return karta hai. Main sirf relevant TaskList component dunga. Cause explain karo, sirf lines that need to change dikhao aur existing structure keep karo.

PDF ka vague technical prompt “My code is not working. Fix it.” ke saath 200 lines dikhata hai. Detailed prompt symptom aur evidence ko alag karta hai. POST success milne par frontend update inspect karna reasonable hai. Exact fix component inspect karke confirm karo.


### Real-life example — Client update aur UI bug ko real tickets ki tarah read karo

Project email aur React to-do issue supplied lecture ke examples hain. Dono ka deliverable different hai, lekin good brief mein facts and expected output clear hain.

1. Email draft ko acceptance list se review karo: Mr. Sharma, original date 10 Dec, revised 20 Dec, payment gateway security testing, polite apology, customer safety, call offer, clear subject, under 150 words.
2. Generic email template mein placeholders useful hain jab manager abhi exact dates nahi jaanta. Sending ke time every placeholder fill aur date check karni hogi.
3. To-do case mein POST 201 proves response status, and payload new task confirmation gives debugging evidence. Test UI receives response and updates list state.
4. Reload par data available hona clues deta hai ki persistence likely working hai. Exact issue component code confirm karega.
5. Review output itself: why, changed lines, existing structure retained, immediate appearance after Add Task.

Prompt detail ka measure length se pehle relevance hai. Correct stack, copied evidence aur requested format output usable banate hain.

### Markdown diagram

```mermaid
flowchart TD
  N0["Vague request"] --> N1["Add evidence and audience"] --> N2["Specify format and limits"] --> N3["Draft or proposed fix"] --> N4["Verify acceptance checklist"]
```

Plain-text flow: Vague request → Add evidence and audience → Specify format and limits → Draft or proposed fix → Verify acceptance checklist.

## Code/Formula Breakdown

Good debugging prompt ke parts

1. **Stack** React frontend, Express + MongoDB backend.
2. **Observed** `Add Task` click par save hota hai, list refresh ke baad update hoti hai.
3. **Expected** task turant list mein dikhe.
4. **Error/evidence** console mein error nahi aur `POST` `201` ke saath new task return karta hai.
5. **Input** sirf relevant `TaskList` component paste karo.
6. **Output** cause explain karo, sirf changed lines dikhao aur structure same rakho.

### Review the requested output

| Example | Verify karo |
| --- | --- |
| Client email | Correct dates, payment reason, safety reassurance, brief apology, call offer, subject and length |
| To-do app | Observed vs expected, existing/network evidence, relevant component, cause and minimal change |


## Key Takeaways

- Specific details se placeholders aur guessing kam hote hain.
- Actual behavior, expected behavior aur checks share karo.

**Course sources** [Screenshot 019-prompt-like-pro](../019-prompt-like-pro.png) · [Screenshot 0019-bad-prompt-eg](../0019-bad-prompt-eg.png) · [Screenshot 0019-good-prompt-eg](../0019-good-prompt-eg.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf)
