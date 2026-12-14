# Scaling our Platform

## Quick Summary

Vertical scaling mein ek server powerful banta hai. Horizontal scaling mein parallel servers add karte hain.

## Detailed Notes (with analogies)

![Vertical scaling diagram with one larger app server](../0011-scalling-platform-v.png)

![Horizontal scaling diagram with load balancer and four servers](../011-scalling-platform-h.png)

1. **Vertical, scale up:** diagram mein single cloud machine ka box bada hai. Zyada CPU/RAM milti hai, par us machine ka crash app ko rok sakta hai. Ise single point of failure kehte hain.
2. **Horizontal, scale out:** diagram mein load balancer ke peeche four backend servers hain, har ek ke paas `AUTH` aur backend logic hai. Servers common database se baat karte hain. Server 1 crossed out hai, toh load balancer healthy servers 2–4 ko traffic bhej sakta hai.

Ek bada billing counter vertical hai. Zyada billing counters kholna horizontal hai.

### Vertical board, step by step

1. Client DNS aur IP/Port use karke incoming request bhejta hai.
2. Board par ek bada cloud/server box hai. Uske andar video server, IP, AUTH aur backend code hain.
3. CPU aur RAM badhane se wahi server zyada work handle kar sakta hai.
4. Server DB se baat karta hai aur response client ko bhejta hai.
5. Is layout mein app ka ek server down ho, toh us server par dependent request path ruk sakta hai. Ye **single point of failure** ka example hai.

### Horizontal board, step by step

1. Browser ab **LB** yani Load Balancer tak request bhejta hai.
2. LB ke right par servers **1, 2, 3, 4** hain. Har box app backend aur auth dikhata hai.
3. Board par server 1 ka red cross uski unavailability dikhata hai.
4. Load balancer requests ko remaining healthy server instances mein send kar sakta hai.
5. Server group arrows ke through shared DB se baat karta hai. Response request handle karne wale server se wapas jaata hai.

### Counter analogy

Ek cashier ko faster machine dena vertical hai. Four counters kholkar customers ko available counter par bhejna horizontal hai. Four counters waale diagram mein common stockroom shared DB hai, isliye diagram specifically app servers ki scaling illustrate karta hai.


### Real-life example — Result day traffic spike

Exam result open hote hi regular 200 users ki jagah thousands of students same time portal refresh karte hain. Team ko application server capacity badhani hai.

1. Pehle slow part observe karo. App CPU saturated ho toh compute scaling sensible hai. Shared DB already slow ho toh extra app servers usko aur requests bhej sakte hain.
2. Vertical approach: same server ko more CPU/RAM. Diagram mein box bada hai, incoming flow prominent same server se guzarta hai.
3. Horizontal approach: multiple app instances behind Load Balancer. Requests ek chosen healthy server ko milti hain. Board ke Server 1 crossed-out example mein Servers 2–4 available hain.
4. User ek result view karte waqt uska request healthy server handle kar sakta hai. Shared DB results ka source rahta hai.
5. After scaling, app availability aur backend/DB time measure karna helpful hai. Server count ya CPU size outcome ka intermediate metric hai.
6. Both board diagrams reproduce karte waqt DNS/client, response arrow aur DB ko preserve karo. Scaling change mainly between client and app servers hai.

Vertical single machine diagram aur horizontal group dono ko dekho. Horizontal app tier failure tolerate kar sakta hai jab remaining components reachable hon.

### Markdown diagram

```mermaid
flowchart TB
  subgraph V["Vertical scaling"]
    A["Browser"] --> B["One bigger server with AUTH and backend"]
    B <--> C["Database"]
  end
  subgraph H["Horizontal scaling"]
    D["Browser"] --> E["Load Balancer"]
    E -.->|"Unavailable"| F["Server 1 down"]
    E --> G["Server 2"]
    E --> H3["Server 3"]
    E --> I["Server 4"]
    G <--> J["Shared database"]
    H3 <--> J
    I <--> J
  end
```

Plain-text flow: Browser request → Load Balancer → Healthy server 2 3 or 4 → Shared DB → Response.

## Code/Formula Breakdown

Vertical: `Client ⇄ bigger server ⇄ DB`. Horizontal: `Client ⇄ Load balancer ⇄ healthy server ⇄ DB`. DNS lookup aur response ka browser flow pehle jaisa rehta hai.

| Feature | Vertical board | Horizontal board |
| --- | --- | --- |
| Machine arrangement | Ek bigger server | Four app server instances |
| Front of backend | Client request path | Load balancer |
| Failed app server example | Single server path affected | Crossed-out Server 1 skip karke 2–4 handle kar sakte hain |
| Data | Server talks to DB | Server group talks to shared DB |


## Key Takeaways

- Scale up hardware capacity badhata hai.
- Scale out requests baantne aur single app server failure handle karne mein help karta hai.

**Course sources** [Screenshot 0011-scalling-platform-v](../0011-scalling-platform-v.png) · [Screenshot 011-scalling-platform-h](../011-scalling-platform-h.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
