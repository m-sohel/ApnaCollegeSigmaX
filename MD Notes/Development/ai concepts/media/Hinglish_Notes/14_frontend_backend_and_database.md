# Frontend, Backend & Database

## Quick Summary

Frontend screen par dikhne wala part hai. Backend app ke rules chalata hai. Database data save karta hai.

## Detailed Notes (with analogies)

![Frontend, backend and database board diagram](../009-front-backend-db.png)

- **Frontend:** HTML, CSS aur JavaScript browser mein chalte hain. Diagram React.js ko frontend se jodta hai.
- **Backend:** cloud server par Node.js JavaScript chalata hai aur Express API requests handle karta hai.
- **Database:** diagram MySQL aur MongoDB dikhata hai. MERN mein MongoDB use hota hai. MERN ka order MongoDB, Express, React, Node.js hai.
- **API:** backend ke supported requests ka menu samjho. Restaurant mein customer order deta hai, kitchen process karta hai aur storage se ingredients milte hain.

### Diagram ko left, center aur right mein padho

1. **Left:** browser, DNS aur IP/Port label. Client server ko request bhejta hai. Basic page assets browser par load hoke frontend bante hain.
2. **Frontend circle:** React.js handwritten label frontend se connect hai. UI video cards ya buttons dikhati hai aur actions par requests bhej sakti hai.
3. **Center:** cloud server box ke andar backend code hai. **Node.js** runtime hai. **Express** backend mein HTTP routes handle karta hai.
4. **Right:** DB cylinder se server ke dono arrows data read/write ka idea dikhate hain. MySQL aur MongoDB dono board par examples hain. MERN project MongoDB use karta hai.
5. **MERN:** MongoDB, Express, React, Node.js ka combination. React browser side aur Express/Node server side fit hote hain.

### Page aur data request ka example

Pehle browser app load karta hai. Fir React ko video list dikhane ke liye data chahiye, toh API request bhejta hai. Server DB se records fetch karke response deta hai. React response padhkar video cards dikhata hai. User ko ek screen dikhti hai, par assets laana, rule apply karna aur records read karna alag jobs hain.

Restaurant analogy mein menu/UI frontend, order handle karne ki process backend aur stored ingredients DB jaisa role play karte hain.


### Real-life example — Library website par available books dekhna

Student “Available books” tab click karta hai. Browser ko latest availability dikhani hai. Book records page ke saath permanently hard-code karne ki jagah DB mein maintain hote hain.

1. React shows tab, loading state aur then book cards. Ye front-end presentation aur interaction hai.
2. Browser API ke through data maangta hai. API path supported contract hai; user ko DB credentials dene ki zaroorat nahi.
3. Express route backend logic run karta hai. Backend deciding rules ko apply kar sakta hai, jaise available record return karna.
4. Node runtime mein backend MongoDB se matching data read karta hai. Field missing ya empty result ho toh backend meaningful response banata hai.
5. React received data render karta hai. Database record update ne UI change ko possible banaya. Screen pe dekhne ke liye frontend ko updated response chahiye.
6. Same sequence DevTube mein book records ki jagah video records aur example endpoint GET /api/videos use karta hai.

Agar API correct records return karti hai par UI stale hai, frontend update inspect karo. Agar API records hi missing hain, backend/database trace karo.

### Markdown diagram

```mermaid
flowchart TD
  N0["React browser"] --> N1["Express API route"] --> N2["Node backend run"] --> N3["MongoDB records"] --> N4["JSON response"] --> N5["React updates visible list"]
```

Plain-text flow: React browser → Express API route → Node backend run → MongoDB records → JSON response → React updates visible list.

## Code/Formula Breakdown

1. Browser `GET /api/videos` bhejta hai.
2. Express route backend handler ko call karta hai.
3. Backend video data database se padhta hai.
4. Response milne par React list dikhata hai.

### `GET /api/videos` ko trace karo

| Hop | Kya hota hai |
| --- | --- |
| Browser React view → Express | API route ko GET request milti hai |
| Express/Node → Database | Backend persisted video records read karta hai |
| Database → Backend | Data result milta hai |
| Backend → React view | API data response jata hai aur UI update hoti hai |


## Key Takeaways

- Browser UI aur backend business logic ki responsibilities alag hain.
- Backend app data ke liye database se baat karta hai.

**Course sources** [Screenshot 009-front-backend-db](../009-front-backend-db.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
