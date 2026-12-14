# Prompting Fundamentals

## Quick Summary

Prompt ko paanch steps mein improve karo. Har step pichhle prompt mein ek useful detail jodta hai.

## Detailed Notes (with analogies)

![Five prompting fundamentals in lecture order](../020-prompting-fundamentals.png)

1. **Task** food delivery app ke liye database design maango. Generic answer Users, Restaurants, Orders aur Payments jaisi tables de sakta hai aur SQL/NoSQL ya driver tracking guess kar sakta hai.
2. **Role** production experience wala senior backend developer. Answer relationships, indexing aur order-time prices consider kar sakta hai.
3. **Context** single-city MVP, MERN aur MongoDB with Mongoose. Customers restaurants browse, cart fill, order place aur status track karte hain. Restaurant owners menu aur order status manage karte hain. Admin third role hai. Restaurants delivery handle karte hain.
4. **Format** collections ka purpose aur key fields table mein, relationships ka short explanation aur sirf `Order` ka Mongoose schema. Answer review karna aasaan ho jaata hai.
5. **Constraints** junior ke liye two-week build, maximum six collections, order mein item price snapshot, cash on delivery, payments module excluded aur har embedding/reference choice par one-line reason.

Ise assignment brief samjho. Topic ke saath audience, scope aur expected submission format mil jaaye toh kaam clear hota hai.

### Food delivery prompt ko complete form tak build karo

1. **Task only.** “Food delivery app ka database design karo.” Model Users, Restaurants, Orders, Payments jaisi generic tables suggest kar sakta hai. SQL/NoSQL, drivers ya loyalty points ka scope guess ho sakta hai.
2. **Role.** “Production apps ke database design ka experience rakhne wale senior backend developer ki tarah answer do.” Ab relationships, indexing aur purchase-time price jaise practical points aa sakte hain.
3. **Context.** “Single-city MVP hai. Stack MERN hai aur MongoDB with Mongoose use karna hai. Users customers, restaurant owners aur admins hain. Customers restaurants browse karte hain, cart fill karte hain, orders place aur track karte hain. Owners menu manage karte hain aur order status update karte hain. Restaurants delivery khud handle karte hain.” Drivers exercise scope mein abhi include nahi hain.
4. **Format.** “Collection name, purpose aur key fields ek table mein. Collections ke relationships short explanation mein. Mongoose schema code sirf Order collection ke liye.” Format output scan aur review karna easy banata hai. PDF actual schema answer ke bajaye usko request karti hai.
5. **Constraints.** “Junior two weeks mein build kar sake. Maximum six collections. Order line mein purchase-time price save karo. Cash on delivery assume karo aur payments add mat karo. Har embedding/reference decision ka one-line reason batao.” Role, context aur format final prompt mein keep rehte hain.

Analogy: assignment pehle bas topic deta hai. Audience, scope, submission form aur time limit add hone par expected deliverable clear hota hai.


### Real-life example — Local tiffin service database design review

Single-city food delivery MVP owner orders aur restaurant menus manage karwana chahta hai. Design answer ko project constraints se review karo.

1. Task and role set karo, phir context mein MongoDB/Mongoose and the three roles capture karo. Owner menu/status, customer order tracking, admin role.
2. Delivery restaurants handle karti hain, so separate driver workflow is brief mein requested nahi. Cash on delivery specified hai.
3. Format: collection table, relationships explanation, Order schema only. This lets junior review design before committing to code.
4. Assume menu item earlier ₹90, two units order hue, order line stores 90 and quantity 2. Menu baad mein ₹110. Old line 180 rahe, 220 tab hoga jab new order updated price par place ho.
5. Every embedding/reference choice justify karo. Snapshot order ke andar history preserve kar sakta hai, restaurant reference from order existing restaurant data connect kar sakta hai. Ye illustration hai, PDF complete schema answer provide nahi karti.
6. Review deadline and cap: two-week junior scope, no more than six collections.

Old order total verify karna concrete requirement hai. “Use MongoDB” alone historical order behavior express nahi karta.

### Markdown diagram

```mermaid
flowchart TD
  N0["Task"] --> N1["Role"] --> N2["Context"] --> N3["Format"] --> N4["Constraints"] --> N5["Review answer against brief"]
```

Plain-text flow: Task → Role → Context → Format → Constraints → Review answer against brief.

## Code/Formula Breakdown

`Order` snapshot ka meaning: order place karte waqt item price Order mein save karo. Baad mein menu price update ho toh old order apna saved price dikhata hai. PDF format example actual schema code ka request hai.

### Order snapshot ka walk-through

Menu par item ₹100 hai. Customer order place karta hai aur stored order line ₹100 capture karti hai. Baad mein menu ₹120 ho jaaye toh old order apne saved ₹100 ko show karta hai. Embedding/reference choice ke one-line explanation mein ye historical price requirement mention ki ja sakti hai.


## Key Takeaways

- Task, Role, Context, Format, Constraints isi order mein practice karo.
- Context scope clear karta hai. Constraints size aur behavior limit karte hain.

**Course sources** [Screenshot 020-prompting-fundamentals](../020-prompting-fundamentals.png) · [Lecture prompts PDF](../docs/Level100_Prompts-conversatioal-ai-lecture.pdf)
