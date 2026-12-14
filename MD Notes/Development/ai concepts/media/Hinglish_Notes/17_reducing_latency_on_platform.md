# Reducing Latency on Platform

## Quick Summary

**Latency** delay hai. Cache repeated work bachata hai aur CDN content ko users ke paas laata hai.

## Detailed Notes (with analogies)

![Latency diagram with Redis cache, database and CDN locations](../012-reduce-latency-on-platform.png)

Slide mein client se server side tak `50–100 ms` aur backend se database tak `<10 ms` likha hai. Ye diagram ke example timings hain. Zyada physical distance se delay badh sakta hai.

**Redis** fast in-memory cache hai. Jaise frequently used notebook desk par rakho aur har baar cupboard se nikaalne ka time bachao. **CDN** file copies alag regions mein rakhta hai. Globe par circles nearby locations se files serve karne ka idea dikhate hain.

### Screen par do delay markers

Browser se server side jaane wale arrow ke paas `50–100 ms` likha hai. Backend aur DB ke arrows ke paas `<10 ms` hai. Ye board ke illustrative values hain. Latency time-to-travel/delay batati hai. Long physical distance se transfer ko aur time lag sakta hai.

### Redis cache ko follow karo

1. Browser request LB tak bhejta hai, jo backend server choose karta hai.
2. Server frequently requested data ke liye Redis cache check kar sakta hai.
3. **Cache hit:** data mil jaaye toh server usse response bana sakta hai.
4. **Cache miss:** server DB se data laata hai. Repeat requests ke liye result cache mein rakh sakta hai.
5. DB persisted records rakhta hai. Redis in-memory cache frequently used results quickly serve karne mein help karta hai.

### CDN globe ko padho

Board ke bottom left par globe aur alag highlighted spots hain. Ye CDN locations ka idea hai. Kisi static file ya video asset ki copies multiple regions mein rakhi ja sakti hain. User nearby CDN location se cached file le sakta hai, jisse original server tak distance baar-baar cover karna kam ho sakta hai.

Analogy: Redis counter ke paas frequently used file rakhne jaisa hai. CDN same printed material different city branches mein rakhne jaisa hai.


### Real-life example — Exam lecture do alag cities se watch karna

Mumbai aur Guwahati ke students same recorded lecture open karte hain. Platform ki catalog request fast ho sakti hai while video start still slow.

1. Request total delay ka breakdown karo. Network travel, backend work, database read aur video file transfer different parts hain. Board ke 50–100 ms aur <10 ms illustrative segment values hain.
2. Catalog title/thumbnail URL repeated read hai. Backend Redis check karta hai. Hit par cached data reuse, miss par DB read aur reusable result cache ho sakta hai.
3. Teacher title edit kare toh stale cached value ka question uthta hai. Implementation expiry ya update ke baad refresh choose kar sakti hai. Revision ke liye point: fast response aur latest data dono check karo.
4. CDN region ke closer file copy serve kar sakta hai. First cache miss case mein origin se content laana pad sakta hai.
5. Redis hit aur CDN hit same signal nahi. Redis backend data lookup fast karta hai. CDN user-facing media/static file path shorten kar sakta hai.
6. Measure sample comparison: if request segments 70 ms network, 8 ms DB, 20 ms processing, simple serial total 98 ms. DB read 8 se 2 ho toh comparable simplified total 92 ms. Real trace mein overlap aur more hops ho sakte hain.

Ask kaunsa wait reduce karna hai: video asset transfer, repeated catalog read, ya network travel. Answer cache placement guide karta hai.

### Markdown diagram

```mermaid
flowchart LR
  U["Student browser"] -->|"Media request"| C["Nearby CDN location"]
  C -->|"File cache miss"| O["Media origin"]
  U -->|"Catalog API call"| L["Load Balancer"]
  L --> B["Backend"]
  B --> R{"Redis cache hit?"}
  R -->|"Yes"| S["Return cached result"]
  R -->|"No"| D["Read database"]
  D --> W["Save reusable result and return"]
```

Plain-text flow: Student in a region → Nearby CDN for media or browser API call → Backend checks Redis → DB on cache miss → Response.

## Code/Formula Breakdown

1. Request load balancer se backend tak aati hai.
2. Cache hit par backend saved answer reuse karta hai.
3. Cache miss par backend database se data fetch kar sakta hai aur reuse ke liye cache mein rakh sakta hai.
4. CDN user ke paas wali location se cached files serve kar sakta hai.

| Item | Diagram mein location | Reason |
| --- | --- | --- |
| Redis cache | App server group ke paas purple box | Repeated data lookup fast ho sakta hai |
| DB | Green cylinder | Persistent app data |
| CDN | Bottom-left globe ke highlighted locations | Files user ke closer serve ho sakti hain |


## Key Takeaways

- Redis repeated backend reads fast bana sakta hai.
- CDN files ko user ke paas laakar network delay kam kar sakta hai.

**Course sources** [Screenshot 012-reduce-latency-on-platform](../012-reduce-latency-on-platform.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
