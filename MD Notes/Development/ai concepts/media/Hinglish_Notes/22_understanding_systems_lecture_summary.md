# Lecture Summary — Understanding Systems

## Quick Summary

Lecture PDF ke eight sections ko isi order mein revise karo.

## Detailed Notes (with analogies)

![Original PDF architecture diagram with four server instances](assets/understanding_systems_architecture.png)

1. **Client–Server:** request/response, HTTP/HTTPS, IP, port, DNS aur cloud hosting.
2. **Building the App with MERN:** React frontend, Node.js + Express backend, MongoDB aur API.
3. **Users & Security:** authentication, authorization aur password hashing.
4. **Scaling:** bigger server ya more servers, single point of failure aur load balancer.
5. **Reducing Latency:** caching, Redis aur CDN.
6. **Real-time Features:** polling aur WebSocket.
7. **Shipping & Integrating AI:** Docker, Kubernetes, CI/CD, LLM API, RAG, Agentic AI aur MCP.
8. **How Everything Connects:** DNS se client, phir WAF, API Gateway, load balancer, four Auth/Backend servers, Redis aur database.

Revision ke liye ek video request ko parcel samajhkar har stop par uske saath kya hota hai, woh bolo.

### PDF pages ke hisaab se detailed revision

**Page 1.** Client request initiate karta hai aur server response deta hai. HTTP rules hain aur HTTPS encryption add karta hai. IP address destination machine ka label hai, port program/service ka. DNS `devtube.com` ko IP resolve karta hai. Cloud hosting data center mein always-on servers rent karna hai. React UI browser mein hai. Node.js + Express backend rules run karte hain. MongoDB permanent searchable storage hai aur `GET /api/videos` API ka example hai.

**Page 2.** Identity ke liye authentication, permission ke liye authorization aur password storage ke liye hashing. Vertical scaling CPU/RAM badhata hai. Horizontal scaling instances add karta hai. One-part failure se system down ho toh single point of failure. Load balancer healthy servers ko traffic deta hai.

**Page 3.** Latency delay hai aur distance ke saath badh sakti hai. Cached result fast reuse ho sakta hai. Redis memory-based cache hai. CDN file copies across regions se nearby delivery help karta hai.

**Page 4.** Polling mein repeated client requests hain. WebSocket two-way open connection se server push kar sakta hai. Docker app pack karta hai, Kubernetes containers manage karta hai, CI/CD tests/deployment automate karta hai. LLM API model call hai, RAG answer se pehle app data retrieve karta hai, Agentic AI multi-step actions le sakta hai aur MCP common connection standard hai.

**Page 5.** Architecture figure mein DNS, Client Frontend, WAF, API Gateway, Rate Limiting, Load Balancer, Servers 1–4 (Auth/Backend), Cache/Redis aur Database ko follow karo.


### Real-life example — Do-minute systems walkthrough as an interview example

Interviewer poochta hai ki college recorded-lecture platform ko browser se database tak kaise design karoge. PDF ke eight sections ko ek continuous explanation mein use karo.

1. Start with client/server, HTTP(S), DNS, IP, port aur cloud machine.
2. React frontend, Express Node backend, MongoDB persistence aur API contract describe karo.
3. Auth identity, action permission aur password hashing ka role example se do.
4. Scaling mein single bigger server vs horizontal app instances aur load balancer explain karo.
5. Cache and CDN ko two delays se map karo. Diagram ka DB aur browser timing illustrative numbers hain.
6. Polling and WebSocket message flow draw karo. CI/CD, Docker, Kubernetes aur AI tooling ko app evolution ke next steps se jodo.
7. Full architecture se final route trace karo. WAF, gateway rate limit, LB, servers, Redis and database ke labels place karo.

Interview answer ka anchor ek request hai. Random definitions bolne ke bajaye har term ko us request ke path mein place karo.

### Markdown diagram

```mermaid
flowchart TD
  N0["Client and DNS"] --> N1["WAF and gateway"] --> N2["Load Balancer"] --> N3["Auth backend"] --> N4["Redis and DB"] --> N5["Response"]
```

Plain-text flow: Client and DNS → WAF and gateway → Load Balancer → Auth backend → Redis and DB → Response.

## Code/Formula Breakdown

PDF page 5 par rate limiting API Gateway ke side mein hai. `GET /api/videos` aur `DELETE /api/videos/v1` sample requests hain. Four backend servers ka group Redis cache aur database se two-way baat karta hai.

### Figure ko memory se draw karo

1. Top par client aur side mein DNS.
2. Niche WAF, API Gateway aur Load Balancer.
3. Gateway ke side par rate limiting aur sample GET/DELETE routes.
4. Load Balancer se four servers ka group.
5. Server group ke neeche Redis aur DB.


## Key Takeaways

- Browser request ko end to end trace karke dekho.
- AI aur deployment terms ko unke specific kaam se yaad rakho.

**Course sources** [Screenshot 004](../004.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
