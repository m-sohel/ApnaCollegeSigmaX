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


## Code/Formula Breakdown

Polling: `C → S` request, `S → C` response, phir repeat. WebSocket: `C ⇄ S` ek open connection, jiske through dono sides zaroorat padne par message bhej sakti hain.

`Polling: C → S (check), S → C (result), repeat`

`WebSocket: C ⇄ S (existing open connection, independent messages)`


## Key Takeaways

- Polling mein client baar-baar check karta hai.
- WebSocket two-way connection se live updates push ho sakte hain.

**Course sources** [Screenshot 013-live-streaming-on-platform](../013-live-streaming-on-platform.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
