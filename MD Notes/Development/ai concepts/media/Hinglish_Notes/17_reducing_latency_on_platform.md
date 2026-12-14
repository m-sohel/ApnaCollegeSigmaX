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
