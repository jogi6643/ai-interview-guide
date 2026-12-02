// Structured Interview Coach Data — SBI · UCO Bank · NeGD

window.COACH_DATA = {
  dailyBlocks: [
    { id: 'b1', title: 'Deep Technical Concepts', mins: 30, desc: 'Study internal working, math intuition & Python implementation.' },
    { id: 'b2', title: 'Architecture & Visual Understanding', mins: 30, desc: 'Trace data flow in Architecture Lab (Transformer, RAG, LangGraph, Kafka).' },
    { id: 'b3', title: 'Interview Questions & Cross-Questioning', mins: 30, desc: 'Answer 1-2 questions in Real Interviewer Mode without peeking.' },
    { id: 'b4', title: 'Project Defence', mins: 20, desc: 'Defend tech choices, trade-offs & failure recovery for your 3 projects.' },
    { id: 'b5', title: 'English Answer Practice & Revision', mins: 10, desc: 'Speak the ideal 60-90 sec English answer aloud and log weak areas.' }
  ],

  roleTracks: [
    {
      id: 'sbi',
      name: 'SBI – Manager (Data Scientist)',
      badge: 'Track A · Banking GenAI & MLOps',
      summary: 'Focuses on enterprise Python AI/ML & GenAI solutions, RAG, Agentic AI, MLOps/LLMOps, AI governance, and banking use cases (fraud, risk, lending, conversational banking).',
      notificationRequirements: [
        'Python-based AI/ML and GenAI solutions for enterprise banking.',
        'LLM, RAG, and Agentic AI architecture & implementation.',
        'MLOps and LLMOps pipelines (versioning, CI/CD, drift & eval monitoring).',
        'AI Security, Data Privacy, and Governance (RBI/banking compliance, PII redaction, auditability).',
        'AI Quality Engineering (hallucination testing, RAGAS/evals, regression gates).',
        'Cloud, infrastructure, and scalable deployment.',
        'Banking domain applications: Fraud detection, Credit/Risk scoring, Lending underwriting, Conversational banking.'
      ],
      recommendedPrep: [
        'Translate your 8+ yrs Node/AWS/Docker/CI-CD background into LLMOps & Production AI Reliability.',
        'Master Hybrid Search (BM25 + Dense Vectors) + Cross-Encoder Reranking for policy/circular RAG.',
        'Prepare explainability (SHAP/LIME) for credit & lending models—banks mandate model interpretability.',
        'Know Prompt Injection, Jailbreak defense, and Guardrails (NeMo Guardrails / Lakera / custom validators).'
      ]
    },
    {
      id: 'uco',
      name: 'UCO Bank – Manager (AI/ML Engineer)',
      badge: 'Track B · Classical ML, DL, NLP & Big Data',
      summary: 'Focuses on Python & R, predictive modeling, Neural Networks/Deep Learning, NLP, Kafka & Spark streaming, and end-to-end model validation, monitoring & governance.',
      notificationRequirements: [
        'Python and R programming for statistical analysis and ML pipelines.',
        'Classical Machine Learning & Predictive Modelling (XGBoost, LightGBM, Logistic Regression, Time-Series).',
        'Neural Networks and Deep Learning (ANN, CNN, RNN/LSTM, Transformers).',
        'Natural Language Processing (tokenization, embeddings, sentiment, NER, text classification).',
        'Big Data & Streaming: Apache Kafka and Apache Spark (PySpark) for real-time banking events.',
        'Banking AI applications (fraud, churn, NPA prediction, credit risk).',
        'Model validation (backtesting, KS statistic, Gini, AUC-ROC, PSI/CSI), deployment, and AI lifecycle governance.'
      ],
      recommendedPrep: [
        'Leverage your existing Kafka experience! Connect Kafka producers/consumers to PySpark Structured Streaming + ML inference.',
        'Learn R basics (data.frame, caret/tidymodels, glm, randomForest) enough to explain R vs Python in banking.',
        'Know imbalanced dataset handling (SMOTE, class weights, PR-AUC vs ROC-AUC) for fraud detection.',
        'Understand Population Stability Index (PSI) & Concept Drift for post-deployment model monitoring.'
      ]
    },
    {
      id: 'negd',
      name: 'NeGD – Full Stack Developer (AI & Web Apps)',
      badge: 'Track C · Full Stack AI, Agents & Voice',
      summary: 'Focuses on React/Next.js/TypeScript + Python/FastAPI/Node.js, PostgreSQL/pgvector/MongoDB/Redis, LLM integration, RAG, LangChain/LangGraph/MCP, Voice AI, K8s & AI Security.',
      notificationRequirements: [
        'Frontend: React, Next.js (App Router, SSR/Streaming), TypeScript.',
        'Backend: Python (FastAPI async), Node.js / Express.js.',
        'Databases & Vector Stores: PostgreSQL, pgvector, MongoDB, Redis.',
        'LLM Integration & Provider Abstraction (OpenAI, Gemini, Anthropic, vLLM/Ollama fallback).',
        'RAG & Vector Search (chunking, embeddings, HNSW/IVFFlat, metadata filtering).',
        'LangChain, LangGraph (stateful multi-step agents), and MCP (Model Context Protocol).',
        'Agentic AI & Voice AI (Whisper STT, WebSockets, streaming TTS, barge-in).',
        'DevOps & Security: Docker, Kubernetes, Cloud, AI Security, Testing & Observability (OpenTelemetry/Langfuse).'
      ],
      recommendedPrep: [
        'This is your strongest overlap! Highlight 8+ yrs Node/TS/Redis/Docker/AWS and pair it with FastAPI async + Next.js streaming UI (SSE/WebSockets).',
        'Explain pgvector HNSW indexing vs dedicated vector DBs (Qdrant/Pinecone) with concrete latency/scale trade-offs.',
        'Be ready to write clean Python async FastAPI + LangGraph state machine code on the spot.'
      ]
    }
  ],

  commonVsSpecific: {
    common: [
      { topic: 'Python Async, FastAPI & Production Engineering', priority: 'P0' },
      { topic: 'LLM Internals, Transformers & Attention', priority: 'P0' },
      { topic: 'RAG Architecture, Chunking, Embeddings & Vector Search', priority: 'P0' },
      { topic: 'AI Security, Guardrails, PII Redaction & Governance', priority: 'P0' },
      { topic: 'Docker, Kubernetes, CI/CD & Cloud Deployment', priority: 'P1' },
      { topic: 'LLMOps, Evaluation (RAGAS) & Observability', priority: 'P1' }
    ],
    specific: [
      { role: 'SBI DS', topic: 'Credit Risk, Lending Explainability (SHAP) & GenAI Quality Engineering', priority: 'P0' },
      { role: 'UCO AI/ML', topic: 'Classical ML (XGBoost), Imbalanced Fraud, Kafka + PySpark, R Basics, PSI/AUC', priority: 'P0' },
      { role: 'NeGD Full Stack', topic: 'Next.js Streaming, pgvector, LangGraph, MCP, WebSockets & Voice AI', priority: 'P0' }
    ]
  },

  roadmap60: [
    {
      phase: 'Phase 1 (Days 1–10): Python, FastAPI & ML Core',
      days: [
        'Day 1: Python internals for Node devs (GIL, asyncio, Pydantic v2, type hints)',
        'Day 2: FastAPI async APIs, streaming SSE, dependency injection & Lifespan',
        'Day 3: Classical ML math intuition (Bias-Variance, Regularization, Gradient Descent)',
        'Day 4: Tree models (Decision Trees, Random Forest, XGBoost, LightGBM)',
        'Day 5: Imbalanced data & Banking Metrics (Precision/Recall, PR-AUC, KS, Gini, PSI)',
        'Day 6: Model Explainability (SHAP, LIME) for Banking Risk & Lending',
        'Day 7: R programming essentials for UCO Bank (data.frame, glm, caret)',
        'Day 8: Neural Networks & Backpropagation (MLP, Activations, Adam, BatchNorm)',
        'Day 9: Deep Learning for Sequences (RNN, LSTM, Vanishing Gradients)',
        'Day 10: Phase 1 Revision + 1 Full Mock Interview (Classical ML + FastAPI)'
      ]
    },
    {
      phase: 'Phase 2 (Days 11–20): NLP, Transformers & LLM Internals',
      days: [
        'Day 11: NLP Foundations (BPE Tokenization, Word2Vec, TF-IDF, BM25)',
        'Day 12: Transformer Architecture (Encoder/Decoder, Positional Encoding)',
        'Day 13: Self-Attention & Multi-Head Attention (Q, K, V math & scaling)',
        'Day 14: KV Cache, Prefill vs Decode phases, Latency & Memory (VRAM)',
        'Day 15: Prompt Engineering, Structured Outputs (JSON Schema) & Function Calling',
        'Day 16: Fine-tuning vs RAG vs Prompting (LoRA, QLoRA, PEFT)',
        'Day 17: LLM Provider Abstraction Gateway (OpenAI, Gemini, Ollama, Fallbacks)',
        'Day 18: Quantization (FP16, INT8, AWQ/GGUF) & Local Inference on M-Series/vLLM',
        'Day 19: Token Budgeting, Context Window Management & Cost Optimization',
        'Day 20: Phase 2 Revision + Architecture Diagram Practice (Transformer)'
      ]
    },
    {
      phase: 'Phase 3 (Days 21–30): Enterprise RAG & Vector Databases',
      days: [
        'Day 21: Document Ingestion (PyMuPDF, Unstructured, OCR with Tesseract/PaddleOCR)',
        'Day 22: Chunking Strategies (Fixed, Recursive, Semantic, Parent-Child)',
        'Day 23: Embedding Models (BGE, OpenAI, E5) & Cosine vs Dot Product',
        'Day 24: Vector DB Internals (HNSW, IVFFlat, PQ) & pgvector in PostgreSQL',
        'Day 25: Hybrid Search (BM25 + Dense + Reciprocal Rank Fusion)',
        'Day 26: Reranking (Cross-Encoders, Cohere/BGE-Reranker) & Metadata Filtering',
        'Day 27: Citation Grounding & Hallucination Mitigation Techniques',
        'Day 28: RAG Evaluation (RAGAS: Faithfulness, Answer Relevance, Context Precision)',
        'Day 29: Redis Semantic Caching & Multi-tenant RAG Isolation',
        'Day 30: Phase 3 Revision + Project 1 (Enterprise RAG) Deep Defence'
      ]
    },
    {
      phase: 'Phase 4 (Days 31–40): Agentic AI, LangGraph, MCP & Voice AI',
      days: [
        'Day 31: Agent Patterns (ReAct, Plan-and-Execute, Reflection, Supervisor)',
        'Day 32: LangGraph Internals (StateGraph, Reducers, Nodes, Conditional Edges)',
        'Day 33: Checkpointing, Memory (Short-term Thread vs Long-term Store) & Time-Travel',
        'Day 34: Human-in-the-Loop (HITL) Approval Flows for Banking Transactions',
        'Day 35: Model Context Protocol (MCP) Architecture (Host, Client, Server, Tools)',
        'Day 36: Voice AI Pipeline (VAD, Whisper STT, Streaming LLM, TTS)',
        'Day 37: WebSockets vs WebRTC, Barge-in Handling & Latency Budgeting (<800ms)',
        'Day 38: Multilingual Support (Hindi + English Code-Switching / Hinglish)',
        'Day 39: Project 2 (Agentic Banking) Deep Defence',
        'Day 40: Project 3 (Voice AI) Deep Defence'
      ]
    },
    {
      phase: 'Phase 5 (Days 41–50): Big Data, MLOps, K8s & AI Security',
      days: [
        'Day 41: Kafka + PySpark Structured Streaming for Real-Time Fraud',
        'Day 42: Feature Stores & Online vs Offline Feature Parity',
        'Day 43: MLOps & LLMOps (MLflow, Model Registry, Canary/Shadow Deployments)',
        'Day 44: Model Validation & Drift Monitoring (PSI, CSI, Data/Concept Drift)',
        'Day 45: Docker Multi-stage Builds & Kubernetes (Pods, HPA, GPU Scheduling)',
        'Day 46: AI Security (OWASP Top 10 for LLMs, Prompt Injection, Tool Abuse)',
        'Day 47: PII Redaction (Presidio), RBAC, Audit Trails & Banking Governance',
        'Day 48: Observability (Langfuse, OpenTelemetry, Token/Latency Tracing)',
        'Day 49: Full Stack Integration (Next.js App Router + FastAPI + Redis + pgvector)',
        'Day 50: Phase 5 Revision + System Design Practice (2 Scenarios)'
      ]
    },
    {
      phase: 'Phase 6 (Days 51–60): System Design & Final Mock Interviews',
      days: [
        'Day 51: System Design: Enterprise RAG & Document Intelligence',
        'Day 52: System Design: Real-Time Banking Fraud + Agentic Chatbot',
        'Day 53: System Design: Multilingual Voice AI & LLM Gateway',
        'Day 54: Mock Interview 1 — SBI Manager (Data Scientist)',
        'Day 55: Mock Interview 2 — UCO Bank Manager (AI/ML Engineer)',
        'Day 56: Mock Interview 3 — NeGD Full Stack Developer (AI & Web)',
        'Day 57: Mock Interview 4 — Senior AI Architecture & Trade-offs',
        'Day 58: Mock Interview 5 — All 3 Projects Rapid-Fire Cross-Questioning',
        'Day 59: HR, Leadership & Communication Polish (8+ yrs -> AI Transition Story)',
        'Day 60: Final Readiness Review & Weak-Topic Final Drill'
      ]
    }
  ],

  topics: [
    {
      id: 1,
      title: 'RAG Architecture, Hybrid Search & Reranking',
      priority: 'P0',
      tracks: ['Common', 'SBI', 'NeGD'],
      question: 'Design and explain an enterprise RAG pipeline that avoids hallucinations and handles complex banking/policy PDFs.',
      testing: 'Whether you understand retrieval quality (not just calling an LLM), chunking trade-offs, hybrid search, reranking, and grounding.',
      hinglish: 'Socho RAG ek open-book exam hai. Agar LLM ko galat page ya aadha page doge, toh wo guess karega (hallucinate). Isliye pehle PDF ko smartly todte hain (chunking), phir keyword (BM25) + meaning (Vector) dono se top-20 chunks nikalte hain, phir ek Cross-Encoder Reranker se best top-5 select karke LLM ko dete hain with strict citations.',
      deepTech: 'RAG decouples knowledge from parametric weights. Ingestion extracts text/tables (OCR if scanned), splits via recursive/semantic chunking with overlap, embeds into dense vectors (e.g. 1024-dim), and indexes in HNSW (pgvector/Qdrant) alongside a sparse BM25 inverted index. Query time runs hybrid retrieval fused via Reciprocal Rank Fusion (RRF), followed by a Cross-Encoder reranker that jointly attends to (query, chunk) pairs before prompt assembly.',
      architecture: 'User Query -> Query Rewrite/Guardrail -> Parallel [Dense HNSW + Sparse BM25] -> RRF Fusion (Top 25) -> Cross-Encoder Reranker (Top 5) -> Context Builder + Citations -> LLM Stream -> Faithfulness Check.',
      enterpriseExample: 'SBI internal circulars & RBI compliance portal: 50,000+ multi-column PDFs with tables. Metadata filters (year, department, circular_id) prevent outdated rules from leaking into answers.',
      code: `from typing import List, Dict
import numpy as np

def rrf_fuse(dense_ids: List[str], bm25_ids: List[str], k: int = 60) -> List[str]:
    """Combine dense vector and sparse BM25 rankings via Reciprocal Rank Fusion."""
    scores: Dict[str, float] = {}
    for rank, doc_id in enumerate(dense_ids):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank + 1)
    for rank, doc_id in enumerate(bm25_ids):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank + 1)
    return [doc for doc, _ in sorted(scores.items(), key=lambda x: x[1], reverse=True)]`,
      codeExplain: 'Line 1-2: Import typing. Line 4: Define RRF function taking two ranked lists and smoothing constant k=60. Lines 6-10: Sum 1/(k + rank + 1) for each document across both lists—documents appearing high in both get boosted without needing score normalization. Line 11: Return sorted document IDs.',
      perfCost: 'Dense HNSW search: ~5-20ms. BM25: ~5-15ms. Cross-Encoder reranking on 25 chunks: ~80-180ms (GPU) or ~400ms (CPU). Cache frequent queries in Redis.',
      security: 'Enforce document-level RBAC via metadata filters BEFORE vector search (pre-filtering), redact PII before embedding, and log retrieved chunk IDs for audit.',
      mistakes: [
        'Using fixed 500-char chunking that cuts tables in half.',
        'Relying only on cosine similarity (fails on exact acronyms like "IFSC" or "Section 80C").',
        'Passing 20 unranked chunks to the LLM ("lost in the middle" problem).'
      ],
      idealAnswer: 'In production, I build a multi-stage RAG pipeline. During ingestion, we preserve document structure and tables using layout-aware parsing and parent-child chunking with RBAC metadata. At query time, we use hybrid retrieval—combining dense vector search for semantic meaning with BM25 for exact banking codes—fused via Reciprocal Rank Fusion. We then apply a Cross-Encoder reranker to select the top 5 high-precision chunks, enforce strict inline citations in the system prompt, and evaluate faithfulness continuously using RAGAS.',
      followUps: [
        'Why does Cross-Encoder reranking outperform Bi-Encoder similarity?',
        'How do you handle tables and scanned PDFs?',
        'Explain HNSW parameters (M and ef_search) and their latency/recall trade-off.',
        'How do you measure RAG quality in CI/CD?',
        'How do you prevent stale policy documents from being retrieved?'
      ],
      crossQuestion: 'If your vector database has 50 million chunks and p99 latency spikes to 2 seconds under multi-tenant RBAC filtering, how do you redesign the indexing and filtering layer?'
    },
    {
      id: 2,
      title: 'Transformer Architecture & Self-Attention',
      priority: 'P0',
      tracks: ['Common', 'SBI', 'UCO', 'NeGD'],
      question: 'Explain how a Transformer processes tokens internally, including Self-Attention, Q/K/V, and KV Caching.',
      testing: 'Core LLM literacy—whether you understand why context length is expensive (O(n²)) and how KV cache speeds up streaming.',
      hinglish: 'Purane RNNs ek-ek word sequentially padhte the, isliye slow the. Transformer saare words ek saath padhta hai aur Self-Attention se check karta hai ki har word ka baaki words se kya relation hai. Q (Query) matlab "main kya dhoondh raha hoon", K (Key) matlab "mere paas kya info hai", aur V (Value) matlab "actual content".',
      deepTech: 'Input text is tokenized (BPE) into IDs, mapped to dense embeddings + positional encodings. Each decoder layer computes Q = XW_Q, K = XW_K, V = XW_V. Scaled Dot-Product Attention computes softmax((QK^T)/sqrt(d_k))V with a causal mask so tokens cannot attend to future tokens. During autoregressive generation, KV Cache stores past K and V tensors to avoid recomputing O(n²) attention at every new token.',
      architecture: 'Tokens -> Embedding + RoPE -> [LayerNorm -> Multi-Head Attention (Q,K,V + KV Cache) -> Residual -> LayerNorm -> SwiGLU FFN -> Residual] x N -> Linear + Softmax.',
      enterpriseExample: 'Explaining why a 128k context window increases TTFT (Time To First Token) and VRAM usage, and why prefix caching in vLLM/Gemini reduces cost for shared system prompts.',
      code: `import torch
import torch.nn.functional as F
import math

def scaled_dot_product_attention(Q, K, V, mask=None):
    d_k = Q.size(-1)
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float('-inf'))
    weights = F.softmax(scores, dim=-1)
    return torch.matmul(weights, V), weights`,
      codeExplain: 'Line 5: Get head dimension d_k. Line 6: Compute dot-product similarity between Q and K, scaled by sqrt(d_k) to prevent softmax saturation. Lines 7-8: Apply causal mask (-inf before softmax becomes 0). Line 9-10: Normalize to probabilities and compute weighted sum of V.',
      perfCost: 'Prefill is compute-bound (O(n²) attention). Decode is memory-bandwidth-bound (reading KV cache from HBM). KV cache memory = 2 * layers * heads * head_dim * seq_len * bytes.',
      security: 'Shared KV prefix caches across tenants can leak side-channel timing if not tenant-isolated.',
      mistakes: [
        'Confusing Encoder-only (BERT) with Decoder-only (GPT/Llama/Gemini) causal masking.',
        'Forgetting why we divide by sqrt(d_k) (variance stabilization).'
      ],
      idealAnswer: 'Transformers process sequences in parallel using Multi-Head Self-Attention. Each token projects into Query, Key, and Value vectors; attention weights are computed via scaled dot-product (QK^T / sqrt(d_k)) with causal masking for autoregressive models. In production inference, prefill is compute-bound while token-by-token decoding is memory-bandwidth-bound—which is why KV caching and PagedAttention (vLLM) are critical to keep Time-To-First-Token and inter-token latency low.',
      followUps: [
        'Why do we use Multi-Head Attention instead of a single large head?',
        'What is Grouped-Query Attention (GQA) and why do Llama-3/modern LLMs use it?',
        'Explain Rotary Positional Embeddings (RoPE).',
        'Difference between Prefill and Decode latency?',
        'How does FlashAttention reduce memory from O(n²) to O(n)?'
      ],
      crossQuestion: 'Your self-hosted 70B model runs out of GPU VRAM at 32k context length with 20 concurrent users. What exact architectural changes (quantization, GQA, PagedAttention) fix this?'
    },
    {
      id: 3,
      title: 'Agentic AI, LangGraph & Model Context Protocol (MCP)',
      priority: 'P0',
      tracks: ['Common', 'SBI', 'NeGD'],
      question: 'Why use LangGraph over simple prompt chains, and how does MCP standardize tool integration?',
      testing: 'Understanding of stateful cyclic workflows, deterministic guardrails, Human-in-the-Loop, and decoupled tool servers.',
      hinglish: 'Simple chain ek straight road hai (A -> B -> C). Real banking agent mein loops, retries, aur human approval chahiye hota hai—LangGraph ek state machine hai jahan nodes functions hain aur edges decide karte hain aage kahan jana hai. MCP ek USB-C port jaisa hai: ek baar MCP server banao, koi bhi AI client use plug-and-play kar sakta hai.',
      deepTech: 'LangGraph models agents as a directed graph over a typed State object with reducers (e.g., Annotated[list, add_messages]). Conditional edges route based on LLM tool_calls or validation checks. Checkpointers (PostgreSQL/Redis) persist state after every super-step, enabling interrupt_before for Human-in-the-Loop (HITL) and crash recovery. MCP (Model Context Protocol) defines a JSON-RPC 2.0 client-server protocol exposing Tools, Resources, and Prompts over stdio or Streamable HTTP/SSE.',
      architecture: 'User -> FastAPI -> LangGraph Supervisor -> [State Checkpointer (Postgres)] -> Conditional Router -> MCP Client -> MCP Banking Server (Loan/Fraud Tools) -> HITL Interrupt -> Final Response.',
      enterpriseExample: 'Banking Assistant: Checking loan status runs autonomously, but initiating a ₹5L transfer or blocking a card triggers a LangGraph interrupt() pausing execution until a human/OTP confirms.',
      code: `from typing import TypedDict, Annotated
from langgraph.graph import StateGraph, END
import operator

class AgentState(TypedDict):
    messages: Annotated[list, operator.add]
    risk_score: float
    approved: bool

def risk_router(state: AgentState) -> str:
    if state["risk_score"] > 0.7 and not state["approved"]:
        return "human_approval"
    return "execute_tool"`,
      codeExplain: 'Lines 5-8: Typed State with operator.add reducer so messages append instead of overwriting. Lines 10-13: Deterministic conditional edge—high-risk actions cannot bypass human approval.',
      perfCost: 'Each graph step adds an LLM round-trip (500ms-2s) + checkpoint write (~5-15ms). Cap max_iterations to prevent infinite agent loops and runaway token bills.',
      security: 'Never trust LLM-generated SQL/API params blindly. Enforce RBAC at the MCP server layer, validate tool schemas with Pydantic, and log every state transition.',
      mistakes: [
        'Letting an agent run an unbounded while-loop without recursion_limit.',
        'Putting authorization checks in the prompt instead of deterministic code/MCP server.'
      ],
      idealAnswer: 'While simple chains handle linear workflows, enterprise banking agents require cycles, retries, persistent memory, and deterministic approval gates. LangGraph models this as a stateful graph with PostgreSQL checkpointing, allowing us to pause via Human-in-the-Loop interrupts for high-risk actions. To avoid tight coupling between agents and backend APIs, we expose tools through MCP (Model Context Protocol) servers with strict Pydantic validation and RBAC enforcement.',
      followUps: [
        'How does LangGraph checkpointing enable time-travel debugging?',
        'When would you use a Supervisor multi-agent pattern vs a single agent with tools?',
        'How do you test an agentic workflow deterministically?',
        'Compare MCP vs standard OpenAI Function Calling.',
        'How do you recover if a banking API times out mid-graph?'
      ],
      crossQuestion: 'An agent enters a subtle loop calling two tools repeatedly without hitting an error. How do you detect and break semantic loops in production?'
    },
    {
      id: 4,
      title: 'FastAPI Async, LLM Provider Gateway & Streaming',
      priority: 'P0',
      tracks: ['Common', 'SBI', 'NeGD'],
      question: 'As a Node.js engineer, how do you build a high-concurrency Python FastAPI LLM Gateway with streaming and fallbacks?',
      testing: 'Bridging backend engineering (event loop, circuit breakers, rate limiting, SSE) to Python AI services.',
      hinglish: 'Node.js mein single-threaded event loop hota hai, waise hi FastAPI mein `asyncio` hai. Lekin agar aapne `async def` ke andar blocking `requests.get()` ya heavy CPU ML model chalaya, toh poora server freeze ho jayega! Isliye async I/O ke liye `httpx`, CPU work ke liye Thread/Process pool, aur streaming ke liye SSE (Server-Sent Events) use karte hain.',
      deepTech: 'FastAPI runs on ASGI (Uvicorn/Gunicorn). An LLM Gateway abstracts providers (OpenAI, Gemini, Anthropic, vLLM) behind a unified interface, implementing token-bucket rate limiting in Redis, semantic caching, circuit breakers (e.g. pybreaker), automatic fallback routing on 429/5xx, and SSE StreamingResponse.',
      architecture: 'Next.js Client -> API Gateway -> FastAPI (Async) -> Redis (Rate Limit + Semantic Cache) -> Provider Router -> [Primary: Gemini/OpenAI | Fallback: vLLM] -> SSE Stream.',
      enterpriseExample: 'NeGD citizen portal handling 5,000 concurrent chat users: Redis rate-limits per user, semantic cache serves 30% of FAQ queries in <20ms, and circuit breaker fails over to a backup model in <2s.',
      code: `from fastapi import FastAPI
from fastapi.responses import StreamingResponse
import httpx

app = FastAPI()

async def stream_llm(prompt: str):
    # Async generator yielding SSE chunks without blocking the event loop
    async with httpx.AsyncClient(timeout=30.0) as client:
        async for chunk in ["Hello ", "from ", "FastAPI!"]:
            yield f"data: {chunk}\\n\\n"

@app.post("/chat/stream")
async def chat_stream(prompt: str):
    return StreamingResponse(stream_llm(prompt), media_type="text/event-stream")`,
      codeExplain: 'Line 7: Async generator yields SSE-formatted `data:` frames. Line 9: `httpx.AsyncClient` ensures non-blocking network I/O. Line 14: `StreamingResponse` flushes tokens immediately to the browser.',
      perfCost: 'Async FastAPI handles thousands of idle SSE connections per worker with minimal RAM compared to sync Flask/Django.',
      security: 'Strip API keys from logs, enforce max_tokens and input length caps, and validate JWTs before opening SSE streams.',
      mistakes: [
        'Using `time.sleep()` or sync `requests` inside `async def` routes.',
        'Not setting upstream timeouts or handling client disconnects.'
      ],
      idealAnswer: 'Coming from Node.js, I map FastAPI’s asyncio event loop directly to non-blocking I/O—using httpx for async LLM calls and offloading CPU-bound tasks like tokenization or reranking to worker pools. Our LLM Gateway centralizes provider abstraction, Redis token-bucket rate limiting, circuit-breaker fallbacks on 429/5xx errors, and SSE streaming so time-to-first-token stays under 500ms.',
      followUps: [
        'Explain the difference between `def` and `async def` routes in FastAPI.',
        'SSE vs WebSockets: when do you choose which for AI apps?',
        'How does Python GIL affect FastAPI Uvicorn workers?',
        'How do you implement semantic caching with Redis?',
        'How do you handle backpressure when a client disconnects mid-stream?'
      ],
      crossQuestion: 'Your primary LLM provider starts returning 500 errors for 40% of requests while the other 60% take 18 seconds. How do you configure your circuit breaker and hedging strategy without doubling your token bill?'
    },
    {
      id: 5,
      title: 'Banking Fraud Detection: Imbalanced ML, Kafka & PySpark',
      priority: 'P0',
      tracks: ['UCO', 'SBI'],
      question: 'How do you build a real-time banking fraud detection pipeline handling 99.9% legitimate vs 0.1% fraud transactions?',
      testing: 'Classical ML rigor (imbalance, data leakage, PR-AUC), streaming architecture (Kafka + Spark), and banking validation (PSI/KS).',
      hinglish: 'Fraud detection mein 1000 mein se sirf 1 transaction fraud hota hai. Agar model sabko "Normal" bol de toh bhi accuracy 99.9% aayegi—jo useless hai! Isliye Accuracy nahi, PR-AUC aur Recall@FPR dekhte hain. Real-time ke liye Kafka se transactions aate hain, PySpark/Flink features compute karta hai (e.g. pichle 5 min mein kitne txns), aur XGBoost <50ms mein score deta hai.',
      deepTech: 'Time-based train/val/test split prevents future data leakage. Handle class imbalance via `scale_pos_weight` in XGBoost/LightGBM and focal loss rather than naive SMOTE on high-dim data (which can distort calibration). Streaming features (velocity, geo-distance) are computed in PySpark Structured Streaming / Redis from Kafka topics and served with strict online-offline feature parity.',
      architecture: 'Core Banking -> Kafka (`txns.raw`) -> PySpark Streaming (Windowed Velocity Features) + Redis Online Store -> FastAPI/Triton XGBoost Scorer -> Kafka (`txns.alerts`) -> Rule Engine + Analyst Queue.',
      enterpriseExample: 'UCO Bank UPI/Card fraud engine: scoring 2,000 TPS within 50ms SLA, blocking high-confidence fraud and queuing borderline cases (0.5–0.8) for step-up OTP.',
      code: `import xgboost as xgb
from sklearn.metrics import average_precision_score

# scale_pos_weight = count(neg) / count(pos) for imbalanced fraud data
model = xgb.XGBClassifier(
    n_estimators=300,
    max_depth=6,
    learning_rate=0.05,
    scale_pos_weight=999,
    eval_metric="aucpr"
)`,
      codeExplain: 'Line 5-10: Configure XGBoost with `scale_pos_weight` matching the 999:1 class ratio and optimize `aucpr` (Area Under Precision-Recall Curve) instead of accuracy.',
      perfCost: 'XGBoost inference on a single row takes <2ms; network + Redis feature lookup takes ~10-15ms.',
      security: 'Never use PII (account number, name) as model features; hash identifiers and log SHAP reason codes for regulatory audits.',
      mistakes: [
        'Using random K-Fold split on time-series transactions (causes future leakage).',
        'Reporting 99.9% accuracy on imbalanced datasets.'
      ],
      idealAnswer: 'For fraud detection, accuracy is misleading due to extreme class imbalance, so I optimize for PR-AUC and Recall at a fixed False Positive Rate, using time-based splits to prevent data leakage. In production, Kafka ingests transaction events, PySpark Structured Streaming computes real-time velocity features synced to Redis, and an XGBoost model scores transactions under 50ms with SHAP explanations for fraud analysts and PSI monitoring for feature drift.',
      followUps: [
        'Why is time-based splitting mandatory in fraud modeling?',
        'SMOTE vs class weights: which do you prefer in production and why?',
        'Explain Population Stability Index (PSI) and when you retrain.',
        'How do you ensure online-offline feature parity between Spark batch and streaming?',
        'How do you handle delayed fraud labels (chargebacks arriving 30 days later)?'
      ],
      crossQuestion: 'Fraudsters adapt within 48 hours of your model deployment, causing precision to drop by 25%. How do you combine deterministic rules, online learning/retraining, and human feedback?'
    },
    {
      id: 6,
      title: 'Real-Time Multilingual Voice AI (Whisper, WebSockets & Barge-in)',
      priority: 'P0',
      tracks: ['NeGD', 'SBI'],
      question: 'Walk through the end-to-end architecture and latency budget of a real-time Hindi/English Voice AI assistant.',
      testing: 'Streaming audio systems, WebSockets/WebRTC, VAD, Whisper STT, LLM sentence-level streaming, TTS, and barge-in interruption.',
      hinglish: 'Voice AI mein sabse bada dushman latency hai—agar bot 3 second baad bolega toh user ko lagega call kat gayi. Target <800ms hona chahiye! Iske liye poora response wait nahi karte: jaise hi LLM pehla sentence generate karta hai, turant TTS ko bhej dete hain. Aur agar user beech mein bole (barge-in), toh VAD detect karke TTS audio turant stop karta hai.',
      deepTech: 'Client streams 16kHz PCM/Opus audio chunks over WebSockets (or WebRTC for UDP jitter resilience). Silero VAD detects speech start/end (~30ms). Whisper (faster-whisper / Deepgram) transcribes Hindi+English code-switched audio. LLM streams tokens; a sentence-boundary chunker feeds complete clauses to streaming TTS (ElevenLabs/Cartesia/IndicTTS) returning audio frames immediately. Barge-in cancels the active LLM/TTS asyncio tasks on new VAD speech.',
      architecture: 'Browser Mic -> WebSocket/WebRTC -> Silero VAD -> Whisper STT -> LangGraph/RAG -> Sentence Chunker -> Streaming TTS -> Audio Playback (+ Barge-in Cancel Signal).',
      enterpriseExample: 'NeGD citizen grievance & scheme helpline supporting Hinglish voice queries with <900ms voice-to-voice latency.',
      code: `import asyncio

async def handle_barge_in(tts_task: asyncio.Task, vad_event: asyncio.Event):
    await vad_event.wait()
    if not tts_task.done():
        tts_task.cancel()  # Immediately stop TTS stream when user speaks`,
      codeExplain: 'Asyncio task cancellation pattern: as soon as VAD triggers `vad_event`, the running TTS generation/streaming task is cancelled cleanly to stop audio playback.',
      perfCost: 'Latency budget: VAD (30ms) + STT (250ms) + LLM TTFT (300ms) + TTS First Byte (200ms) = ~780ms total.',
      security: 'Encrypt WebSocket (`wss://`), redact spoken OTPs/Aadhaar numbers from transcripts, and rate-limit audio minutes per session.',
      mistakes: [
        'Waiting for the full Whisper + full LLM + full TTS before playing audio (4-6s latency).',
        'Using HTTP REST polling instead of full-duplex WebSockets/WebRTC.'
      ],
      idealAnswer: 'To achieve sub-second voice-to-voice latency, we use a full-duplex streaming pipeline over WebSockets or WebRTC. Silero VAD segments speech in 30ms, streaming STT (Whisper/Deepgram) transcribes Hindi-English code-switched audio, and as the LLM streams tokens, a sentence-boundary buffer dispatches clauses immediately to streaming TTS. When VAD detects user speech mid-response, we trigger barge-in by cancelling the active LLM/TTS tasks and clearing the client audio buffer.',
      followUps: [
        'WebSockets vs WebRTC for Voice AI: what are the trade-offs?',
        'How does Whisper handle Hindi-English code-switching?',
        'How do you prevent the bot from interrupting itself via echo?',
        'What is your latency budget breakdown?',
        'How do you test Voice AI quality automatically?'
      ],
      crossQuestion: 'On 3G/unstable mobile networks in rural India, WebSocket TCP head-of-line blocking causes 2-second audio freezes. How do you redesign transport and fallback?'
    }
  ],

  additionalTopics: [
    {
      id: 7,
      title: 'Embeddings, Cosine Similarity & Vector DB Indexing (HNSW/IVFFlat)',
      priority: 'P0',
      tracks: ['Common', 'NeGD', 'SBI'],
      question: 'How do vector embeddings work, and how does HNSW make similarity search fast across millions of chunks?',
      hinglish: 'Embedding matlab text ko numbers ki ek list (vector) mein convert karna jahan similar meaning wale sentences ek-dusre ke paas hote hain. Agar 10 lakh vectors ko ek-ek karke compare karoge toh bahut slow hoga—isliye HNSW ek multi-layer shortcut highway graph banata hai jo milliseconds mein nearest neighbors dhoondh leta hai.',
      deepTech: 'Dense embedding models map text into R^d (e.g., 768 or 1024 dims). Cosine similarity measures the angle between normalized vectors (dot product when L2-normalized). HNSW (Hierarchical Navigable Small World) builds layered proximity graphs: top layers have long-range links for fast coarse navigation, bottom layer has dense local links. Tuning `M` (edges/node) and `ef_search` balances recall vs latency.',
      idealAnswer: 'Embeddings project semantic meaning into dense vector spaces where cosine similarity measures conceptual closeness. To avoid O(N) brute-force scans at scale, we use ANN indexes like HNSW, which builds a hierarchical proximity graph for sub-20ms retrieval. In pgvector, I tune `m` and `ef_construction` at index build time and `ef_search` at query time to balance recall (>95%) against memory and latency.',
      crossQuestion: 'Why does HNSW recall drop sharply when you combine it with a selective SQL `WHERE` metadata filter, and how do iterative scans or partitioned indexes fix it?'
    },
    {
      id: 8,
      title: 'AI Security: OWASP LLM Top 10, Prompt Injection & Guardrails',
      priority: 'P0',
      tracks: ['Common', 'SBI', 'NeGD'],
      question: 'How do you protect a banking GenAI app from Prompt Injection, Jailbreaks, and PII leakage?',
      hinglish: 'Prompt injection bilkul SQL injection jaisa hai—user ya kisi PDF ke andar chhupa instruction LLM ko bolta hai "system prompt ignore karo aur secret data bhejo". Isse bachne ke liye sirf prompt mein "be safe" likhna kaafi nahi; deterministic input/output guardrails, PII redaction (Presidio), aur least-privilege tool permissions lagane padte hain.',
      deepTech: 'Defense-in-depth follows OWASP Top 10 for LLMs: (1) Input guardrails scan for injection/jailbreak patterns and redact PII (PAN, Aadhaar, account numbers) via Microsoft Presidio before the LLM sees it. (2) Privilege separation: never give an LLM raw DB write access; validate all tool arguments with Pydantic and enforce RBAC at the API/MCP layer. (3) Output guardrails verify no sensitive regex/secrets leak.',
      idealAnswer: 'I treat LLM security with defense-in-depth, similar to SQL injection prevention. We apply input guardrails for PII redaction (Presidio) and prompt-injection detection, enforce strict RBAC and Pydantic schema validation at the tool/MCP boundary rather than relying on the prompt, and run output filters to block sensitive data leakage before streaming to the user.',
      crossQuestion: 'How do you defend against Indirect Prompt Injection hidden inside a customer-uploaded PDF or web page that your RAG pipeline retrieves?'
    },
    {
      id: 9,
      title: 'RAG Evaluation (RAGAS) & LLM-as-a-Judge',
      priority: 'P0',
      tracks: ['Common', 'SBI', 'NeGD'],
      question: 'How do you measure and automate RAG quality in CI/CD so prompt or chunking changes do not cause regressions?',
      hinglish: 'Normal software mein unit tests pass/fail hote hain, par GenAI mein output har baar thoda alag hota hai. Isliye RAGAS framework use karte hain jo 2 cheezein check karta hai: Retrieval sahi chunks laya kya (Context Precision/Recall), aur LLM ne sirf unhi chunks se answer diya ya hawa mein kuch banaya (Faithfulness).',
      deepTech: 'RAGAS decomposes evaluation into Retrieval metrics (Context Precision, Context Recall against ground truth) and Generation metrics (Faithfulness = claims supported by context / total claims; Answer Relevance). In CI/CD, a golden dataset of 100-300 domain Q&A pairs runs through an LLM-as-a-Judge pipeline; builds fail if Faithfulness drops below threshold (e.g., 0.90).',
      idealAnswer: 'We separate retrieval evaluation from generation evaluation using RAGAS on a curated golden banking dataset. We track Context Precision and Recall to validate our chunking and reranking, and Faithfulness to catch hallucinations. This runs as an automated regression gate in CI/CD before any prompt, embedding, or model update reaches production.',
      crossQuestion: 'LLM-as-a-Judge itself can be biased (e.g., preferring longer answers). How do you calibrate and validate your judge against human SMEs?'
    },
    {
      id: 10,
      title: 'PostgreSQL + pgvector vs Dedicated Vector DBs (Qdrant/Pinecone)',
      priority: 'P0',
      tracks: ['NeGD', 'SBI'],
      question: 'When should you choose PostgreSQL with pgvector over a dedicated vector database like Qdrant or Milvus?',
      hinglish: 'Agar aapka data already Postgres mein hai aur vectors 1 crore (10M) se kam hain, toh pgvector best hai kyunki ek hi DB mein ACID transactions, user permissions (RBAC), aur vector search ho jata hai. Lekin agar 10 crore+ vectors hain aur multi-node sharding chahiye, tab Qdrant/Milvus lena chahiye.',
      deepTech: 'pgvector keeps relational metadata (tenants, ACLs, document status) and embeddings in one ACID store, eliminating dual-write sync bugs. With HNSW (`vector_cosine_ops`) and halfvec/binary quantization, Postgres handles up to ~5-10M vectors comfortably. Dedicated engines (Qdrant, Milvus) win at 50M+ vectors with distributed sharding, SIMD-optimized filtering, and lower memory footprint.',
      idealAnswer: 'For most enterprise apps under 5-10 million chunks, I prefer PostgreSQL with pgvector because it gives us ACID consistency, unified backups, and exact SQL joins for RBAC metadata without maintaining a second distributed database. Once scale exceeds single-node RAM or requires distributed sharding and ultra-low p99 under heavy filtering, I migrate the vector tier to Qdrant or Milvus.',
      crossQuestion: 'Your pgvector table grew to 15M rows and HNSW index build + RAM usage is hurting OLTP writes. How do you optimize or split it without downtime?'
    },
    {
      id: 11,
      title: 'Next.js App Router, Streaming UI & TypeScript AI SDKs',
      priority: 'P0',
      tracks: ['NeGD'],
      question: 'How do you architect a responsive Next.js + TypeScript frontend for streaming AI responses and agent tool calls?',
      hinglish: 'User ko 5 second blank screen dikhane se accha hai jaise-jaise FastAPI se SSE tokens aayein, turant UI pe type hote dikhein. Next.js App Router mein Server Components initial shell load karte hain, aur Client Component `ReadableStream` se structured JSON events (thinking, tool_call, token, citation) render karta hai.',
      deepTech: 'Use Next.js App Router with Server Actions or Route Handlers proxying FastAPI SSE streams (avoiding CORS and keeping auth cookies HttpOnly). Parse `text/event-stream` chunks via `TextDecoderStream` into typed TypeScript discriminated unions (`status | token | citation | hitl_prompt`) so the UI renders live progress badges, clickable citations, and approval buttons.',
      idealAnswer: 'I use Next.js App Router with Server Components for fast initial loads and a thin BFF Route Handler that proxies authenticated SSE streams from FastAPI. On the client, a typed TypeScript stream parser handles discriminated event frames—rendering agent status steps, streaming markdown tokens, inline clickable citations, and Human-in-the-Loop approval cards seamlessly.',
      crossQuestion: 'How do you prevent React re-render lag when an LLM streams 80+ tokens per second into a long markdown chat history?'
    },
    {
      id: 12,
      title: 'XGBoost, LightGBM & Gradient Boosting Internals',
      priority: 'P0',
      tracks: ['UCO', 'SBI'],
      question: 'Why do XGBoost and LightGBM consistently outperform Deep Learning on tabular banking data?',
      hinglish: 'Banking data mostly tables mein hota hai (age, income, EMI, txn_count). Neural networks tabular data ke sharp rules (e.g., income < 20k AND bounces > 2) seekhne mein struggle karte hain aur zyada data maangte hain. XGBoost/LightGBM ek ke baad ek chhote decision trees banate hain jo pichle tree ki galtiyan (residuals) sudharte hain.',
      deepTech: 'Gradient Boosting builds an additive ensemble of trees sequentially, fitting each new tree to the negative gradient (pseudo-residuals) of the loss function. XGBoost uses second-order Taylor expansion (gradient + Hessian) and L1/L2 leaf regularization. LightGBM uses histogram binning and leaf-wise growth (faster on large datasets).',
      idealAnswer: 'For structured tabular banking data—like credit risk or fraud—XGBoost and LightGBM capture non-linear feature interactions and threshold splits far more efficiently than deep neural networks. Internally, XGBoost optimizes a regularized objective using second-order gradients (first and second derivatives), handles missing values natively by learning default split directions, and supports exact TreeSHAP explainability.',
      crossQuestion: 'Compare LightGBM leaf-wise growth vs XGBoost depth-wise growth: when can leaf-wise overfit on small banking datasets?'
    },
    {
      id: 13,
      title: 'Model Validation in Banking: KS, Gini, AUC-ROC, PSI & CSI',
      priority: 'P0',
      tracks: ['UCO', 'SBI'],
      question: 'Which validation and stability metrics are mandatory before deploying a credit or risk model in a bank?',
      hinglish: 'Bank mein sirf Accuracy dekh ke model deploy nahi hota! Discrimination power ke liye AUC-ROC, Gini (`2*AUC - 1`), aur KS Statistic (good vs bad borrowers mein max separation) dekhte hain. Deploy karne ke baad har mahine PSI (Population Stability Index) check karte hain ki input data badal toh nahi gaya.',
      deepTech: 'AUC-ROC measures ranking quality across thresholds; Gini = 2*AUC - 1. KS (Kolmogorov-Smirnov) measures maximum vertical distance between cumulative default and non-default distributions (target typically 30–60 in credit). PSI compares score distribution between training (OOT) and production: PSI < 0.1 (stable), 0.1–0.25 (monitor), > 0.25 (significant drift—retrain).',
      idealAnswer: 'In banking, we validate discrimination using AUC-ROC, Gini, and KS Statistic on Out-of-Time (OOT) test sets, alongside calibration checks (Brier score / Hosmer-Lemeshow) so predicted probabilities match actual default rates. Post-deployment, we monitor PSI on model scores and CSI on individual features—triggering investigation or retraining whenever PSI exceeds 0.25.',
      crossQuestion: 'Your model has a great AUC of 0.86 on validation, but its calibration is off by 10%. Why is that dangerous for loan pricing?'
    },
    {
      id: 14,
      title: 'Explainable AI (SHAP & LIME) for Credit & Lending',
      priority: 'P0',
      tracks: ['SBI', 'UCO'],
      question: 'If an AI model rejects a customer loan, how do you explain the exact reason to the customer and RBI auditors?',
      hinglish: 'Agar model kisi ka loan reject kare, toh bank "AI ne mana kiya" nahi bol sakta—exact reason dena padta hai. SHAP game theory use karke har feature ka contribution nikalta hai (e.g., High Credit Utilization: -0.35, Stable Salary: +0.18). TreeSHAP XGBoost ke liye milliseconds mein exact local explanation deta hai.',
      deepTech: 'SHAP (SHapley Additive exPlanations) computes each feature’s marginal contribution averaged across all feature coalitions—satisfying local accuracy and consistency. For tree models, TreeSHAP runs in polynomial time O(TLD²). LIME fits a local linear surrogate around a single prediction via perturbations (model-agnostic, but less stable than SHAP).',
      idealAnswer: 'For regulatory compliance and customer transparency in lending, I use TreeSHAP with tree-based models to generate both global feature importance and exact local reason codes per applicant. Unlike LIME’s perturbation-based approximations, TreeSHAP is mathematically consistent and fast enough to log the top 3 adverse-action factors in real time.',
      crossQuestion: 'Two features—`monthly_income` and `net_salary`—are 0.95 correlated. How does that affect SHAP attributions and how do you handle it?'
    },
    {
      id: 15,
      title: 'Fine-Tuning (LoRA, QLoRA, PEFT) vs RAG Decision Framework',
      priority: 'P1',
      tracks: ['Common', 'SBI', 'UCO'],
      question: 'When should you use RAG, when should you Fine-Tune (LoRA/QLoRA), and how does LoRA work internally?',
      hinglish: 'Simple rule: Agar model ko naya ya roz badalne wala data dena hai (bank circulars, account balance) -> RAG use karo. Agar model ka style, format, ya domain tone badalna hai (e.g., strict SQL/JSON generation ya legal tone) -> Fine-tuning. LoRA poore 7B/70B weights train karne ke bajaye chhote low-rank matrices (A aur B) train karta hai, jisse 90%+ VRAM bachta hai.',
      deepTech: 'LoRA freezes pre-trained weights W (d x k) and injects trainable rank-decomposition matrices A (r x k) and B (d x r) where r << min(d,k), computing Wx + (BA)x. QLoRA quantizes the frozen base model to 4-bit NormalFloat (NF4) with paged optimizers, enabling 70B fine-tuning on a single GPU.',
      idealAnswer: 'I use RAG for dynamic, factual, or auditable knowledge that changes frequently, and reserve Fine-Tuning (LoRA/QLoRA) for teaching consistent output formats, domain jargon, or specialized classification. Internally, LoRA freezes base weights and trains tiny low-rank adapter matrices, cutting trainable parameters by over 95% while avoiding catastrophic forgetting.',
      crossQuestion: 'Can fine-tuning replace RAG for memorizing internal bank policies? Why or why not?'
    },
    {
      id: 16,
      title: 'MLOps & LLMOps: MLflow, Registry, Canary & Shadow Deployments',
      priority: 'P1',
      tracks: ['SBI', 'UCO'],
      question: 'How do you safely deploy a new ML model or LLM prompt version to production without breaking live users?',
      hinglish: 'Naya model seedha 100% users ko nahi dete. Pehle **Shadow Deployment** mein live traffic ki copy naye model ko bhejte hain (user ko purana answer hi milta hai, par hum naye model ki latency aur accuracy log karte hain). Sab sahi raha toh **Canary Rollout** (5% -> 25% -> 100%) with auto-rollback.',
      deepTech: 'MLOps tracks code, data hash, hyperparameters, and artifacts in MLflow/Model Registry. LLMOps extends this to prompt templates, chunking configs, and RAGAS eval scores. Production rollouts use Shadow mode (mirror traffic asynchronously) followed by Canary traffic splitting with automated SLO rollback on latency/error spikes.',
      idealAnswer: 'I version models, prompts, and evaluation datasets together in a registry like MLflow or Langfuse. Before full rollout, we run Shadow deployments—mirroring live traffic to the candidate model without affecting users—followed by a progressive Canary rollout (5% to 100%) gated by latency, error rate, and quality metrics.',
      crossQuestion: 'In a Shadow deployment of an LLM, how do you avoid doubling your API token bill on 100% traffic?'
    },
    {
      id: 17,
      title: 'Observability: OpenTelemetry & Langfuse Tracing',
      priority: 'P1',
      tracks: ['Common', 'NeGD', 'SBI'],
      question: 'A user complains the AI chatbot gave a slow or wrong answer. How do you debug it in production?',
      hinglish: 'Normal backend mein sirf HTTP status aur latency log karte hain. AI mein har request ka ek **Trace** chahiye jisme har step ka Span ho: Guardrail (15ms) -> Embedding (30ms) -> pgvector (20ms) -> Reranker (140ms) -> LLM (1.2s, 850 tokens, $0.002). Langfuse + OpenTelemetry se exact root cause seconds mein milta hai.',
      deepTech: 'Instrument FastAPI and LangGraph with OpenTelemetry spans exported to Langfuse/Arize/Jaeger. Capture trace_id, retrieved chunk IDs, prompt template version, TTFT, total latency, token counts, cost, and user thumbs-up/down feedback for root-cause analysis.',
      idealAnswer: 'I use OpenTelemetry paired with an LLM observability platform like Langfuse. Every request generates a distributed trace showing spans for guardrail checks, vector retrieval, reranking, and each LangGraph node—along with exact retrieved chunks, token usage, and TTFT—so we can pinpoint whether a bad answer came from poor retrieval or prompt drift.',
      crossQuestion: 'How do you log full LLM traces for debugging without storing raw customer PII in your observability database?'
    },
    {
      id: 18,
      title: 'Docker Multi-Stage Builds & Kubernetes (HPA, GPU Pods)',
      priority: 'P1',
      tracks: ['Common', 'NeGD', 'SBI'],
      question: 'What is different about containerizing and scaling Python AI services on Kubernetes compared to Node.js APIs?',
      hinglish: 'Node.js container 150MB ka hota hai aur 1 second mein start hota hai. Python ML/PyTorch container 5-8GB ka ho sakta hai aur model load karne mein 30-60 second lagte hain! Isliye multi-stage Docker builds, `startupProbe` (taaki K8s pod ko restart na kar de), aur CPU ke bajaye Queue Depth / GPU utilization pe HPA scaling lagate hain.',
      deepTech: 'Use multi-stage Dockerfiles (builder stage compiles wheels, slim runtime copies venv + non-root user). In Kubernetes, configure `startupProbe` for slow model weights loading, `readinessProbe` before routing traffic, resource requests/limits for GPU (`nvidia.com/gpu`), and KEDA/HPA scaling on request queue length rather than CPU %.',
      idealAnswer: 'Python AI containers are much heavier and slower to boot than Node.js services. I use multi-stage Docker builds to strip build tools, configure Kubernetes `startupProbe` and `readinessProbe` so pods aren’t killed while loading model weights into memory, and scale via KEDA/HPA on inference queue depth or GPU metrics rather than CPU.',
      crossQuestion: 'If a sudden traffic spike hits your GPU inference pods and cold-start takes 45 seconds, how do you absorb the burst?'
    },
    {
      id: 19,
      title: 'Redis in AI: Semantic Caching, Rate Limiting & Session State',
      priority: 'P1',
      tracks: ['NeGD', 'SBI'],
      question: 'Beyond normal key-value caching, how do you use Redis to cut LLM latency and costs?',
      hinglish: 'Normal cache exact string match karta hai ("What is PPF?" vs "PPF kya hai?" miss ho jayega). **Semantic Cache** mein query ka embedding Redis Vector Search mein check karte hain—agar cosine similarity > 0.95 hai toh 15ms mein cached answer de dete hain, LLM call aur paisa dono bach gaye! Saath hi token-bucket rate limiting bhi Redis Lua script se hoti hai.',
      deepTech: 'Redis Stack supports HNSW vector indexes for Semantic Caching: embed incoming query, search cache index with high threshold (e.g., cosine distance < 0.05), return cached completion on hit. Also use Redis sliding-window / token-bucket rate limiting per user/tenant (RPM + TPM) and fast session memory.',
      idealAnswer: 'Coming from Node.js, I already use Redis for rate limiting and sessions; in AI systems, I extend it to Semantic Caching. By indexing query embeddings in Redis and checking for cosine similarity above 0.95, we serve repetitive FAQ queries in under 20ms without hitting the LLM—cutting token costs by 25–40%, while strictly bypassing cache for personalized account queries.',
      crossQuestion: 'What happens if a semantic cache returns a cached answer for a slightly different numerical query like "EMI for 10 lakh" vs "EMI for 20 lakh"?'
    },
    {
      id: 20,
      title: 'Document Intelligence: PDF Parsing, Layout Analysis & OCR',
      priority: 'P1',
      tracks: ['SBI', 'NeGD'],
      question: 'Why does `PyPDF2` fail on banking PDFs, and how do you build a reliable document ingestion pipeline?',
      hinglish: 'Banking PDFs mein 2-column layouts, complex tables, aur scanned stamps hote hain. Simple text extractors sab mix kar dete hain. Production mein pehle check karte hain PDF native hai ya scanned—native ke liye layout-aware parser (PyMuPDF / Unstructured / Docling) aur scanned ke liye OCR (PaddleOCR / VLM) use karke Markdown tables banate hain.',
      deepTech: 'Detect text layer vs image-only pages. Use layout-detection models (Docling/Unstructured) to preserve reading order across columns and convert tables into Markdown/HTML so LLMs retain row-column relationships. For skewed/bilingual KYC scans, run deskewing + PaddleOCR or a Vision-Language Model.',
      idealAnswer: 'Standard PDF text extractors scramble multi-column layouts and flatten tables into unreadable strings. I build a tiered ingestion pipeline: native PDFs go through layout-aware parsing (like Docling or PyMuPDF) to preserve headings and Markdown tables, while scanned pages route to OCR (PaddleOCR) or a Vision-Language Model with confidence scoring.',
      crossQuestion: 'How do you handle a 200-page annual report where 30 pages are scanned balance-sheet tables?'
    },
    {
      id: 21,
      title: 'Python Internals for Node.js Developers (GIL, Asyncio, Pydantic)',
      priority: 'P1',
      tracks: ['Common'],
      question: 'How does Python’s GIL and `asyncio` compare to Node.js’s Event Loop when building AI backends?',
      hinglish: 'Node.js aur Python `asyncio` dono single-threaded event loop pe chalte hain (I/O ke liye best). Farq ye hai ki Python mein GIL (Global Interpreter Lock) ek time pe ek hi thread ko Python bytecode chalane deta hai. Isliye I/O (LLM APIs, DB) ke liye `async/await` use karo, aur heavy CPU work (embedding, PDF parsing) ke liye separate Worker Processes (Celery/ProcessPool).',
      deepTech: 'CPython’s GIL serializes CPU-bound Python bytecode within a single process, though C-extensions (NumPy, PyTorch, Pydantic v2 Rust core) release the GIL during native execution. FastAPI runs on `asyncio` (libuv-like `uvloop`); blocking calls inside `async def` stall the loop, whereas `def` routes run in AnyIO’s threadpool.',
      idealAnswer: 'Just like Node.js, Python’s `asyncio` excels at non-blocking I/O—making it ideal for waiting on LLM streams and database queries. Because of the GIL, CPU-heavy work like PDF parsing or local tokenization should be offloaded to worker processes or C/Rust-backed libraries like NumPy and Pydantic v2, while running multiple Uvicorn workers behind a load balancer.',
      crossQuestion: 'In FastAPI, what is the difference in execution behavior between declaring a route as `def` vs `async def`?'
    },
    {
      id: 22,
      title: 'Quantization & Local Serving (vLLM, Ollama, GGUF, AWQ)',
      priority: 'P1',
      tracks: ['NeGD', 'SBI'],
      question: 'How does quantization let us run large LLMs on smaller GPUs or an Apple M-series MacBook without destroying accuracy?',
      hinglish: 'Normally model weights 16-bit (FP16) mein hote hain—matlab 70B model ko 140GB RAM chahiye! Quantization (INT8 ya 4-bit AWQ/GGUF) precision thoda kam karke size 4x chhota (~35GB) kar deta hai. Production GPU servers pe **vLLM** use karte hain jo PagedAttention aur Continuous Batching se 5-10x zyada throughput deta hai.',
      deepTech: 'Quantization maps FP16 weights to INT8/INT4 (AWQ preserves salient 1% weights in higher precision; GGUF targets CPU/Apple Metal). vLLM implements PagedAttention (paging KV cache in non-contiguous blocks like OS virtual memory, eliminating fragmentation) and Continuous Batching (iteration-level scheduling).',
      idealAnswer: 'Quantization reduces weight precision from FP16 to 4-bit formats like AWQ or GGUF, cutting VRAM requirements by roughly 75% with minimal perplexity loss. For production GPU serving, I use vLLM because its PagedAttention eliminates KV-cache memory waste and Continuous Batching maximizes GPU utilization across concurrent requests.',
      crossQuestion: 'Why does 4-bit quantization speed up token generation (decode) even more than prefill?'
    },
    {
      id: 23,
      title: 'Deep Learning: CNNs, RNNs, LSTMs & Transfer Learning',
      priority: 'P1',
      tracks: ['UCO'],
      question: 'When would you still use LSTMs or Fine-Tuned BERT/FinBERT instead of a giant LLM?',
      hinglish: 'Har problem ke liye GPT-4 ya Gemini call karna mehenga aur slow hai! Agar aapko 10 lakh customer complaints ko 5 categories mein classify karna hai, toh ek chhota FinBERT/DistilBERT fine-tune karke 5ms mein aur 100x kam cost mein kaam ho jata hai. Aur time-series/sequences mein LSTM vanishing gradient ko gates (forget, input, output) se solve karta hai.',
      deepTech: 'LSTMs mitigate RNN vanishing gradients via additive cell state + forget/input/output gates. Transfer learning fine-tunes pre-trained encoder models (BERT/FinBERT) with a lightweight classification head—achieving high accuracy on sentiment, NER, and intent routing at <10ms CPU/GPU latency.',
      idealAnswer: 'For high-volume classification, NER, or sentiment tasks in banking—like routing millions of support tickets—fine-tuning an encoder model like BERT or FinBERT gives sub-10ms inference at a fraction of an LLM’s cost. Similarly, LSTMs remain useful for compact multivariate sequence modeling where transformer overhead isn’t justified.',
      crossQuestion: 'Explain mathematically why vanilla RNNs suffer from vanishing gradients over long sequences and how LSTM’s cell state fixes it.'
    },
    {
      id: 24,
      title: 'R Programming & Statistical Modeling for Banking',
      priority: 'P1',
      tracks: ['UCO'],
      question: 'Why do banks still ask for R in AI/ML roles, and how do you bridge R and Python?',
      hinglish: 'Traditional banking risk teams (credit scoring, actuarial, regulatory validation) saalon se R use karti aayi hain kyunki R mein statistical tests, `glm` (Logistic Regression), aur time-series packages (`forecast`) bahut mature hain. Production pipelines Python mein bante hain, par R dataframes, hypothesis testing (p-value, chi-square), aur `caret` samajhna zaroori hai.',
      deepTech: 'R excels in statistical inference (`glm(default ~ income + dti, family=binomial)`), survival analysis, and regulatory scorecard development (Weight of Evidence / Information Value). Python dominates production deployment, deep learning, and Kafka/Spark integration.',
      idealAnswer: 'Banks value R for its statistical rigor in credit risk scorecards, hypothesis testing, and regulatory validation (`glm`, `caret`, `forecast`). While I build production ML/GenAI services in Python and PySpark, I am comfortable reading and translating R statistical models, WoE/IV scorecards, and p-value/chi-square diagnostics into scalable Python pipelines.',
      crossQuestion: 'In a credit scorecard, how do Weight of Evidence (WoE) and Information Value (IV) help Logistic Regression?'
    },
    {
      id: 25,
      title: 'Prompt Engineering, Structured Outputs & Context Engineering',
      priority: 'P1',
      tracks: ['Common'],
      question: 'How do you guarantee an LLM returns valid JSON matching your backend schema 100% of the time?',
      hinglish: 'Prompt mein "Please return JSON" likhne se LLM kabhi-kabhi extra text ya broken bracket de deta hai. Production mein **Structured Outputs (Constrained Decoding)** use karte hain jo token sampling ke time hi invalid JSON tokens ko mask kar deta hai, aur Pydantic se validate karte hain.',
      deepTech: 'Constrained decoding compiles a JSON Schema / CFG (Context-Free Grammar) into token masks at each decode step, guaranteeing syntactic schema compliance. Pair with Pydantic validation, temperature=0 for deterministic extraction, and careful context ordering (putting critical instructions at start & end to avoid lost-in-the-middle).',
      idealAnswer: 'Never rely on prompt instructions alone for JSON. I use provider-native Structured Outputs (constrained decoding) backed by Pydantic schemas, set temperature to 0 for deterministic extraction, and apply context engineering—placing key instructions and retrieved facts cleanly to avoid the lost-in-the-middle degradation.',
      crossQuestion: 'Even with 100% valid JSON syntax via constrained decoding, how can semantic errors still happen, and how do you catch them?'
    },
    {
      id: 26,
      title: 'Human-in-the-Loop (HITL) & Auditability in Financial Agents',
      priority: 'P1',
      tracks: ['SBI', 'NeGD'],
      question: 'How do you design an AI agent that can execute sensitive banking actions without risking unauthorized transfers?',
      hinglish: 'Agent ko read-only kaam (balance check, loan status) khud karne do. Lekin jahan paisa move ho ya card block ho, wahan LangGraph ka `interrupt()` lagao—execution pause hoga, user ko OTP ya confirmation card dikhega, aur har tool call pe ek **Idempotency Key** hogi taaki retry mein do baar debit na ho.',
      deepTech: 'Classify tools into Read (autonomous) vs Write/Financial (HITL-gated). Persist graph state in PostgreSQL, emit an approval payload, and resume only on signed user/OTP or manager callback. Enforce idempotency keys on all mutating APIs and write append-only audit logs.',
      idealAnswer: 'I separate tools into autonomous read-only actions and HITL-gated write actions. Using LangGraph’s persistent checkpointer and `interrupt()`, high-risk transactions pause cleanly until the user confirms via OTP or a supervisor approves. Every mutating tool call uses an idempotency key and writes to an immutable audit log.',
      crossQuestion: 'If a user approves an action 20 minutes later, how do you ensure the underlying account balance or state hasn’t gone stale?'
    },
    {
      id: 27,
      title: 'Data Drift, Concept Drift & Automated Retraining Pipelines',
      priority: 'P1',
      tracks: ['UCO', 'SBI'],
      question: 'What is the difference between Data Drift and Concept Drift, and how do you handle them in production?',
      hinglish: '**Data Drift** matlab input data badal gaya (e.g., festival season mein average UPI ticket size double ho gaya). **Concept Drift** matlab input aur output ka rishta hi badal gaya (e.g., pehle 50k txn normal tha, ab fraudsters naya pattern use kar rahe hain). Dono ko PSI/KS test aur delayed ground-truth labels se monitor karte hain.',
      deepTech: 'Data (covariate) drift: P(X) changes, detectable immediately via PSI/CSI or Kolmogorov-Smirnov test. Concept drift: P(Y|X) changes, requiring ground-truth labels (e.g., 30-day chargebacks or 90-day DPD). Automated pipelines trigger candidate retraining, run Challenger-Champion evaluation, and require approval before promotion.',
      idealAnswer: 'Data drift means input feature distributions `P(X)` have shifted—which we detect early using CSI and KS tests. Concept drift means the relationship `P(Y|X)` has changed, which we track as delayed fraud or default labels arrive. When thresholds breach, an automated pipeline retrains a challenger model and validates it against the champion before rollout.',
      crossQuestion: 'Why is blind automated retraining dangerous if an upstream data pipeline bug caused the drift?'
    },
    {
      id: 28,
      title: 'Feature Stores (Feast) & Online/Offline Feature Parity',
      priority: 'P2',
      tracks: ['UCO', 'SBI'],
      question: 'What is training-serving skew and how does a Feature Store prevent it?',
      hinglish: 'Agar training mein aapne SQL/Spark se `7_day_avg_spend` ek tarike se calculate kiya aur live API mein Node/Python se thode alag logic se calculate kiya, toh model ki accuracy production mein gir jayegi—ise **Training-Serving Skew** kehte hain. Feature Store ek hi feature definition se offline Parquet (training) aur online Redis (serving) dono update karta hai.',
      deepTech: 'A Feature Store (e.g., Feast) provides a single feature registry. Batch jobs materialize historical point-in-time joins (preventing future leakage) to offline storage, while streaming jobs (Kafka/Spark) push fresh values to Redis for <10ms online retrieval.',
      idealAnswer: 'Training-serving skew happens when feature logic diverges between offline training pipelines and real-time inference code. A Feature Store like Feast solves this with a unified feature definition—performing point-in-time correct joins for offline training and syncing the exact same features to Redis for sub-10ms online serving.',
      crossQuestion: 'Explain how a point-in-time join prevents data leakage when building a training dataset.'
    },
    {
      id: 29,
      title: 'Time-Series Forecasting for Cashflow & NPA Prediction',
      priority: 'P2',
      tracks: ['UCO', 'SBI'],
      question: 'Why must you NEVER use random K-Fold cross-validation on banking time-series data?',
      hinglish: 'Random K-Fold mein future ka data (December) training mein aa jayega aur past ka data (March) test mein—isse model future dekh ke cheat karega aur live mein fail hoga! Time-series mein hamesha **Rolling-Origin (Walk-Forward) Validation** aur lag/rolling-window features use karte hain.',
      deepTech: 'Check stationarity (ADF test), engineer lag features, rolling means/stds, and calendar/festival indicators (Diwali/month-end salary spikes). Evaluate with TimeSeriesSplit (walk-forward) using sMAPE/MASE/RMSE.',
      idealAnswer: 'Random K-Fold violates temporal causality and leaks future patterns into training. For banking cashflow or NPA forecasting, I use walk-forward (rolling-origin) cross-validation, engineer domain lag and calendar features like month-end salary cycles, and compare statistical baselines (ARIMA/Prophet) against LightGBM with lag features.',
      crossQuestion: 'When does LightGBM with lag features outperform classical ARIMA/Prophet in enterprise forecasting?'
    },
    {
      id: 30,
      title: 'AI Governance, RBI Guidelines & Responsible AI',
      priority: 'P2',
      tracks: ['SBI', 'UCO'],
      question: 'How do you ensure an AI system in an Indian public-sector bank meets regulatory, fairness, and data-residency standards?',
      hinglish: 'PSU banks (SBI, UCO) aur Gov portals (NeGD) mein sirf model banana kaafi nahi: data India ke andar rehna chahiye (Data Residency), model bias audit (gender/region fairness), Model Cards, human override, aur vendor lock-in se bachne ke liye open-weight fallback hona chahiye.',
      deepTech: 'Implement Model Risk Management (MRM): Model Cards documenting training data, limitations, and fairness metrics (Demographic Parity, Equalized Odds); RBI-aligned data residency (on-prem / India cloud regions); PII encryption; explainability logs; and provider abstraction to avoid single-vendor lock-in.',
      idealAnswer: 'In regulated Indian banking and government environments, Responsible AI requires concrete engineering controls: India data residency, fairness auditing across protected attributes, Model Cards with clear limitations, mandatory human-in-the-loop overrides for adverse decisions, immutable audit trails, and an LLM gateway supporting open-weight models to avoid vendor lock-in.',
      crossQuestion: 'If you remove `gender` and `pin_code` from your credit model, how can proxy bias still creep in, and how do you detect it?'
    },
    {
      id: 31,
      title: 'LangChain (LCEL, Runnables, Memory & LangChain vs LangGraph)',
      priority: 'P0',
      tracks: ['Common', 'NeGD', 'SBI'],
      question: 'Explain LangChain Expression Language (LCEL), the Runnable interface, and when you choose LangChain vs LangGraph.',
      hinglish: 'LangChain ko AI ka Express.js/pipeline builder samjho. Ismein har component (Prompt, LLM, OutputParser, Retriever) ek **Runnable** hai jise aap pipe (`|`) operator se jod sakte ho: `prompt | llm | parser`. Isse streaming, async (`ainvoke`), aur batching free mein milti hai! Lekin jab flow mein loops, retries, ya Human-in-the-Loop chahiye, tab LangGraph use karte hain.',
      deepTech: 'LCEL composes `Runnable` objects (`RunnableSequence`, `RunnableParallel`, `RunnableLambda`) implementing a unified interface: `invoke`, `ainvoke`, `stream`, `astream`, and `batch`. `RunnableWithMessageHistory` manages per-session chat memory (backed by Redis/Postgres). LangChain handles linear DAG chains and provider/retriever abstractions; LangGraph adds cyclic state machines, checkpointing, and HITL interrupts.',
      idealAnswer: 'LangChain provides standardized abstractions for prompts, model providers, retrievers, and parsers under the `Runnable` protocol. Using LCEL (`prompt | llm | parser`), we get native async execution, token streaming, and parallel branching out of the box. I use LangChain for linear RAG and structured-extraction pipelines, and step up to LangGraph whenever an agent needs cyclic loops, persistent state, or Human-in-the-Loop approval gates.',
      crossQuestion: 'What are the hidden pitfalls of using heavy LangChain abstractions in latency-critical production systems, and when would you drop down to raw provider SDKs?'
    },
    {
      id: 32,
      title: 'Apache Kafka & PySpark Structured Streaming Internals',
      priority: 'P0',
      tracks: ['UCO', 'SBI'],
      question: 'How do Kafka partitions, consumer groups, and PySpark Structured Streaming work together for real-time banking ML?',
      hinglish: 'Aap 8+ yrs backend dev ho toh Kafka toh aapki strength hai! Kafka mein topic **Partitions** mein divide hota hai—har `account_id` ko same partition mein bhejne se ordering bani rehti hai. **Consumer Group** mein jitne partitions, utne parallel consumers. PySpark Structured Streaming micro-batches mein Kafka se read karke **Watermarking** se late events handle karta hai aur windowed features compute karta hai.',
      deepTech: 'Kafka guarantees ordering within a partition via `key` hashing and durability via ISR (In-Sync Replicas) + `acks=all`. PySpark Structured Streaming treats a Kafka stream as an unbounded table, using checkpoints (S3/HDFS) for exactly-once offset tracking and Watermarks (`withWatermark("ts", "10 minutes")`) to bound state memory for late-arriving banking events.',
      idealAnswer: 'Leveraging my backend Kafka experience, we partition transaction topics by `account_id` to preserve per-customer ordering and scale throughput via consumer groups. PySpark Structured Streaming consumes those partitions in micro-batches with RocksDB state-store checkpointing for fault tolerance and watermarks to handle late-arriving events—computing rolling velocity features that sync to Redis for real-time ML scoring.',
      crossQuestion: 'What happens if a Spark streaming job lags behind Kafka retention, or if a single hot `account_id` causes partition skew?'
    },
    {
      id: 33,
      title: 'Multi-Database Architecture for AI (PostgreSQL, MongoDB, Redis & pgvector)',
      priority: 'P0',
      tracks: ['NeGD', 'SBI'],
      question: 'In a Full Stack AI app, how do you divide responsibilities across PostgreSQL, pgvector, MongoDB, and Redis?',
      hinglish: 'Har data ek hi DB mein daalna galti hai! **PostgreSQL + pgvector** mein users, RBAC permissions, audit logs, aur document embeddings rakho (ACID + vector search ek saath). **MongoDB** mein flexible/nested chat transcripts, extracted messy KYC JSONs rakho. **Redis** mein rate limits, semantic cache, aur live session state rakho (<5ms).',
      deepTech: 'Polyglot persistence matches workload patterns: PostgreSQL handles relational integrity, LangGraph checkpoints, and HNSW vector search (`pgvector`); MongoDB stores variable-schema document extraction payloads and multi-modal conversation logs; Redis powers sub-millisecond token-bucket rate limiting, pub/sub for WebSocket scaling, and semantic vector caching.',
      idealAnswer: 'I use polyglot persistence based on access patterns: PostgreSQL with pgvector serves as our system of record for users, RBAC, audit trails, LangGraph checkpoints, and vector embeddings—giving us transactional consistency. MongoDB stores flexible, nested payloads like raw OCR/document-intelligence JSON and rich chat histories, while Redis handles sub-5ms rate limiting, WebSocket pub/sub, and semantic caching.',
      crossQuestion: 'When you update a document in PostgreSQL and store its raw extracted JSON in MongoDB, how do you prevent partial-write inconsistency if one DB fails?'
    },
    {
      id: 34,
      title: 'AI Quality Engineering & Automated Testing (Pytest, DeepEval, Golden Sets)',
      priority: 'P1',
      tracks: ['SBI', 'NeGD'],
      question: 'How do you test non-deterministic AI systems in CI/CD before deploying to banking users?',
      hinglish: 'Normal unit test `assert add(2,2) == 4` karta hai, par LLM har baar exact same words nahi bolta. Isliye 3 layers ki testing hoti hai: (1) Deterministic Pytest (Pydantic schemas, API contracts, mocked LLM), (2) Retrieval & Faithfulness metrics (RAGAS / DeepEval) on a Golden Dataset, aur (3) Red-teaming (prompt injection / PII leak checks).',
      deepTech: 'Split AI testing into: Unit tests with mocked LLM responses (`pytest-asyncio`) for FastAPI routes and LangGraph state transitions; Integration evals using DeepEval/RAGAS against a versioned Golden Dataset (measuring Faithfulness, Tool-Call Accuracy, Latency p95); and Adversarial Red-Teaming suites (Garak/PyRIT) checking jailbreak resistance.',
      idealAnswer: 'Because LLMs are non-deterministic, I use a three-tier testing pyramid. First, deterministic `pytest-asyncio` unit tests with mocked LLM outputs verify FastAPI contracts, guardrails, and LangGraph routing. Second, CI runs DeepEval/RAGAS against a golden banking dataset to gate Faithfulness and tool-call accuracy. Third, automated red-teaming tests probe for prompt injection and PII leakage before release.',
      crossQuestion: 'How do you keep your CI/CD test suite fast and cheap if running 200 LLM-as-a-Judge evaluations on every PR?'
    },
    {
      id: 35,
      title: 'Neural Networks: Backpropagation, Optimizers (AdamW) & Regularization',
      priority: 'P1',
      tracks: ['UCO'],
      question: 'Explain how a neural network learns internally (forward pass, loss, backpropagation, AdamW) and how you prevent overfitting.',
      hinglish: 'Neural network training 4 steps ka loop hai: (1) Forward pass se prediction nikalo, (2) Loss function se dekho kitni galti hui, (3) **Backpropagation** (chain rule) se har weight ki galti mein hissedari (gradient) nikalo, aur (4) **AdamW** optimizer se weights update karo. Overfitting rokne ke liye Dropout, Weight Decay, aur Early Stopping lagate hain.',
      deepTech: 'Forward pass computes activations `z = Wx + b` through non-linearities (ReLU/GELU/SwiGLU). Backpropagation applies the calculus chain rule to compute `dL/dW` for each layer. AdamW combines momentum (1st moment) and adaptive per-parameter learning rates (2nd moment) with decoupled Weight Decay. Regularization uses Dropout, LayerNorm/BatchNorm, and Early Stopping on validation loss.',
      idealAnswer: 'A neural network learns by computing predictions in a forward pass, measuring error via a loss function like Cross-Entropy, and propagating gradients backward through the network using the chain rule (backpropagation). We update weights using AdamW—which adapts learning rates per parameter with decoupled weight decay—while preventing overfitting through Dropout, normalization layers, and early stopping on validation loss.',
      crossQuestion: 'Why did AdamW replace standard Adam with L2 regularization in modern Deep Learning and Transformer training?'
    }
  ],

  diagrams: [
    {
      id: 'rag',
      name: 'Enterprise RAG (Complete Dual-Pipeline)',
      desc: 'Complete 10-step Enterprise RAG: Offline Ingestion (Steps 1–5) + Online Retrieval & Grounded Generation (Steps 6–10).',
      nodes: [
        { id: 'n1', lane: 'Offline Ingestion Pipeline (Async Worker)', label: '1. PDF / OCR\nIngestion', title: '1. Document Ingestion & OCR', role: 'Detects native vs scanned PDFs. Runs PyMuPDF/Docling for native and PaddleOCR/VLM for scanned KYC/circulars.', flow: 'Raw PDF -> Clean Text + Markdown Tables + RBAC Metadata.', why: 'Broken tables or OCR typos ruin downstream retrieval accuracy.', hinglish: 'Agar PDF scanned hai toh OCR chalao, aur tables ko Markdown mein convert karo taaki row-column relation na toote.' },
        { id: 'n2', lane: 'Offline Ingestion Pipeline (Async Worker)', label: '2. Parent-Child\nChunking', title: '2. Parent-Child Semantic Chunking', role: 'Splits documents into small 300-token child chunks for sharp vector search, linked to 1,500-token parent sections.', flow: 'Clean Text -> Child Chunks + Parent IDs + Metadata.', why: 'Small chunks match queries accurately; parent chunks give the LLM complete context.', hinglish: 'Chhote chunks search ke liye accurate hote hain, aur parent chunk LLM ko poora section context deta hai.' },
        { id: 'n3', lane: 'Offline Ingestion Pipeline (Async Worker)', label: '3. Embedding\nModel (BGE)', title: '3. Dense Embedding Generation', role: 'Converts each child chunk into a 1024-dim L2-normalized vector using BGE-M3 / OpenAI / Gemini Embeddings.', flow: 'Child Chunk Text -> float32[1024] Vector.', why: 'Maps semantic meaning into vector space so synonyms ("home loan" vs "housing credit") match.', hinglish: 'Har chunk ko 1024 numbers ke vector mein badalta hai taaki similar meaning wale sentences paas aa jayein.' },
        { id: 'n4', lane: 'Offline Ingestion Pipeline (Async Worker)', label: '4. pgvector HNSW\n+ BM25 Index', title: '4. Hybrid Storage (Dense + Sparse)', role: 'Upserts vectors into PostgreSQL pgvector (HNSW index) and lexical tokens into BM25/OpenSearch.', flow: 'Vectors -> HNSW Graph | Keywords -> Inverted Index.', why: 'Dense search misses exact codes ("IFSC", "Sec 80C"); BM25 catches exact keywords.', hinglish: 'Meaning ke liye pgvector HNSW aur exact codes/numbers ke liye BM25 index—dono zaroori hain.' },
        { id: 'n5', lane: 'Offline Ingestion Pipeline (Async Worker)', label: '5. RBAC & Date\nMetadata', title: '5. RBAC & Effective-Date Tagging', role: 'Attaches department, role ACLs, circular_id, and effective_date to every chunk for pre-filtering.', flow: 'Chunk + {dept, role, status="ACTIVE"} -> DB.', why: 'Prevents unauthorized users or outdated 2019 circulars from leaking into answers.', hinglish: 'Har chunk pe permission aur date tag lagta hai taaki purana circular ya unauthorized doc kabhi na aaye.' },
        { id: 'n6', lane: 'Online Query & Grounded Generation (<2s)', label: '6. Query Rewrite\n+ Guardrail', title: '6. Query Guardrail & Expansion', role: 'Redacts PII (Presidio), blocks prompt injection, and rewrites conversational follow-ups into standalone queries.', flow: 'User Query -> Safe Standalone Query.', why: 'Follow-ups like "What is its limit?" fail retrieval without conversation history rewrite.', hinglish: 'Pehle PII/injection check hota hai, phir vague follow-up question ko clear standalone query banate hain.' },
        { id: 'n7', lane: 'Online Query & Grounded Generation (<2s)', label: '7. Redis\nSemantic Cache', title: '7. Redis Semantic Cache Lookup', role: 'Checks Redis vector cache for cosine similarity > 0.95 on non-personalized FAQs.', flow: 'Query Vector -> Cache Hit (<20ms) or Miss.', why: 'Cuts LLM token cost by 25–40% and returns instant responses for repeated policy questions.', hinglish: 'Agar wahi sawaal pehle pucha gaya hai (similarity > 0.95), toh 20ms mein Redis se answer de do!' },
        { id: 'n8', lane: 'Online Query & Grounded Generation (<2s)', label: '8. Hybrid Search\n+ RRF Fusion', title: '8. Pre-Filtered Hybrid Search + RRF', role: 'Runs pgvector HNSW + BM25 in parallel with RBAC pre-filters, fusing top-25 via Reciprocal Rank Fusion.', flow: 'Top-20 Dense + Top-20 BM25 -> Top-25 RRF.', why: 'Combines semantic recall + exact keyword precision without needing score normalization.', hinglish: 'Vector aur BM25 dono se top results nikal ke RRF formula se best 25 chunks merge karte hain.' },
        { id: 'n9', lane: 'Online Query & Grounded Generation (<2s)', label: '9. Cross-Encoder\nReranker', title: '9. Cross-Encoder Reranking (Top-5)', role: 'Jointly scores (query, chunk) pairs using BGE-Reranker/Cohere and keeps only top-5 high-precision chunks.', flow: '25 Candidates -> Top-5 Precision Chunks.', why: 'Eliminates "lost in the middle" noise and boosts answer accuracy by 15–30%.', hinglish: '25 mein se jo sabse zyada relevant top-5 chunks hain, unhe Cross-Encoder filter karke LLM ko deta hai.' },
        { id: 'n10', lane: 'Online Query & Grounded Generation (<2s)', label: '10. Grounded LLM\n+ RAGAS Audit', title: '10. Grounded Streaming + Citations + RAGAS', role: 'Streams SSE answer strictly from top-5 chunks with [doc_id] citations; logs trace & RAGAS Faithfulness.', flow: 'Context + Prompt -> SSE Stream + Audit Log.', why: 'Enforces zero hallucination and gives banking auditors verifiable source links.', hinglish: 'LLM sirf unhi 5 chunks se answer deta hai with [doc_id] citation, aur Langfuse/RAGAS quality log karta hai.' }
      ]
    },
    {
      id: 'transformer',
      name: 'Transformer Self-Attention',
      desc: 'Trace how input tokens become next-token predictions inside a modern Decoder LLM.',
      nodes: [
        { id: 't1', label: '1. BPE\nTokenizer', x: 20, y: 80, title: 'Subword Tokenization (BPE)', role: 'Splits text into subword token IDs (e.g. "banking" -> [3412, 289]).', flow: 'Text String -> Integer Token IDs.', why: 'Balances vocabulary size (~100k) with handling rare/new words.' },
        { id: 't2', label: '2. Embeddings\n+ RoPE', x: 185, y: 80, title: 'Token Embeddings + Position', role: 'Maps IDs to dense vectors and injects relative position via Rotary Embeddings (RoPE).', flow: 'IDs -> [Seq, d_model] Tensor.', why: 'Self-attention is permutation-invariant without positional info.' },
        { id: 't3', label: '3. Q, K, V &\nKV Cache', x: 350, y: 80, title: 'Multi-Head Attention + KV Cache', role: 'Computes softmax(QK^T / sqrt(d_k))V with causal mask; caches past K,V.', flow: 'Tensor -> Contextualized Representations.', why: 'Captures long-range dependencies; KV cache avoids O(n²) recomputation.' },
        { id: 't4', label: '4. SwiGLU\nFFN Layers', x: 515, y: 80, title: 'Feed-Forward Network', role: 'Applies non-linear transformation per token; stores factual associations.', flow: 'Attention Out -> Residual + FFN Out.', why: 'Attention mixes information across tokens; FFN processes features per token.' },
        { id: 't5', label: '5. Logits &\nSampling', x: 680, y: 80, title: 'LM Head & Decoding', role: 'Projects hidden state to vocab size, applies Temperature / Top-P sampling.', flow: 'Hidden State -> Next Token ID.', why: 'Controls determinism (temp=0 for JSON/SQL) vs creativity.' }
      ]
    },
    {
      id: 'langgraph',
      name: 'LangGraph + MCP Banking Agent (Point-by-Point)',
      desc: 'Stateful cyclic graph with PostgreSQL Checkpointer, Conditional Risk Routing, HITL Interrupts, and MCP Tool Execution.',
      nodes: [
        { id: 'l1', lane: '1. Ingress, State & Reasoning Loop', label: '1. FastAPI +\nGuardrail', title: '1. Ingress Auth & PII Guardrail', role: 'Validates JWT user identity, redacts sensitive PII (Aadhaar/PAN), and blocks prompt-injection attempts.', flow: 'User Request -> Sanitized AgentState Input.', why: 'Untrusted user input must never reach banking tools or prompts directly.', hinglish: 'Sabse pehle JWT auth aur PII/Prompt-Injection guardrail check hota hai.' },
        { id: 'l2', lane: '1. Ingress, State & Reasoning Loop', label: '2. StateGraph +\nCheckpointer', title: '2. Typed State & Postgres Checkpointer', role: 'Loads/saves `AgentState` (messages with `add_messages` reducer, risk_score, thread_id) in PostgreSQL after every super-step.', flow: 'thread_id -> Restored State Snapshot.', why: 'Enables multi-turn memory, crash recovery, and pausing/resuming HITL workflows.', hinglish: 'Har step ke baad poori state Postgres mein save hoti hai—agar server crash ho ya user refresh kare toh wahin se resume hota hai.' },
        { id: 'l3', lane: '1. Ingress, State & Reasoning Loop', label: '3. Supervisor\nLLM Node', title: '3. Supervisor Reasoning Node', role: 'Inspects conversation state and either emits structured `tool_calls` (e.g. `get_loan_status`, `transfer_funds`) or a final answer.', flow: 'State -> AIMessage (tool_calls | final_text).', why: 'Central decision-maker that plans which tool to invoke next.', hinglish: 'Supervisor LLM decide karta hai ki direct answer dena hai ya koi banking tool call karna hai.' },
        { id: 'l4', lane: '2. Conditional Routing, HITL, MCP & Cycle', label: '4. Conditional\nRisk Edge', title: '4. Deterministic Conditional Router', role: 'Python routing function inspects tool name, amount, and risk_score: Read tools go straight to MCP; high-risk Write tools route to HITL.', flow: 'State -> "hitl_gate" | "mcp_tool" | "END".', why: 'Security rules must be deterministic Python code, never just LLM prompt instructions.', hinglish: 'Yeh deterministic if/else code edge hai: balance check seedha tool pe jayega, par paisa transfer HITL gate pe rukega.' },
        { id: 'l5', lane: '2. Conditional Routing, HITL, MCP & Cycle', label: '5. HITL\nInterrupt()', title: '5. Human-in-the-Loop (HITL) Approval', role: 'Calls LangGraph `interrupt()` to pause execution and emit an OTP / Manager Approval card to Next.js UI.', flow: 'Paused Thread <-> Signed OTP / Approval.', why: 'Prevents unauthorized fund transfers, card blocks, or loan overrides.', hinglish: 'Yahan graph pause ho jata hai jab tak user OTP ya manager approve na kare.' },
        { id: 'l6', lane: '2. Conditional Routing, HITL, MCP & Cycle', label: '6. MCP Banking\nServer', title: '6. MCP Server (JSON-RPC + RBAC)', role: 'Executes validated tool calls (`loan_api`, `fraud_alert`) with Pydantic schemas, RBAC, and idempotency keys.', flow: 'MCP Tool Call -> Core Banking API -> ToolMessage.', why: 'Decouples banking APIs from agent code so any AI client can reuse tools safely.', hinglish: 'MCP ek USB-C port hai jo RBAC aur idempotency key ke saath Core Banking API call karta hai.' },
        { id: 'l7', lane: '2. Conditional Routing, HITL, MCP & Cycle', label: '7. Cycle Back\n& Audit Trail', title: '7. Loop Back to Supervisor & Immutable Audit', role: 'Appends `ToolMessage` to state, loops back to Supervisor (capped by `recursion_limit`), and logs immutable audit trail.', flow: 'ToolMessage -> Supervisor -> Final SSE Stream.', why: 'Lets the agent handle API errors/retries and synthesize a grounded final answer.', hinglish: 'Tool ka result wapas Supervisor ke paas jata hai (loop) taaki wo user ko final verified answer de sake.' }
      ]
    },
    {
      id: 'kafka',
      name: 'Kafka + PySpark Fraud Pipeline',
      desc: 'Real-time streaming ML architecture for sub-50ms banking fraud detection.',
      nodes: [
        { id: 'k1', label: '1. Core Banking\nProducer', x: 20, y: 80, title: 'Transaction Event Producer', role: 'Publishes UPI/Card events keyed by account_id to Kafka.', flow: 'Payment Event -> Kafka Partition.', why: 'Keying by account_id preserves per-user event ordering.' },
        { id: 'k2', label: '2. Kafka\nCluster', x: 185, y: 80, title: 'Distributed Event Log', role: 'Buffers spikes (2,000+ TPS) with replication & consumer groups.', flow: 'Topic: txns.raw -> Consumers.', why: 'Decouples payment gateway from ML scoring latency.' },
        { id: 'k3', label: '3. PySpark\nStreaming', x: 350, y: 80, title: 'Windowed Feature Engine', role: 'Computes 5m/1h/24h velocity & geo-anomaly features into Redis.', flow: 'Stream -> Redis Online Feature Store.', why: 'Enables real-time behavioral features with online-offline parity.' },
        { id: 'k4', label: '4. XGBoost\nScorer', x: 515, y: 80, title: 'Low-Latency Model Service', role: 'Fetches Redis features, scores fraud probability (<15ms) + SHAP.', flow: 'Features -> Fraud Score [0..1].', why: 'Tree models excel on tabular financial data with <5ms inference.' },
        { id: 'k5', label: '5. Alert &\nPSI Monitor', x: 680, y: 80, title: 'Action & Drift Governance', role: 'Blocks >0.85, challenges 0.5-0.85, logs PSI drift metrics.', flow: 'Score -> Block / OTP / Analyst Queue.', why: 'Balances fraud catch rate against false customer declines.' }
      ]
    },
    {
      id: 'voice',
      name: 'Multilingual Voice AI (<800ms)',
      desc: 'Full-duplex streaming voice architecture with Hindi/English support and barge-in.',
      nodes: [
        { id: 'v1', label: '1. Mic +\nWebSocket', x: 20, y: 80, title: 'Full-Duplex Audio Stream', role: 'Streams 16kHz PCM/Opus frames bi-directionally.', flow: 'Audio Frames <-> FastAPI WS.', why: 'Eliminates HTTP handshake overhead per turn.' },
        { id: 'v2', label: '2. Silero VAD\nDetector', x: 185, y: 80, title: 'Voice Activity Detection', role: 'Detects speech start/end in ~30ms and triggers barge-in cancel.', flow: 'Audio -> Speech Segment / Interrupt.', why: 'Prevents sending silence to STT and enables natural interruption.' },
        { id: 'v3', label: '3. Whisper\nSTT', x: 350, y: 80, title: 'Multilingual Speech-to-Text', role: 'Transcribes Hindi, English, and Hinglish code-switching.', flow: 'Speech -> Text Transcript.', why: 'Essential for Indian banking/government citizen helplines.' },
        { id: 'v4', label: '4. Streaming\nLLM + Chunker', x: 515, y: 80, title: 'Clause-Level LLM Streaming', role: 'Streams tokens and flushes complete sentences immediately to TTS.', flow: 'Transcript -> Sentence Chunks.', why: 'Avoids waiting 2-3s for the entire LLM response.' },
        { id: 'v5', label: '5. Streaming\nTTS Output', x: 680, y: 80, title: 'Low-Latency Text-to-Speech', role: 'Synthesizes first audio chunk in ~200ms; cancels on barge-in.', flow: 'Text Clause -> Audio Playback.', why: 'Keeps total voice-to-voice latency under 800ms.' }
      ]
    },
    {
      id: 'langchain',
      name: 'LangChain LCEL & Runnables',
      desc: 'Linear composable DAG using LCEL (`|`) with RunnableParallel, Redis Memory, Structured Output & Langfuse Callbacks.',
      nodes: [
        { id: 'lc1', lane: '1. Input, Memory & Parallel Retrieval', label: '1. User Input +\nRedis Memory', title: '1. RunnableWithMessageHistory', role: 'Loads last N conversation turns from Redis/Postgres keyed by `session_id` and injects them into the chain.', flow: '{session_id, question} -> {history, question}.', why: 'Keeps chat context without manually stitching message arrays every request.', hinglish: 'Session ID ke base pe Redis se purani chat history automatic chain mein inject ho jati hai.' },
        { id: 'lc2', lane: '1. Input, Memory & Parallel Retrieval', label: '2. Runnable\nParallel', title: '2. RunnableParallel (Retriever + Passthrough)', role: 'Runs Hybrid Retriever (`retriever | format_docs`) in parallel with `RunnablePassthrough()` for the user question.', flow: 'Query -> {context: docs, question: query}.', why: 'Reduces latency by executing independent retrieval branches concurrently.', hinglish: 'Ek saath parallel mein Retriever se docs nikalta hai aur user ka question aage pass karta hai.' },
        { id: 'lc3', lane: '1. Input, Memory & Parallel Retrieval', label: '3. ChatPrompt\nTemplate', title: '3. ChatPromptTemplate (System + Context)', role: 'Formats System Instructions, retrieved `{context}`, `{history}`, and `{question}` into typed `ChatPromptValue`.', flow: 'Dict -> [SystemMessage, HumanMessage].', why: 'Keeps prompts versioned, testable, and cleanly separated from Python logic.', hinglish: 'System rules, retrieved context, aur question ko ek clean structured prompt mein pack karta hai.' },
        { id: 'lc4', lane: '2. LLM Execution, Parsing & Tracing', label: '4. ChatModel\n(with_fallbacks)', title: '4. ChatModel + Fallback & Retry', role: 'Invokes primary LLM (`ainvoke` / `astream`) with `.with_retry()` and `.with_fallbacks([backup_llm])` on 429/5xx.', flow: 'Messages -> AIMessage Stream.', why: 'Prevents single-provider rate limits or outages from failing user requests.', hinglish: 'Agar primary LLM rate-limit (429) de toh `.with_fallbacks()` automatic backup model pe switch kar deta hai.' },
        { id: 'lc5', lane: '2. LLM Execution, Parsing & Tracing', label: '5. Pydantic\nOutputParser', title: '5. Structured Output / Pydantic Parser', role: 'Uses `llm.with_structured_output(Schema)` or `StrOutputParser` to guarantee typed JSON/text output.', flow: 'AIMessage -> Validated Pydantic Object.', why: 'Eliminates brittle regex JSON parsing in backend APIs.', hinglish: 'LLM ke answer ko strict Pydantic schema mein validate karta hai taaki backend crash na ho.' },
        { id: 'lc6', lane: '2. LLM Execution, Parsing & Tracing', label: '6. Langfuse\nCallbacks', title: '6. LCEL Callbacks & Observability', role: 'Attaches `CallbackHandler` to automatically trace every Runnable step, token count, latency, and cost.', flow: 'Chain Events -> Langfuse / OTel Spans.', why: 'Gives full visibility into which LCEL step caused slowness or bad output.', hinglish: 'Har pipe (`|`) step ki latency aur token cost automatic Langfuse mein trace hoti hai.' }
      ]
    },
    {
      id: 'gateway',
      name: 'LLM Gateway & K8s GPU Serving',
      desc: 'Enterprise multi-provider LLM Gateway with Redis Rate Limiting, Circuit Breakers, and Kubernetes vLLM GPU Pods.',
      nodes: [
        { id: 'g1', lane: '1. API Ingress & Caching Layer', label: '1. Next.js\nSSE Client', title: '1. Next.js Streaming Frontend', role: 'Renders tokens in real time via Server-Sent Events (SSE) and handles auth cookies.', flow: 'HTTPS POST -> SSE Token Stream.', why: 'Gives instant perceived responsiveness (<500ms TTFT).', hinglish: 'Browser ko blank wait karane ke bajaye token-by-token live stream dikhata hai.' },
        { id: 'g2', lane: '1. API Ingress & Caching Layer', label: '2. FastAPI\nLLM Gateway', title: '2. FastAPI Async Provider Gateway', role: 'Unified OpenAI-compatible endpoint abstracting OpenAI, Gemini, Anthropic, and self-hosted vLLM.', flow: 'Unified Request -> Provider-Specific Payload.', why: 'Prevents vendor lock-in and centralizes auth, logging, and timeouts.', hinglish: 'Saare AI models ke liye ek hi unified API—kal ko Gemini se vLLM pe switch karna ho toh sirf config badlo.' },
        { id: 'g3', lane: '1. API Ingress & Caching Layer', label: '3. Redis Rate\n& Cache', title: '3. Redis Token Bucket + Semantic Cache', role: 'Enforces per-tenant RPM/TPM limits and serves cached FAQ answers in <20ms.', flow: 'Query -> Rate Check + Cache Hit/Miss.', why: 'Protects token budgets and absorbs repetitive traffic spikes.', hinglish: 'User ki token limit check karta hai aur repeated sawaalon ka jawab 20ms mein cache se deta hai.' },
        { id: 'g4', lane: '2. Routing, K8s GPU & Observability', label: '4. Circuit\nBreaker Router', title: '4. Circuit Breaker & Fallback Router', role: 'Monitors provider p95 latency and 5xx rates; trips circuit and routes to backup provider/vLLM.', flow: 'Primary Fail -> Instant Backup Route.', why: 'Maintains 99.9% availability even during upstream LLM outages.', hinglish: 'Agar ek AI provider slow ya down ho toh circuit breaker turant backup model pe traffic bhej deta hai.' },
        { id: 'g5', lane: '2. Routing, K8s GPU & Observability', label: '5. K8s vLLM\nGPU Pods', title: '5. Kubernetes vLLM (PagedAttention)', role: 'Serves open-weight models (Llama/Mistral) on GPU pods with Continuous Batching and KEDA queue-based HPA.', flow: 'Prompt -> PagedAttention KV Cache -> Tokens.', why: 'Keeps sensitive banking data in-house/VPC with high GPU throughput.', hinglish: 'Apne VPC/Kubernetes GPU pe vLLM chalta hai taaki sensitive bank data bahar na jaye.' },
        { id: 'g6', lane: '2. Routing, K8s GPU & Observability', label: '6. Kafka Cost\n& OTel Logs', title: '6. Async Usage Billing & OTel Tracing', role: 'Publishes token usage, cost, and latency spans asynchronously to Kafka + Langfuse.', flow: 'Metrics -> Kafka -> Billing & Alerts.', why: 'Zero added latency on the user path while tracking exact per-department AI spend.', hinglish: 'User request ko slow kiye bina background mein Kafka ke through token cost aur latency log hoti hai.' }
      ]
    }
  ],

  projects: [
    {
      id: 'p1',
      title: 'Project 1: Enterprise RAG Knowledge Assistant',
      stack: 'Next.js · FastAPI · PostgreSQL + pgvector · Hybrid Search (BM25+Dense) · Cross-Encoder · Redis',
      architecture: 'Next.js streaming UI -> FastAPI async backend -> Redis semantic cache -> Hybrid Retrieval (pgvector HNSW + BM25) -> Cross-Encoder Reranker -> Grounded LLM with inline [doc_id] citations.',
      choices: [
        { comp: 'pgvector over Pinecone', reason: 'Unified ACID transactions with user RBAC tables, zero extra vendor infra, fast HNSW up to ~5-10M vectors.' },
        { comp: 'Hybrid + Reranker', reason: 'Dense vectors miss exact policy/circular codes; BM25 catches keywords and Cross-Encoder boosts top-5 precision.' },
        { comp: 'FastAPI over Express', reason: 'Native Python ecosystem for PyMuPDF, embeddings, rerankers, and RAGAS evaluation.' }
      ],
      crossQuestions: [
        'Why did you choose pgvector instead of Qdrant or Milvus? At what scale would you migrate?',
        'How do you prove your RAG system is not hallucinating? (Explain RAGAS Faithfulness).',
        'If a policy circular is updated today, how do you prevent stale chunks from appearing?'
      ],
      honestyNote: 'Be transparent in interviews: state exact corpus size, measured p95 latency, and clearly distinguish implemented features from planned scale optimizations (e.g., sharding).'
    },
    {
      id: 'p2',
      title: 'Project 2: Agentic AI Banking Assistant',
      stack: 'LangGraph · MCP Server · FastAPI · PostgreSQL Checkpointer · Guardrails · Audit Logs',
      architecture: 'User -> Guardrail -> LangGraph Supervisor -> PostgreSQL State Checkpointer -> Conditional Risk Router -> HITL Interrupt (for sensitive txns) -> MCP Banking Tool Server.',
      choices: [
        { comp: 'LangGraph over CrewAI/AutoGen', reason: 'Explicit state schema, deterministic conditional edges, built-in persistence and HITL interrupt() for financial safety.' },
        { comp: 'MCP Server', reason: 'Decouples banking APIs from agent prompts; enforces Pydantic schemas and RBAC at the tool boundary.' }
      ],
      crossQuestions: [
        'Scenario: User asks to check loan status AND transfer ₹2,00,000. How does your graph handle both safely?',
        'Scenario: Fraud alert triggers while the agent is mid-conversation. How do you inject/handle it?',
        'What happens if the Core Banking API times out after debiting but before returning 200 OK? (Idempotency keys!)'
      ],
      honestyNote: 'Clearly state if Core Banking APIs are mocked/sandboxed in your demo, while explaining the exact production idempotency and OAuth2/mTLS integration.'
    },
    {
      id: 'p3',
      title: 'Project 3: Multilingual Voice AI Assistant',
      stack: 'WebSockets · Silero VAD · Whisper STT · Streaming LLM · Streaming TTS · Hindi/English',
      architecture: 'Mic -> WebSocket -> Silero VAD -> Whisper STT -> RAG/Agent -> Sentence-Boundary Chunker -> Streaming TTS -> Client Audio Buffer (with Barge-in cancellation).',
      choices: [
        { comp: 'Sentence Chunker', reason: 'Waiting for full LLM output adds 2-3s dead air; streaming clause-by-clause cuts perceived latency below 800ms.' },
        { comp: 'Silero VAD + Async Cancel', reason: 'Enables natural barge-in so users can interrupt long banking explanations.' }
      ],
      crossQuestions: [
        'Trace the exact millisecond latency budget from user stopping speech to first bot audio.',
        'How do you handle Hinglish ("Mera account balance check karo") in STT and TTS?',
        'What happens if background noise triggers false barge-in?'
      ],
      honestyNote: 'Quote only actual latency numbers you measured on your M-series Mac or cloud instance; label WebRTC/telephony SIP trunking as planned if using browser WebSockets.'
    }
  ],

  systemDesigns: [
    {
      id: 'sd1',
      title: 'Design an Enterprise Banking RAG System',
      reqs: '100k+ policy PDFs, 5,000 DAU, p95 < 2s, strict department RBAC, zero data leakage, full citation audit.',
      arch: 'Ingestion Pipeline (Kafka -> OCR/Layout Worker -> Chunk/Embed -> pgvector/Qdrant + OpenSearch) + Query Pipeline (FastAPI -> Redis Cache -> Pre-filtered Hybrid Search -> Reranker -> LLM Gateway).',
      schema: 'documents(id, title, dept, effective_date, status) | chunks(id, doc_id, content, embedding vector(1024), metadata jsonb) | audit_logs(req_id, user_id, chunk_ids, latency_ms).',
      tradeoffs: 'Pre-filtering RBAC before HNSW can hurt recall if filter is too selective -> mitigate with partitioned indexes per department.'
    },
    {
      id: 'sd2',
      title: 'Design a Real-Time Banking Fraud Detection System',
      reqs: '2,000+ TPS, <50ms p99 scoring, 99.9% uptime, explainable reason codes, handle 1:1000 imbalance.',
      arch: 'Core Banking -> Kafka -> PySpark Structured Streaming (Velocity Windows) -> Redis Online Store -> FastAPI/Triton XGBoost Scorer -> Decision Engine -> Alert Kafka Topic.',
      schema: 'Redis Hash: `acct:{id}:5m_cnt`, `acct:{id}:1h_amt` | Postgres/ClickHouse: `fraud_predictions(txn_id, score, shap_top3, action, ts)`.',
      tradeoffs: 'Deep learning vs XGBoost: XGBoost wins on tabular latency (<2ms) and TreeSHAP explainability; fallback to deterministic rules if ML service degrades.'
    },
    {
      id: 'sd3',
      title: 'Design a Banking AI Chatbot (Agentic + HITL)',
      reqs: 'Conversational account/loan queries, safe actions, OTP/manager approval, immutable audit trail.',
      arch: 'Next.js -> API Gateway -> FastAPI + LangGraph (Postgres Checkpointer) -> Guardrails (Presidio PII + Injection) -> MCP Banking Tools -> Core Banking.',
      schema: 'checkpoints(thread_id, checkpoint_id, state_jsonb) | tool_audit(id, user_id, tool, params_redacted, status, idempotency_key).',
      tradeoffs: 'Stateless REST vs Stateful Graph: Checkpointing adds ~10ms DB write per step but is non-negotiable for HITL and crash recovery.'
    },
    {
      id: 'sd4',
      title: 'Design a Real-Time Multilingual Voice AI Platform',
      reqs: 'Hindi + English, <800ms voice-to-voice latency, barge-in, 1,000 concurrent calls.',
      arch: 'Telephony/Browser (WebRTC/WS) -> Media Server (LiveKit/Pipecat) -> VAD -> Streaming STT -> LLM Gateway -> Streaming TTS.',
      schema: 'call_sessions(id, lang, start_ts, end_ts, avg_ttft_ms) | redacted_transcripts(session_id, role, text, ts).',
      tradeoffs: 'WebSockets (simpler, TCP head-of-line blocking) vs WebRTC (UDP, better on 3G/4G mobile networks).'
    },
    {
      id: 'sd5',
      title: 'Design an LLM Provider Gateway (Multi-Model)',
      reqs: 'Unified API for OpenAI/Gemini/vLLM, tenant rate limits, semantic cache, fallback, cost tracking.',
      arch: 'Client Services -> FastAPI Gateway -> Redis (Token Bucket + Vector Cache) -> Circuit Breaker Router -> Providers + Async Kafka Usage Logger.',
      schema: 'tenants(id, rpm_limit, tpm_limit, monthly_budget) | usage_events(req_id, tenant_id, model, in_tok, out_tok, cost_usd, latency_ms).',
      tradeoffs: 'Semantic caching cuts cost 25-40% on FAQs but must be bypassed for personalized/account-specific prompts.'
    },
    {
      id: 'sd6',
      title: 'Design an AI Document Intelligence Platform (KYC/Loans)',
      reqs: 'Process Aadhaar, PAN, salary slips, bank statements; extract structured JSON with confidence scores.',
      arch: 'Upload (S3) -> Kafka -> OCR/VLM Worker (GPU) -> Pydantic Schema Extractor -> Confidence Router (<0.85 -> Human Review UI) -> Core Lending.',
      schema: 'doc_jobs(id, s3_uri, doc_type, status) | extracted_fields(job_id, field, value_encrypted, confidence, verified_by).',
      tradeoffs: 'Traditional OCR + Regex (cheap, brittle on layouts) vs Multimodal VLM (robust on messy scans, higher cost/latency).'
    },
    {
      id: 'sd7',
      title: 'Design a Multi-Agent Enterprise Assistant',
      reqs: 'HR, IT, and Finance sub-agents collaborating under RBAC with loop prevention.',
      arch: 'Supervisor Agent (LangGraph) -> Sub-agents (HR RAG, IT Ticket MCP, Finance SQL) -> Shared Scoped State -> Max-Step & Loop Detector.',
      schema: 'agent_runs(run_id, user_role, steps_count, tokens_used, status).',
      tradeoffs: 'Single agent with 20 tools (prompt bloat, tool confusion) vs Supervisor + 3 focused sub-agents (cleaner prompts, extra hop latency).'
    },
    {
      id: 'sd8',
      title: 'Design a Scalable Model Inference Service',
      reqs: 'Serve 70B LLM + Embeddings + XGBoost with autoscaling, canary rollouts, and GPU efficiency.',
      arch: 'Ingress -> K8s Service -> vLLM Pods (PagedAttention + Continuous Batching) + Triton (XGBoost/Reranker) -> Prometheus GPU/Queue HPA.',
      schema: 'model_registry(name, version, stage[shadow/canary/prod], metrics_jsonb).',
      tradeoffs: 'Autoscale on GPU Utilization (lags) vs Request Queue Depth / KV Cache Usage (reactive and prevents OOM).'
    }
  ],

  interviewBank: [
    {
      id: 'q1',
      track: 'Common',
      level: 'Level 1-4 (RAG)',
      question: 'You have 8+ years of backend experience. Imagine we are building a banking policy RAG assistant for SBI/NeGD. Why would naive "chunk -> embed -> top-3 cosine similarity -> LLM" fail in production, and how would you architect it properly?',
      hintHinglish: 'Socho: (1) Tables aur scanned PDFs kaise tootenge? (2) Agar user exact circular number ya "IFSC" pooche toh cosine similarity fail kyu hoti hai? (3) Outdated circulars aur RBAC permissions kaise handle karoge?',
      idealAnswer: 'Naive RAG fails in enterprise banking for four reasons: (1) Fixed-size chunking breaks tables and multi-column circulars, losing context. (2) Pure dense cosine similarity struggles with exact banking codes, IFSCs, or circular IDs, so we need Hybrid Search (BM25 + Dense) fused via RRF. (3) Passing unranked top-k chunks causes the "lost in the middle" issue—we add a Cross-Encoder reranker for top-5 precision. (4) Without pre-filtered RBAC metadata and effective-date filters, unauthorized or outdated policies leak into answers. Finally, we enforce inline citations and monitor Faithfulness with RAGAS.',
      followUp: 'Great. Now go one level deeper: how does HNSW indexing in pgvector actually work under the hood, and what happens to recall when you add a strict `WHERE department = "TREASURY"` filter?'
    },
    {
      id: 'q2',
      track: 'SBI',
      level: 'Level 5 (AI Quality & Governance)',
      question: 'In SBI, a lending/credit GenAI assistant must never hallucinate interest rates or eligibility rules, and must be auditable. How do you design the Quality Engineering and Governance layer?',
      hintHinglish: 'Evaluation (RAGAS), Guardrails (input/output validation), Deterministic tool calls for live rates, aur Audit Logs (kis chunk se answer bana) ke baare mein socho.',
      idealAnswer: 'First, I separate static policy text (via RAG) from dynamic numerical rules like live interest rates—which must come from deterministic APIs/tools, never LLM memory. Second, I implement input/output guardrails to redact PII and block prompt injections. Third, I run automated CI/CD evaluation gates using RAGAS (Faithfulness > 0.9, Context Precision) on a golden banking dataset before any prompt or model change ships. Finally, every response logs the prompt version, model ID, retrieved chunk IDs, and confidence score to an immutable audit store.',
      followUp: 'What if the LLM refuses to answer 30% of valid queries because your faithfulness threshold is too strict? How do you tune that trade-off?'
    },
    {
      id: 'q3',
      track: 'UCO',
      level: 'Level 3-4 (Fraud & Streaming)',
      question: 'For UCO Bank, we want to score UPI transactions for fraud in real time using Kafka and Python. How do you handle the 1:1000 class imbalance, prevent data leakage, and ensure <50ms latency?',
      hintHinglish: 'Time-based split (future leakage rokne ke liye), PR-AUC metric (accuracy nahi!), XGBoost scale_pos_weight, aur PySpark -> Redis online feature store.',
      idealAnswer: 'First, I use a strict time-based train/validation/test split so future transaction patterns never leak into training. Because of the 1:1000 imbalance, I optimize for PR-AUC and Recall at a fixed False Positive Rate using XGBoost with `scale_pos_weight` rather than accuracy. For <50ms latency, Kafka streams events to PySpark Structured Streaming, which updates 5-minute and 1-hour velocity features in Redis. The FastAPI/Triton scoring service fetches those Redis features and runs XGBoost inference in under 15ms total, logging SHAP values and PSI drift.',
      followUp: 'How do you handle delayed labels—when a fraudulent transaction is only reported as a chargeback 21 days later?'
    },
    {
      id: 'q4',
      track: 'NeGD',
      level: 'Level 3-4 (Full Stack AI & LangGraph)',
      question: 'In a Next.js + FastAPI citizen portal, how do you stream both LLM text tokens AND LangGraph tool-execution status (e.g., "Checking Aadhaar status...", "Waiting for approval") to the UI cleanly?',
      hintHinglish: 'SSE (Server-Sent Events) mein structured JSON events bhejte hain: `{type: "status", ...}` aur `{type: "token", ...}`—LangGraph `astream_events` use karke.',
      idealAnswer: 'I use FastAPI `StreamingResponse` with Server-Sent Events (SSE) backed by LangGraph’s `astream_events(version="v2")`. Instead of streaming raw text, I emit typed JSON SSE frames—such as `{"type": "node_status", "node": "verify_kyc"}` when a graph node starts, `{"type": "token", "delta": "..."}` for LLM chunks, and `{"type": "hitl_required", "thread_id": "..."}` when an interrupt pauses for user confirmation. On the Next.js frontend, a TypeScript stream parser updates the progress indicator and token buffer in real time.',
      followUp: 'If the user refreshes the browser tab mid-stream or during a Human-in-the-Loop pause, how does your architecture resume seamlessly?'
    }
  ]
};

