# Securing our Platform

## Quick Summary

WAF, API Gateway, rate limiting aur backend input sanitization request path mein protection ki layers add karte hain.

## Detailed Notes (with analogies)

![Security diagram with WAF, gateway, rate limiting and input sanitization](../014-securing-platform.png)

1. **WAF (Web Application Firewall):** incoming web traffic filter karta hai.
2. **API Gateway:** API requests ka entry point. Slide iske saath rate limiting dikhati hai, example `100 requests/minute` ke aas-paas.
3. **Load balancer:** request ko backend servers mein distribute karta hai.
4. **Backend:** auth check karta hai aur input validate/sanitize karta hai. Server Redis aur database access kar sakta hai.

Ise gate, reception aur counter ki checks jaisa samjho. Har stop ka apna kaam hai.

### Request ke security checkpoints

1. **Browser and DNS:** client destination resolve karta hai, phir diagram mein incoming request first filter tak jaati hai.
2. **WAF:** Web Application Firewall incoming web traffic ko rules ke basis par filter karta hai.
3. **API Gateway:** API ka entry point. Diagram rate limiting ko Gateway ke niche rakhta hai. Board ka example minute mein roughly 100 requests ka threshold hai.
4. **Load Balancer:** accepted traffic ko backend servers mein distribute karta hai. Servers 1–4 alag boxes hain.
5. **Backend AUTH:** user identity aur requested action ki access permission check karta hai.
6. **Input sanitization:** top arrow backend par input handling ko highlight karta hai. Backend input ki expected shape/values validate karta hai aur jahan relevant ho safe handling apply karta hai.
7. **Data stores:** backend Redis cache aur DB se baat karta hai. Board ke delay examples bhi isi flow par marked hain.

### Same entry, do actions

`GET /api/videos` list maangta hai. `DELETE /api/videos/v1` specific video par state-changing action hai. Gate layers traffic check kar sakti hain, aur backend exact user/action permission decide karta hai. Building analogy mein gate, reception aur authorized room access ke checks ko ek saath yaad rakho.


### Real-life example — School video library mein admin delete

Teacher old uploaded lesson remove karna chahta hai. Same platform par students video list read kar rahe hain aur normal traffic gate se aata hai.

1. WAF front side par incoming web traffic ke filtering rules apply karta hai. Allowed request forward ho sakti hai.
2. Gateway API request receive karta hai aur configured limit check kar sakta hai. Lecture board ka requests/minute label teaching example hai.
3. Load Balancer healthy backend choose karta hai. Security decisions backend ki specific role and input checks se complete hote hain.
4. GET /api/videos listing request hai. DELETE /api/videos/v1 ek specific record affect karta hai. Auth identity aur permission dono check karo.
5. API route expected video ID form validate karta hai. Delete allowed hone par DB mutation ho sakti hai. Subsequent list ke cache state ka bhi application ko dhyan rakhna hai.
6. Reviewing such design mein check karo each layer ka scope: edge traffic filter, rate guard, server selection, user action permission and input.

Authorized teacher ke valid request aur viewer ke same request ka difference backend permission decision par dikhega.

### Markdown diagram

```mermaid
flowchart LR
  C["Client"] --> W["WAF"]
  W --> G["API Gateway"]
  G -.-> R["Per-minute rate limit"]
  G --> L["Load Balancer"]
  L --> A{"Backend AUTH and input checks"}
  A -->|"Allowed"| D["Cache or database"]
  A -->|"Denied"| X["Reject request"]
```

Plain-text flow: Client request → WAF → API Gateway checks limit → Load Balancer → Backend AUTH and input handling → Cache or database.

## Code/Formula Breakdown

- `GET /api/videos` video list maangta hai.
- `DELETE /api/videos/v1` video ID `v1` delete karne ka request hai. Backend ko action ki permission check karni hai.
- Rate limit example ek minute ki request count ko cap karta hai.

### Rate limit ka example reading

Agar ek minute ke window mein requests count ho rahi hain, gateway configured limit cross hone par additional requests ko throttle ya reject kar sakta hai. Screenshot example ko universal production setting ki tarah apply karne ki zaroorat nahi. App apni limit choose karta hai.


## Key Takeaways

- Protection request ke multiple points par lagti hai.
- Backend ko permissions aur input khud check karne hote hain.

**Course sources** [Screenshot 014-securing-platform](../014-securing-platform.png) · [Architecture diagram (PDF p. 5)](../docs/UnderstandingSystems_Lec1.pdf#page=5)
