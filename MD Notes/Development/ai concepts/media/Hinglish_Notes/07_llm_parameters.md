# LLM Parameters

## Quick Summary

Model parameters learned numerical values hote hain. Training mein ye values adjust hoti hain aur baad mein model ke output ko shape karti hain.

## Detailed Notes (with analogies)

Source mein lecture ka title dikh raha hai. Neeche usi topic ka short concept recap hai.

Socho ek mixer mein bahut saare adjustable knobs hain. Har knob ka effect chhota ho sakta hai, par saare milkar final sound banate hain. Model mein learned weights waise hi milkar computation ko affect karte hain.

### Training aur use ke time difference

1. Training ke time model examples process karta hai.
2. Training objective ke hisaab se internal weights adjust hote hain.
3. Learned weights milkar model ka behavior shape karte hain.
4. Jab tum normal prompt bhejte ho, model existing learned values aur current input se response calculate karta hai.

### Ek concrete distinction

Agar tum bolte ho, “Email ka tone friendly rakho,” ye current prompt ka context hai. Is message se normal chat response change ho sakta hai. Trained weights ko adjust karna training ka alag process hai. Isi tarah kisi prompt mein document paste karna context capacity use karta hai.

### Ye term kahan confuse hoti hai?

“Model parameters” ka matlab learned numerical values hota hai. Model ko call karte waqt diye jaane wale options bhi kabhi API parameters kahe jaate hain. Context se dekho ki baat trained internals ki hai ya request options ki.

Mixer analogy mein knobs ka combined setup model weights jaisa hai. Aaj ka input audio current prompt jaisa hai. Input badalte hi output badal sakta hai, existing knob positions use hote hue.


## Code/Formula Breakdown

Model parameter count learned values ki sankhya batata hai. Context window current text ki token capacity batati hai. Dono alag quantities hain.

| Term | Simple meaning | Kis se related hai |
| --- | --- | --- |
| Model parameter | Learned numerical value | Training aur model calculations |
| Parameter count | Learned values ki sankhya | Model ka scale |
| Context window | Current processing ka token budget | Prompt, history aur response |


## Key Takeaways

- Model parameters training mein learn hote hain.
- Parameter count aur context window ko alag samjho.

**Course sources** [Screenshot 002](../002.png)
