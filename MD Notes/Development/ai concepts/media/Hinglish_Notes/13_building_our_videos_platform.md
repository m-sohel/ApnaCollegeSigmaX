# Building our Videos Platform

## Quick Summary

Video platform ka basic setup ek browser aur cloud machine par chalne wala server hai.

## Detailed Notes (with analogies)

![Browser to cloud-hosted video platform](../008-building-vdo-platform-like-yt.png)

Cloud provider se server rent kar sakte ho. PDF AWS, GCP aur Azure ke examples deta hai. Ise apna computer ghar par hamesha on rakhne ki jagah data center mein ek running machine rent karna samjho.

Diagram mein Chrome client DNS lookup karta hai. Browser IP aur port ke through cloud machine ke video app server ko HTTP request bhejta hai. Server HTML, CSS aur JavaScript bhejta hai.

### Board ke har box ka kaam

- **Client:** Chrome ka icon browser ko represent karta hai. User platform open karta hai.
- **DNS:** browser domain naam se destination IP resolve karta hai. Board par “IP + Port” connection target dikhata hai. Port URL ya protocol default se aa sakta hai.
- **Cloud provider:** AWS, GCP aur Azure PDF ke examples hain. Data center mein rented machine app ko online run kar sakti hai.
- **Cloud machine / Server (IP):** orange box mein video icon app ko represent karta hai. Server process request sunta hai.
- **HTTP:** board ke corner mein likha protocol browser aur server ke beech request/response ke rules batata hai.
- **HTML, CSS, JS:** response ke baad browser yeh files use karke visible app ready karta hai.

### Pehli visit ka walkthrough

Socho kisi friend ko video platform ka link diya. Friend ka browser domain resolve karta hai. Phir server pe request bhejkar app ka page laata hai. Page ke structure, design aur logic client par load hote hain. Agle lecture mein isi flow ke beech frontend, backend code aur DB ke boxes add honge.

Cloud ko rent wale shop space jaisa samjho. Machine ek assigned location hai. Us par chalne wala app customer requests handle karta hai.


### Real-life example — Placement webinar app ki hosting

College placement cell private laptop se webinar information site run karti thi. Laptop off hone par students site access nahi kar paate the. Team app ko cloud machine par run karne ka flow plan karti hai.

1. Cloud machine ek rented running environment deti hai. App server process wahan start hona chahiye. Machine available hona aur process healthy hona separate conditions hain.
2. Domain ko deployment address se map karo. Browser IP resolve karke service port se connect karta hai.
3. Request aane par backend HTML, CSS aur JavaScript files deliver kar sakta hai. Browser create/render step user device par hota hai.
4. Initial deployment check remote device se karo. Server personally open ho jaana kaafi nahi jab students DNS name se aate hain.
5. App response aur data freshness separately confirm karo. Cloud hosting se permanent data storage arrangement automatically define nahi hota. Agla lecture DB ko architecture mein add karta hai.

Live hosting ka minimum path domain, running service aur successful response hai. Har arrow ko independently test kar sakte ho.

### Markdown diagram

```mermaid
flowchart TD
  N0["Cloud machine runs app"] --> N1["Domain resolves to destination"] --> N2["Student browser sends request"] --> N3["App returns web files"] --> N4["Browser shows site"]
```

Plain-text flow: Cloud machine runs app → Domain resolves to destination → Student browser sends request → App returns web files → Browser shows site.

## Code/Formula Breakdown

`DNS → IP` address lookup hai. Diagram `IP + Port` ko connection destination ke roop mein dikhata hai. Port URL ya protocol ke default se bhi choose ho sakta hai. `Client → Server → Client` request-response ka round trip hai.

### Step-by-step routing

1. Domain enter karo.
2. DNS se IP resolve hota hai.
3. Browser IP aur service port par request bhejta hai.
4. Cloud app server response deta hai.
5. Browser returned HTML/CSS/JS render aur run karta hai.


## Key Takeaways

- Cloud hosting server ko online rakhti hai.
- Browser aur server HTTP/HTTPS ke rules follow karte hain.

**Course sources** [Screenshot 008-building-vdo-platform-like-yt](../008-building-vdo-platform-like-yt.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
