# Quiz 2 — Test your Understanding

## Quick Summary

Apni understanding check karne ke liye video platform ka diagram memory se draw karo.

## Detailed Notes (with analogies)

![Original PDF architecture diagram with four server instances](assets/understanding_systems_architecture.png)

Source mein quiz ka title dikh raha hai. Ye revision self-check hai.

Socho ek user video list open karta hai, ek app server down hai aur doosre user ko live update chahiye. Har case mein kaunsa part kaam karta hai?

### Practice scenarios aur explanation

1. **Domain milta hai, server ka address unknown hai.** DNS domain ko IP resolve karega. Port service select karega.
2. **React page ko records chahiye.** Client API request karega. Express/Node data read karke response dega. MongoDB persisted source hai.
3. **User login hai aur delete button click karta hai.** Authentication se identity known hai. Authorization se backend permission check karega.
4. **Ek server overload rahta hai.** CPU/RAM badhana vertical scaling hai. Additional instances aur LB use karna horizontal scaling hai.
5. **Server 1 crash ho gaya.** Example diagram ka LB healthy backend ko route kar sakta hai.
6. **Frequently requested result slow mil raha hai.** Redis cache hit par saved result reuse ho sakta hai.
7. **User distant location se same asset load karta hai.** Nearby CDN copy latency kam kar sakti hai.
8. **Live update turant bhejna hai.** Open WebSocket se server push kar sakta hai. Polling mein next client check tak wait ho sakta hai.
9. **Too many API requests.** Gateway ki rate limit applicable ho sakti hai. Backend possible action aur input checks karega.
10. **Video question ko transcript se answer dena hai.** Relevant transcript retrieve karke LLM prompt mein do. Ye RAG example hai.

Analogy: ek friend ko app diagram samjha rahe ho. Har answer ke saath diagram par relevant box point karo.


### Real-life example — Campus video portal self-check

Live class join karte hi app overload aur stale data report karta hai. Tumhe diagrams se batana hai kis symptom ko kaunsi layer trace karegi.

1. Domain timeout: first DNS lookup aur reachable address check. Why? Name missing means HTTP route test may not be meaningful yet.
2. One server unavailable: Load Balancer healthy instance select kar sakta hai. Ask which shared dependencies still need to be healthy.
3. Correct account, denied delete: authorization may be functioning as intended. Identity and permission check separate explain karo.
4. Video chunks distant origin se slow: CDN location relationship draw karo. Catalog repeated reads slow hon toh Redis path different hai.
5. Score update appears late: polling interval vs server push discuss karo.
6. Students ask transcript question: retrieval and model call sequence draw karo. RAG, LLM API aur MCP ka role each one line mein explain karo.

Practice answers ko underlying mechanism ke saath justify karo. Original quiz questions source mein visible nahi hain.

### Markdown diagram

```mermaid
flowchart TD
  N0["Reported symptom"] --> N1["Trace request path"] --> N2["Pick relevant layer"] --> N3["Verify evidence"] --> N4["Explain corrected behavior"]
```

Plain-text flow: Reported symptom → Trace request path → Pick relevant layer → Verify evidence → Explain corrected behavior.

## Code/Formula Breakdown

- **Name to IP?** DNS.
- **Healthy backend choose karna?** Load balancer.
- **Login ke baad delete ki permission?** Authorization.
- **Nearby file copy?** CDN.
- **Open connection se updates push karna?** WebSocket.

### Board-practice answer

`Client → WAF → API Gateway → LB → Backend → cache/DB → response`

Is chain par DNS ko client ke address lookup ke saath, rate limiting ko gateway ke saath aur auth/input handling ko backend ke saath add karo.


## Key Takeaways

- DNS se response tak har layer ka ek kaam bata pao.
- Scaling, caching aur live updates ke examples yaad rakho.

**Course sources** [Screenshot 004](../004.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
