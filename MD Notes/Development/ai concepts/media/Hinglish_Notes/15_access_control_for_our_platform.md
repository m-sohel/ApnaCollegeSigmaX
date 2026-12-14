# Access Control for our Platform

## Quick Summary

**Authentication** identity verify karta hai. **Authorization** action ki permission check karta hai.

## Detailed Notes (with analogies)

![Platform auth, HTTP and HTTPS board diagram](../010-access-control-for-platform.png)

Socho building ke gate par ID check authentication hai. Us ID se kaunse room mein ja sakte ho, ye authorization hai.

Slide mein `AUTH` backend box ke andar hai. Browser request bhejta hai, backend identity aur required permission check karta hai, phir zaroorat ho toh database use karta hai. Password ko one-way hash ke roop mein store karte hain. HTTPS network par data encrypt karta hai.

### Auth box mein do questions

**Authentication:** login request mein backend credentials verify karta hai aur user ki identity establish karta hai. Board ka first handwritten point isi ko label karta hai.

**Authorization:** identity pata hone ke baad backend check karta hai ki requested action us user ko allowed hai. Example ke liye, logged-in viewer videos dekh sakta hai. Kisi specific video ko delete karne ke liye backend ko us action ka access check karna hai.

### HTTP aur HTTPS labels

Board pe HTTP aur HTTPS dono likhe hain. HTTPS transit mein browser aur server ke beech data encrypt karta hai. Authentication aur authorization backend mein decisions hain. Password storage mein PDF one-way hashing batata hai. Login pe password verification stored hash ke against hoti hai.

### Request example

1. User login form fill karta hai.
2. Browser HTTPS par credentials backend ko bhejta hai.
3. Backend identity verify karta hai.
4. User baad mein protected action request karta hai.
5. Backend check karta hai ki action us identity ke liye allowed hai.
6. Allowed action ke liye DB operation ho sakta hai aur response client ko milta hai.

Gate par ID aur room ke access ko alag checkpoints samjho. Ek check pass hona agla check pass hone ki guarantee nahi deta.


### Real-life example — Student portal mein mark sheet access

Student login karta hai aur marks page open karta hai. Teacher bhi login karta hai aur marks edit kar sakta hai. Dono authenticated hain, par permissions different hain.

1. Login request HTTPS par travel karti hai. Data-in-transit protection browser/server link ke liye hai.
2. Backend identity verify karta hai. Password hashing one-way verification ka concept hai; stored hash ko original password ki tarah recover karne ki expectation nahi hoti.
3. “Read my marks” aur “Edit another student's marks” different authorization decisions hain. Backend action aur target record dono consider karta hai.
4. UI edit button hide kar sakti hai, par decision backend request par apply hota hai. Button visibility access proof nahi hai.
5. Allowed request DB read/update kar sakti hai. Denied request target record change nahi karegi.
6. DevTube example mein viewer access aur video deletion ko same roles distinction ke saath map karo.

Real-life ID badge person ki identity batata hai. Badge se staff-only room khol sakte ho ya nahi, woh authorization decide karta hai.

### Markdown diagram

```mermaid
flowchart TD
  N0["Request over HTTPS"] --> N1["Backend authenticates identity"] --> N2["Backend checks permission"] --> N3["Allowed action touches DB"] --> N4["Response"]
```

Plain-text flow: Request over HTTPS → Backend authenticates identity → Backend checks permission → Allowed action touches DB → Response.

## Code/Formula Breakdown

Protected request ka flow: HTTPS request → authentication → authorization → allowed action → response. Hash password verification mein kaam aata hai aur HTTPS data transfer ke time protection deta hai.

### Board reread

`Client + DNS lookup → Server with AUTH → DB when needed → Client response`

AUTH box orange server rectangle ke andar hai. Video/DB arrows dikhate hain ki permission aur data access backend flow ka hissa hain.


## Key Takeaways

- Identity check aur permission check dono zaroori hain.
- Password storage mein hashing use hoti hai.

**Course sources** [Screenshot 010-access-control-for-platform](../010-access-control-for-platform.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
