# How does the Internet work?

## Quick Summary

Browser **client** hai, request bhejta hai. **Server** request handle karke response deta hai.

## Detailed Notes (with analogies)

![Internet diagram with client, DNS, IP, server response and ISP](../007-how-internet-works.png)

1. User browser mein `amazon.com` type karta hai. ISP internet connection deta hai. Slide mein ISP se nikli lines connections ko represent karti hain.
2. DNS domain ko IP address mein resolve karta hai. DNS ko phonebook samjho, naam se number milta hai.
3. Browser destination address par HTTP/HTTPS request bhejta hai. IP machine tak pahunchata hai aur port us machine par service select karta hai.
4. Server HTML, CSS aur JavaScript jaisa response bhej sakta hai. Browser usse page dikhata hai.

### Board ka upper-left diagram

Client se server tak right-pointing arrow par **Req** hai. Server se client ki taraf left-pointing arrow par **Res** hai. Browser initiate karta hai aur server reply karta hai. Ek website visit mein browser page aur referenced files ke liye multiple requests bhi bhej sakta hai.

### Domain se page tak

1. Browser mein `amazon.com` type hota hai. User ko yaad rehne wala naam domain hai.
2. Board ka arrow **DNS (d → ip)** tak jaata hai. DNS domain lookup se IP address resolve hota hai.
3. Browser us address par network connection banata hai. IP destination tak le jaata hai. Port machine par service select karta hai. PDF ka `:3000` example isi idea ko dikhata hai.
4. Browser HTTP ya HTTPS rules mein request bhejta hai. HTTPS transit mein encrypted request aur response deta hai.
5. Board ke right side par example server box aur IP label hai. Server ki taraf se client ko HTML, CSS aur JS wali response arrow wapas aati hai.
6. Browser HTML se page structure read karta hai, CSS se present karta hai aur JavaScript se interactions chala sakta hai.

### ISP aur DNS ko alag roles do

ISP internet connectivity deta hai. DNS domain lookup ka system hai. Phone analogy mein connection service aur number dhoondhne wali directory ke roles alag samjho. Board ka `142.250.183.14` yahan lesson ka diagram label hai. PDF ke examples `49.36.12.8` aur `devtube.com` bhi isi relationship ko practice karwate hain.


## Code/Formula Breakdown

Board par `142.250.183.14` diagram ka example label hai. PDF mein IP `49.36.12.8`, port `:3000` aur domain `devtube.com` examples hain. `Req` browser se server jaata hai aur `Res` wapas browser tak aata hai.

### Arrows ka direct reading

| Board ki line | Meaning |
| --- | --- |
| Client → DNS | Domain se destination address resolve karo |
| Client → Server | IP/port destination par HTTP(S) request |
| Server → Client | Web assets ya requested data response |
| ISP se connections | Internet access ka role |


## Key Takeaways

- DNS naam se IP dhoondhta hai.
- HTTPS request aur response ko transit mein encrypt karta hai.

**Course sources** [Screenshot 007-how-internet-works](../007-how-internet-works.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
