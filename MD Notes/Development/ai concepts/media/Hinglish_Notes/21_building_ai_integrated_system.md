# Building AI Integrated System

## Quick Summary

Slide existing platform architecture dikhati hai. Lecture PDF batata hai ki backend se AI feature kaise jud sakta hai aur app kaise ship hota hai.

## Detailed Notes (with analogies)

![Existing platform diagram from AI integration lecture](../016-ai-integration-on-platform.png)

- **Docker** app aur dependencies ko container mein pack karta hai.
- **Kubernetes** containers ko manage, restart, scale aur update karta hai.
- **CI/CD** push ke baad checks automate karta hai aur passing change deploy kar sakta hai.
- **LLM API** backend ko text generate ya understand karne ke liye model call karne deti hai.
- **RAG (Retrieval-Augmented Generation)** relevant data, jaise video transcript, retrieve karke model ko answer se pehle deta hai.
- **Agentic AI** multi-step task plan karke tools use kar sakta hai.
- **MCP (Model Context Protocol)** tools aur data connect karne ka common standard hai, jaise databases, APIs aur files ke liye common plug.

Video ke question par relevant transcript khojna aur model ko dena open-book answer jaisa hai.

### Existing board + AI workflow

Screenshot existing flow preserve karta hai: client DNS se address resolve karta hai, request WAF, API Gateway aur LB se backend tak jaati hai. Servers par AUTH aur input sanitization hai. Redis aur DB backend ke paas hain. PDF AI aur deployment concepts isi lecture group mein deta hai.

1. **LLM API:** backend text task ke liye model call karta hai. Video example mein question ka answer ya transcript ka summary generate ho sakta hai.
2. **RAG:** relevant transcript ya relevant part pehle retrieve karo. User question ke saath ye context model ko do. Model ko apne platform ke data ke basis par answer banane ka input milta hai.
3. **Agentic AI:** task ko multiple steps mein handle kar sakta hai. Example: suitable video transcript dhoondho, relevant section read karo, phir response compose karo. Tools use task mein help karte hain.
4. **MCP:** standard way se AI app ko tools aur data, jaise API, files aur database interfaces, se connect karne ka protocol.
5. **Docker:** app aur runtime dependencies container mein pack karo.
6. **Kubernetes:** containers ki scaling, restarts aur updates manage karo.
7. **CI/CD:** code push par build/test checks automate ho sakte hain. Passing change delivery/deployment workflow mein ja sakta hai.

Open-book analogy mein document retrieval relevant page kholne jaisa hai. Model answer likhne wala step hai. MCP standard connector ka role play kar sakta hai.


### Real-life example — Video Q&A assistant inside a course portal

Student poochta hai “Teacher ne horizontal scaling kab explain ki?” Transcript mein relevant lines available hain. Platform backend se grounded reply banana goal hai.

1. Existing browser request path through gateway and load balancer use karo. Backend check karta hai student video access kar sakta hai.
2. RAG retrieval step matching transcript passage nikaalta hai. Video title, timestamp and exact passage answer ke context mein send ho sakte hain.
3. LLM API question plus passage input leta hai. Backend generated answer retain/check kar sakta hai and browser show karta hai.
4. Agentic flow mein tool-driven multiple steps possible hain: find candidate video, read matching transcript, collect timestamps then compose. Fixed single retrieve-then-answer flow RAG ka straightforward example hai.
5. MCP tool/data connection standard hai. Connection allow hona automatically user's permission prove nahi karta. Backend intended access scope decide karta hai.
6. Docker app package kar sakta hai. Kubernetes app containers run, restart and scale karta hai. CI/CD changes test aur deployment workflow automate kar sakta hai. Ye shipping roles AI answer ki individual generation se separate hain.

Agar relevant passage nahi milta, grounded answer ko missing evidence signal karna useful hai. Model ka plausible timestamp original transcript verification replace nahi karta.

### Markdown diagram

```mermaid
flowchart LR
  C["Student asks question"] --> G["Existing app entry path"]
  G --> B["Backend checks access"]
  B --> R["Retrieve transcript passages"]
  R --> P["Question and retrieved evidence"]
  P --> L["LLM API"]
  L --> V["Backend returns answer"]
  V --> C
  T["Optional MCP-connected tools"] -.-> R
```

Plain-text flow: Student question → App checks access → Retrieve transcript → LLM API uses question and passage → Answer with timestamp.

## Code/Formula Breakdown

Screenshot ka path `Client → WAF → API Gateway → Load balancer → Backend` hai. PDF ke AI concepts se ek flow banta hai: `Backend → relevant transcript retrieve → LLM API ko question + context → response`. AI call screenshot mein alag box ke roop mein dikhayi nahi gayi hai.

### Transcript answer ka traced example

`Question → existing app entry path → backend → retrieve transcript passages → LLM API(question + passages) → backend answer → browser`

Original board par context store, MCP ya LLM API ke separate boxes visible nahi hain. Ye flow PDF mein described concepts ko video example se connect karta hai.


## Key Takeaways

- Backend AI ko app ke data aur request flow se jod sakta hai.
- RAG context deta hai, Agentic AI steps execute kar sakta hai aur MCP tools/data connect karta hai.

**Course sources** [Screenshot 016-ai-integration-on-platform](../016-ai-integration-on-platform.png) · [Understanding Systems PDF](../docs/UnderstandingSystems_Lec1.pdf)
