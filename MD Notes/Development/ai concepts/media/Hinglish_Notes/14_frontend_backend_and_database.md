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
