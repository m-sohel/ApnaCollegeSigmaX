# Introduction — Understanding Systems

## Quick Summary

Is module mein DevTube jaise video platform ko browser se database tak step by step build hote dekhenge.

## Detailed Notes (with analogies)

Socho ek cinema hall ko pehle lobby, screen aur ticket counter mein todkar samajhte ho. Waise hi video app mein pehle client-server dekho, phir app layers, access control, scaling, latency, live updates, security aur AI integration.

### Ek video app ke saath poora module follow karo

| Lecture | Video platform mein sawaal |
| --- | --- |
| How does the Internet work? | Browser server ko dhoondhkar request kaise bhejta hai? |
| Building our Videos Platform | Cloud machine par app run ho toh flow kaise dikhega? |
| Frontend, Backend & Database | Screen, API aur permanent data kis part mein hain? |
| Access Control | User kaun hai aur woh action kar sakta hai? |
| Scaling | Traffic badhne ya ek server down hone par requests kaise handle hongi? |
| Reducing Latency | Repeated data aur distant files ke liye wait kaise kam hoga? |
| Live Streaming | Client aur server live updates kaise exchange karenge? |
| Securing | Incoming traffic, limits aur input checks kahan lagte hain? |
| Architecture Overview | Ye boxes ek diagram mein kaise connect hote hain? |
| AI Integrated System | Backend model, transcripts aur tools ke saath kaise kaam kar sakta hai? |

Socho tum video browse kar rahe ho. List screen par dikhana frontend ka kaam hai. List ka data mangwana API call hai. Kisi video ko delete karne par rules check karna backend ka kaam hai. Ye same example badhte hue traffic, latency aur permissions ko connect karta hai.


### Real-life example — Coaching platform ka launch day

100 students normally videos dekhte hain. Exam revision slot announce hote hi kaafi students same hour login karte hain aur video list open karte hain.

1. Browser DNS se address resolve karta hai aur frontend assets laata hai. App open hone ke baad video records API se aate hain.
2. Backend authenticated users ka access check karta hai. Video list aur delete permission alag actions hain.
3. More demand par team vertical ya horizontal scaling diagram se choice reason kar sakti hai. Extra servers ke saath Load Balancer healthy backend choose karega.
4. Redis repeated listing work ko reduce kar sakta hai. CDN static/video asset copies users ke paas serve karta hai. Dono metrics alag check karo.
5. Live classroom status ke liye polling aur WebSocket flows compare karo. Real-time connection ko live video bytes ka universal delivery protocol assume mat karo.
6. Final platform mein gateway, WAF, auth, cache aur database ke checks trace karo. AI transcript question ko existing route par add karna later step hai.

Agar report ho ki page opens but video buffers, frontend load aur video asset delivery alag timings se investigate karo.

### Markdown diagram

```mermaid
flowchart TD
  N0["Browser and DNS"] --> N1["Platform entry"] --> N2["Backend auth and logic"] --> N3["Cache and database"] --> N4["Video UI or AI answer"]
```

Plain-text flow: Browser and DNS → Platform entry → Backend auth and logic → Cache and database → Video UI or AI answer.

## Code/Formula Breakdown

Module ka flow: internet → video platform → frontend/backend/database → access control → scaling → latency → live streaming → security → architecture → AI integration.

### Do requests poore module mein carry karo

1. `GET /api/videos` se video list maango.
2. `DELETE /api/videos/v1` se ek specific video delete karne ka request do.

Read request se data flow trace karo. Delete request se auth aur permission ka role samjho. Final architecture mein dono same entry layers se ja sakte hain, aur backend action ke hisaab se checks apply karta hai.


## Key Takeaways

- Har layer ka ek clear kaam hai.
- Final diagram pehle ke concepts ko ek flow mein jodta hai.

**Course sources** [Screenshot 002](../002.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
