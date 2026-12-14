# LLM Parameters

## Quick Summary

**LLM parameters model ke learned numbers hote hain**, jaise embedding values, weight matrices aur kuch architectures mein biases ya normalization scales. Training in numbers ko update karti hai. Normal inference mein model same stored parameters use karke current prompt se response generate karta hai. **7B** naming usually billions of parameters ki size class batati hai. Parameter count, file size, context length aur generation settings separate quantities hain.

## Detailed Notes (with analogies)

Course screenshot mein lecture title visible hai. Neeche parameter internals ko practical examples aur worked calculation se samjhaya gaya hai.

### 1. Parameter actually dikhta kaisa hai?

Socho ek spreadsheet mein two input features hain aur output score compute karna hai. Pehle column ke numbers ko `0.7` se multiply karo, second ko `-0.2` se, aur final score mein `0.1` add karo. Ye three values model training se learn ho sakti hain. `0.7` aur `-0.2` **weights** hain. `0.1` **bias** hai. Weights input ka influence transform karte hain. Bias ek learnable offset hai. Architecture mein biases optional ho sakte hain.

LLM mein input numbers hand-written features nahi hote. Token embeddings aur earlier layers ke vectors next computations mein aate hain. Stored numbers vectors aur matrices mein grouped hote hain. Ek matrix 4,096 rows aur 4,096 columns ki ho toh matrix ke andar 16,777,216 individual numerical weights hain. Count matrix entries ka hota hai; matrix ko ek parameter ginna beginner mistake hai.

### 2. Transformer mein parameters kahan milte hain?

| Place | Learned numbers ka role | Ek token pass hone par kya hota hai |
| --- | --- | --- |
| Embedding table | Token IDs ke learned vectors | Token ID ke row se starting representation li jaati hai |
| Attention projections | Query, Key, Value aur output projection weights | Current representations se attention vectors bante hain |
| Feed-forward block | Layer ke projection weights and any biases | Har token representation transform hoti hai |
| Normalization | Architecture ke hisaab se learned scale ya offset | Normalized representation adjust ho sakti hai |
| Output projection | Hidden vector se vocabulary scores compute karne wale weights | Agle token ke candidate logits bante hain |

Kabhi embedding table aur output projection **share** karte hain. Shared values unique parameter count mein dobara add nahi hoti. Actual model ke architecture aur model card se pata chalega kya included hai. [Transformer architecture](https://arxiv.org/html/1706.03762#S3)

### 3. Training ka loop — numbers change kab hote hain?

1. **Start:** new model mein parameters initialize hote hain. Fine-tuning pretrained values se start kar sakti hai.
2. **Forward pass:** model input sequence use karke next-token scores calculate karta hai. Example prefix “Please reset your” ke baad options “password,” “appointment,” or others ke scores ho sakte hain.
3. **Loss:** expected training token aur prediction compare hote hain. Correct target ko low probability mili toh error high ho sakta hai.
4. **Backpropagation:** loss ka gradient trainable values ke respect mein compute hota hai. Gradient update direction signal deta hai.
5. **Optimizer:** learning rate aur gradient jaise signals use karke weights update karta hai. Dataset ke many examples par loop repeat hota hai.
6. **Checkpoint:** learned numbers save ho sakte hain. App inference par saved weights load karke user's prompt process karti hai.

Normal chat mein conversation ka current text change hota hai. Response banne par original checkpoint automatically retrain nahi hota. Fine-tuning deliberate training operation hai. Kuch approaches sirf selected or new adapter parameters train karte hain.

### 4. Real-life engineering example — support model choose karna

Imagine online store ko order-status questions ka first reply draft karna hai. Team smaller and larger model options evaluate karti hai. Same 40 representative queries par response correctness, supplied policy follow karna, end-to-end latency aur deployment costs compare karo. Simple “status ko readable sentence mein likho” case small model par acceptable ho sakta hai. Multi-turn exceptions, mixed-language requests aur long policies ke liye evaluation matter karti hai. Larger parameter count se task quality khud establish nahi hoti. Architecture, data, training, prompting and serving setup bhi result change karte hain.

A customer asks “Order 52 aaj aayega?” Weights model ko wording aur language patterns process karne dete hain. Current order status app ko database se supply karna hai. Aaj ka delivery date context mein dena aur weights train karna two different operations hain.

### 5. 7B, context, settings aur memory ko separate rakho

| Number ya term | Kya measure karta hai | Example |
| --- | --- | --- |
| 7B parameters | Roughly seven billion stored learned values ki size class | Qwen2.5-7B model card reports 7.61B total parameters |
| 8k-token context | Example current sequence budget | Policy text, dialogue aur answer accounting tool par depend karti hai |
| Temperature | Generation mein scores se sample karne ki setting | Changing it does not retrain weights |
| Learning rate | Training update ka scale | Optimizer ki setting, learned weight value nahi |
| Precision | Har value store karne ke approximate bits | FP16 ya quantized representation |
| Trainable count | Is training run mein update hone wale parameters | Frozen weights model computation mein still participate kar sakte hain |

[Qwen model card](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct) · [Hugging Face generation and quantization examples](https://huggingface.co/docs/transformers/en/llm_tutorial)

### Markdown diagram — training and inference

```mermaid
flowchart LR
  A["Training examples"] --> B["Forward pass with current weights"]
  B --> C["Compare with target and compute loss"]
  C --> D["Gradients and optimizer update"]
  D -->|"Next training step"| B
  D --> E["Saved learned weights"]
  F["Current prompt tokens"] --> G["Inference forward pass"]
  E --> G
  G --> H["Next-token scores and decoding"]
  H --> I["Generated answer"]
```

Plain-text route: **training** examples → prediction → loss → optimizer updates weights. **Inference** prompt + saved weights → candidate token scores → decoded answer.

## Code/Formula Breakdown

### Worked layer example

`y = w1 × x1 + w2 × x2 + b`

1. Input values `x1 = 2` and `x2 = 3` current example se aate hain.
2. Learned weights `w1 = 0.7` and `w2 = -0.2` input influence multiply karte hain.
3. Bias `b = 0.1` offset add karta hai.
4. Result `(0.7 × 2) + (-0.2 × 3) + 0.1 = 0.9`. Is simple output neuron ke **3 parameters** hain. Input values aur result parameter count ka part nahi.

For a dense layer with 3 input features and 4 output features, 4 × 3 = 12 weights. If each output gets a bias, 4 more values, **16 total**. [PyTorch Linear layer reference](https://docs.pytorch.org/docs/stable/generated/torch.nn.Linear.html)

### Raw weight storage estimate

Assume exactly 7 billion values and 16 bits per value. `7,000,000,000 × 2 bytes ≈ 14 GB` in decimal units, raw weights only. At ideal packed 4 bits per value initial arithmetic gives about `3.5 GB` raw. Real files/runtime have scales or metadata, application buffers and a KV cache during generation. Context length and the number of active sequences also affect serving memory. Changing representation precision does not itself remove a corresponding fraction of the parameter count.

### Revision checks

- “We pasted updated shipping policy.” **Context** changed.
- “We changed temperature to sample differently.” **Decoding setting** changed.
- “We ran training and saved new weights.” **Model parameter values** changed.
- “We switched from FP16 to a quantized version.” **Weight representation** changed. Check deployment memory separately.
- “The layer shares its table with output projection.” Count shared values **once** when talking about unique stored parameters.

## Key Takeaways

- Parameters are the learned numerical values used to compute representations and predictions.
- Architecture says how to use numbers. Training changes their values. Inference processes a prompt with learned values.
- Parameter count informs model scale. Task quality, memory and latency need their own evidence.

**Course source** [Screenshot 002](../002.png)
