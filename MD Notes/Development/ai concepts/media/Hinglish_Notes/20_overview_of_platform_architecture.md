# Overview of Platform Architecture

## Quick Summary

Final board alag parts ko ek request path mein jodta hai.

## Detailed Notes (with analogies)

![Full video platform architecture on the lecture board](../015-platform-architechture-overview.png)

![Original PDF architecture diagram with four server instances](assets/understanding_systems_architecture.png)

1. DNS client ko server ka address resolve karne mein help karta hai. Client IP aur port use karta hai.
2. Request WAF se API Gateway tak jaati hai. Gateway par rate limiting hai.
3. Load balancer chaar backend servers mein se ek select karta hai.
4. Server auth aur input sanitization handle karta hai. Redis cache aur database server ke data sources hain.
5. Response wapas client tak jaata hai. Frontend HTML, CSS aur JavaScript browser mein chalata hai.

Parcel tracking ki tarah har stop follow karo. Diagram padhna easy ho jaayega.

### Full request trace

1. DNS client ko domain ke liye IP resolve karne mein help karta hai. Browser IP aur port use karta hai.
2. Browser ka incoming request WAF tak aata hai. Board par client request route ke paas `50–100 ms` example hai.
3. WAF filtered traffic API Gateway ko deta hai. Gateway ki side par rate limiting ke liye per-minute request example likha hai.
4. Request Load Balancer tak jaati hai. LB backend servers 1, 2, 3 ya 4 mein se ek ko request deta hai.
5. Selected server Auth/Backend logic chalata hai. Input sanitization ka label server side par hai.
6. Cache hit ho toh Redis cached data de sakta hai. DB persistent records query ya update ke liye available hai. DB arrows ke paas `<10 ms` example hai.
7. Result server se wapas load balancer/gateway traffic path ke through client tak jaata hai. Frontend response handle karta hai.

### Original PDF aur board ko saath padho

PDF ka clean diagram DNS ko client se, client ko WAF se, WAF ko Gateway se aur Gateway ko Load Balancer se vertical arrows se connect karta hai. Servers dotted group mein hain. Redis aur database group ke neeche arrows se connected hain. Gateway ki side mein Rate Limiting aur examples `GET /api/videos`, `DELETE /api/videos/v1` dikhte hain.


## Code/Formula Breakdown

`DNS → Client` address lookup ko represent karta hai. Request flow `Client → WAF → API Gateway → Load balancer → Backend` hai. Backend `⇄ Redis` aur `⇄ DB` baat karta hai. `GET /api/videos`, `DELETE /api/videos/v1`, `50–100 ms`, `<10 ms` aur rate-limit example board ke annotations hain.

### One-route diagram

`DNS lookup → browser → WAF → API Gateway (rate limiting) → Load Balancer → one Auth/Backend server ⇄ Redis / DB`

Browser se outgoing request aur incoming response opposite directions mein hain. DNS lookup destination discovery step hai.


## Key Takeaways

- Diagram ko request se response tak trace karo.
- Gateway, load balancer, cache aur database ki jagah yaad rakho.

**Course sources** [Screenshot 015-platform-architechture-overview](../015-platform-architechture-overview.png) · [Architecture diagram (PDF p. 5)](../docs/UnderstandingSystems_Lec1.pdf#page=5)
