# Live Streaming on Platform

## Quick Summary

Real-time updates ke liye diagram polling aur WebSocket ka message flow compare karta hai.

## Detailed Notes (with analogies)

![Polling and two-way WebSocket message arrows](../013-live-streaming-on-platform.png)

Left side par `C` client aur `S` server hai. Har update ke liye client request bhejta hai aur server reply deta hai. Ye polling hai. Socho baar-baar poochna ki score badla kya.

Right side par WebSocket connection open rehta hai. Dono directions mein messages ja sakte hain. Red arrows dikhate hain ki server bina nayi client request ke updates push kar sakta hai. Ise open phone call jaisa samjho.

### Left board — request/response pairs

1. Vertical **C** line client hai aur **S** line server.
2. First right arrow request hai.
3. Left arrow response hai.
4. Same pattern repeatedly draw hua hai. Polling mein har check client ki request se start hota hai.
5. New update polls ke beech aaye toh client next check mein dekh sakta hai.

### Right board — open two-way connection

1. Client aur server WebSocket connection establish karte hain.
2. Dono ends connection open rakhkar messages bhej sakte hain.
3. Board par right-pointing arrows client-to-server messages hain.
4. Left-pointing aur red arrows server-to-client pushes highlight karte hain. Server multiple updates bhej sakta hai bina har update par new poll ke.

### Live class example

Player page ke saath live status use karo. Polling mein client poochta hai, “new update?” WebSocket example mein server update hote hi connected client ko notify kar sakta hai. Class analogy mein baar-baar door knock karke poochna polling jaisa hai. Ek open conversation mein update bataana WebSocket jaisa hai.


### Real-life example — Live match score on a video page

Score changes unpredictable times par hote hain. Browser ko whenever score changes update dikhana hai.

1. Polling example: browser every 5 seconds server se current score maangta hai. Score unchanged ho tab bhi request and reply.
2. Change first check ke immediately baad aaye toh next check tak lagbhag poora polling interval wait ho sakta hai. Server aur network time extra hai.
3. WebSocket approach: open bidirectional connection. Server score change par update push karta hai. Client bhi message bhej sakta hai while connection remains open.
4. Suspended tab ya connection drop ka practical case samjho. Reconnect hone par latest scoreboard state pull karke display reconcile ho sakta hai.
5. Polling diagram ke arrows pair mein hain, request ke response. WebSocket board ki multiple left arrows consecutive server pushes show karti hain.
6. Lecture ke screenshot ka focus real-time message delivery hai. Live player ke actual media transport ki choice screenshot mein specified nahi.

Polling simple status check ke liye enough ho sakti hai. Fast event push ke use case mein open two-way connection ka benefit visible hota hai.

### Markdown diagram

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  rect rgb(230, 240, 250)
    Note over C,S: Polling
    C->>S: Any score update?
    S-->>C: Current score
    C->>S: Check again
    S-->>C: Updated score if available
  end
  rect rgb(240, 248, 230)
    Note over C,S: WebSocket
    C->>S: Open connection
    S-->>C: Connection ready
    S->>C: Push score update
    S->>C: Push next score update
    C->>S: Optional client message
  end
```

Plain-text flow: Open WebSocket → Server receives new score → Server pushes update → Browser updates scoreboard.

## Code/Formula Breakdown

Polling: `C → S` request, `S → C` response, phir repeat. WebSocket: `C ⇄ S` ek open connection, jiske through dono sides zaroorat padne par message bhej sakti hain.

`Polling: C → S (check), S → C (result), repeat`

`WebSocket: C ⇄ S (existing open connection, independent messages)`


## Key Takeaways

- Polling mein client baar-baar check karta hai.
- WebSocket two-way connection se live updates push ho sakte hain.

**Course sources** [Screenshot 013-live-streaming-on-platform](../013-live-streaming-on-platform.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
