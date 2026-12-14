# Attention is All You Need

## Quick Summary

Vaswani aur co-authors ka Transformer paper text translation ke liye **encoder**, **decoder** aur **attention** ko ek architecture mein jodta hai. Source input ke tokens encoder process karta hai. Decoder target text ek token at a time banata hai aur encoder output se source details read karta hai. Course folder mein paper ki copy missing thi. Neeche explanation public original par based hai. [Original paper](https://arxiv.org/html/1706.03762)

## Detailed Notes (with analogies)

### Real-life example — railway instructions translate karna

Imagine English instruction hai “Board the train at platform five after the announcement.” Hindi output mein order rephrase ho sakta hai. “Platform five” ka location, “after” ka timing relation aur “announcement” ka event meaning preserve hona chahiye. Expert translator source sentence samajhta hai aur target language mein words appropriate order mein likhta hai. Encoder source ko context-rich vectors mein represent karta hai. Decoder jo target text likh chuka hai aur source vectors, dono use karke next target token select karta hai.

### Architecture from input to output

1. **Input embedding and position.** Source tokens vectors mein convert hote hain. Positional encoding order ki information add karti hai, taaki same words ke rearrangements distinguish ho saken.
2. **Encoder stack.** Paper ke original model mein six layers hain. Each layer mein self-attention aur position-wise feed-forward network hai. Source positions ek doosre ka context read kar sakti hain. Residual additions aur normalization layer blocks ke around hote hain.
3. **Target embedding and shifted input.** Training ke time target answer one position shifted hota hai. At generation time model ke paas already produced target prefix hota hai.
4. **Masked decoder self-attention.** Target position earlier tokens aur current supplied position ka context access karti hai. Future positions ko mask kiya jaata hai, so next-token prediction future answer ko peek nahi karti.
5. **Encoder–decoder attention.** Decoder Queries current target state se aati hain. Keys aur Values encoder output se. “Platform” phrase generate karte waqt useful source position read ho sakti hai.
6. **Feed-forward and output.** Decoder bhi feed-forward computation use karta hai. Final linear projection candidate token logits deti hai. Softmax token probabilities banata hai. Inference mein selected token prefix mein judta hai aur process repeat hota hai.

### Markdown diagram — encoder and decoder

```mermaid
flowchart LR
  A["Source sentence tokens"] --> B["Embeddings and positions"]
  B --> C["Encoder self-attention and feed-forward"]
  D["Target prefix"] --> E["Embeddings and positions"]
  E --> F["Masked decoder self-attention"]
  F --> G["Cross-attention"]
  C -->|"Source Keys and Values"| G
  G --> H["Decoder feed-forward"]
  H --> I["Linear projection and Softmax"]
  I --> J["Next target token"]
  J -->|"Extend prefix during generation"| D
```

Plain-text route: source → encoder → cross-attention. Target prefix → masked self-attention → cross-attention → feed-forward → predicted next token → prefix again.

### Why self-attention

Earlier recurrent designs computation ko sequence order mein carry karti thi. Self-attention ek layer mein positions ke beech direct interactions allow karti hai, helping parallel computation during training. Full self-attention all position pairs score kar sakti hai, so long sequence par attention score matrix larger hoti hai. Training parallelism aur token-by-token inference do different questions hain.

### Experiments aur paper ko read karne ka order

Paper architecture ke baad self-attention comparison, training setup aur results deta hai. Training section data batching, Adam optimizer with changing learning rate, dropout aur label smoothing cover karta hai. Results mein WMT 2014 English-to-German aur English-to-French translation use hui. Authors report **28.4 BLEU** for English-to-German and **41.8 BLEU** for English-to-French. BLEU translation evaluation metric hai. Model variation experiments aur English constituency parsing show karte hain ki authors architecture choices aur transfer task bhi check karte hain. Ye particular experiment results hain. [Paper methods and results](https://arxiv.org/html/1706.03762#S6)

## Code/Formula Breakdown

### Scaled dot-product attention

`Attention(Q, K, V) = softmax(Q × Kᵀ / sqrt(d_k)) × V`

1. **Query Q** asks what information current token needs. **Key K** is what another position offers for a match. **Value V** is the information to combine.
2. **Dot product** gives similarity scores between query and keys. Division by `sqrt(d_k)` keeps large dimensions se score magnitudes under control.
3. **Mask** when applicable disallowed positions ko softmax se pehle block karta hai.
4. **Softmax** allowed scores ko normalized weights banata hai. Final multiplication values ka weighted combination deti hai.
5. **Multi-head** attention Q, K and V ko multiple learned projections mein compute karti hai. Head outputs concatenate hoke final projection se combine hote hain.

Toy values: do positions se attention weights 0.75 and 0.25 aaye, values scalar 8 and 4 maan lo. Combined result `0.75 × 8 + 0.25 × 4 = 7`. Real model vector values use karta hai. Ye arithmetic weighted mixing samjhata hai.

## Key Takeaways

- Self-attention ek sequence ke positions ko context share karne deta hai. Cross-attention decoder ko source encoder output read karwata hai.
- Masking target-side future positions se information leak hone se rokti hai.
- Original architecture translation ke liye encoder–decoder hai. Decoder-only LLM diagram ko is original paper figure se distinguish karo.

**Course source** [Screenshot 001](../001.png) · [Original arXiv HTML](https://arxiv.org/html/1706.03762) · [Original paper PDF](https://arxiv.org/pdf/1706.03762)
