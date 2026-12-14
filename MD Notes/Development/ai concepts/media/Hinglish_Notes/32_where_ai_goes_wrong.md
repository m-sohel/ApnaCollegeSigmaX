# Where AI goes wrong?

## Quick Summary

AI output confidently likha ho sakta hai. Correctness, safety aur simplicity ke liye output verify karo.

## Detailed Notes (with analogies)

![Six areas where AI can go wrong](../024-where-ai-goes-wrong.png)

1. **Hallucinated code and APIs:** method, package ya API name model invent kar sakta hai. Project mein uska existence check karo.
2. **Outdated Knowledge:** suggested syntax installed version se match nahi kar sakta. Current project dependency aur version check karo.
3. **Code that runs but isn't fine:** app run ho sakti hai jabki boundary case fail ho. Exact free-shipping threshold ka example yaad karo.
4. **Security vulnerabilities:** code review mein permissions aur input validation check karo.
5. **Sycophancy:** model tumhari assumption se jaldi agree kar sakta hai. Usse evidence poochho.
6. **Overengineering:** chhote change ke liye extra layers ya packages aa sakte hain. Scope aur existing app structure ke hisaab se diff check karo.

Ise friendly code review samjho. Pehle expected behavior agree karo, phir implementation inspect karo.

### Six failure modes with repo examples

1. **Hallucinated code and APIs:** AI method ya package suggest kare jo repo mein hai hi nahi. Import, dependencies aur current usage inspect karo.
2. **Outdated Knowledge:** genuine API ka older usage suggest ho sakta hai. Installed version aur relevant docs se usage check karo.
3. **Code that runs but isn't fine:** `subtotal > 499` valid JavaScript hai par exact ₹499 par wrong charge de sakta hai. Boundary values verify karo.
4. **Security vulnerabilities:** generated code user permissions ya input validation miss kar sakta hai. Protected routes par identity, specific permission aur expected input review karo.
5. **Sycophancy:** “Database bug hai, right?” jaisa leading prompt agreement invite karta hai. Report evidence do aur frontend/backend dono plausible areas trace karwao.
6. **Overengineering:** small quantity UI change ke liye extra framework ya broad rewrite aa sakti hai. Existing component aur small acceptance criteria ke against proposal inspect karo.

Imagine friendly code review. “Looks fine” ka claim actual evidence se tie karo. Ek successful build ko expected behavior ke manual check ke saath pair karo.


### Real-life example — Generated checkout patch review

AI gives a polished patch that uses a nonexistent helper, says test passed and shifts shipping equality. Reviewer needs a repeatable evaluation.

1. Hallucination: locate helper import and definition before accepting. API-looking names can still be absent.
2. Outdated knowledge: check project versions and current signatures rather than assuming familiar syntax works everywhere.
3. Behavioral bug: with valid syntax and build passing, boundary subtotal still needs exact check.
4. Security: generated backend changes need validation and permissions reviewed at actual request entry points.
5. Sycophancy: instead of “DB is broken, right?”, ask which data prove each hypothesis. POST success and stale UI lead to a separate state trace.
6. Overengineering: if request is one comparer or one line, inspect why diff adds unrelated state, libraries or features.

Keep one real signal per failure mode: existence, version, behavior, permission, evidence, scope.

### Markdown diagram

```mermaid
flowchart TD
  N0["Read AI claim"] --> N1["Check repo evidence"] --> N2["Run behavior checks"] --> N3["Review security and scope"] --> N4["Accept verified change"]
```

Plain-text flow: Read AI claim → Check repo evidence → Run behavior checks → Review security and scope → Accept verified change.

## Code/Formula Breakdown

Shipping threshold check ke liye just below, exactly at aur just above test karo. PromptShop starter ka boundary existing tests mein covered hai.

| Claim | Actual check |
| --- | --- |
| “It builds” | Build output |
| “It sorts correctly” | Names and category together |
| “Shipping works” | Below, at, above threshold |
| “Protected action is safe” | Backend auth/permission and validation behavior |


## Key Takeaways

- API claims ko repo aur relevant docs se verify karo.
- Successful run ke saath behavior, edge cases aur security check karo.

**Course sources** [Screenshot 024-where-ai-goes-wrong](../024-where-ai-goes-wrong.png)
