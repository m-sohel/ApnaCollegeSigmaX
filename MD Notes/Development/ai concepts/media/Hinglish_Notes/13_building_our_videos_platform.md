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
