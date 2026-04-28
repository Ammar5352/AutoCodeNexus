# 🚀 AutoCode Nexus: Agentic Code Analysis 

AutoCode Nexus is a sophisticated AI-driven platform designed to automate code reviews, bug detection, and fix suggestions using a multi-agent orchestration system. By leveraging **LangGraph**, it coordinates specialized agents to clone, scan, index, and analyze repositories with precision.

---

## 🛠️ Tech Stack

- **Backend:** FastAPI, LangChain, LangGraph
- **Frontend:** React, Vite, TailwindCSS (Modern & Premium UI)
- **AI/ML:** 
  - **LLM:** ChatGroq (GPT-OSS-120B)
  - **Embeddings:** HuggingFace (`all-MiniLM-L6-v2`)
  - **Vector Store:** FAISS
- **Orchestration:** LangGraph (Stateful Multi-Agent Workflows)

---

## 🤖 Agentic Workflow & Architecture

The core of AutoCode Nexus is its agentic graph, which ensures a structured and reliable flow from repository ingestion to final logic analysis.

### 🔄 The Execution Flow

```mermaid
graph TD
    START((Start)) --> Cloner[Cloner Agent]
    Cloner --> Scanner[File Scanner Agent]
    Scanner --> Indexer[Indexing Agent]
    Indexer --> Retriever[Retrieval Agent]
    Retriever --> Analyzer[Analyzer Agent]
    Analyzer --> END((End))

    subgraph "Data Processing Layer"
    Cloner
    Scanner
    Indexer
    end

    subgraph "Intelligence Layer"
    Retriever
    Analyzer
    end
```

---

## 👥 The Agents

Each agent in the pipeline has a specific, isolated responsibility, contributing to the overall state of the analysis.

### 1. 📥 Cloner Agent
- **Responsibility:** Repository Ingestion.
- **Workflow:** Receives a Git URL and clones the repository into a local `repos/` directory. If the repository already exists, it skips cloning to save time.
- **Output:** Local path to the cloned repository.

### 2. 🔍 File Scanner Agent
- **Responsibility:** Source Code Extraction.
- **Workflow:** Deep-walks through the repository structure. It intelligently ignores noise (like `.git`, `node_modules`, `__pycache__`) and extracts content from relevant source files (`.py`, `.js`, `.ts`).
- **Output:** A collection of raw file contents and metadata.

### 3. 📑 Indexing Agent
- **Responsibility:** Knowledge Base Creation.
- **Workflow:** 
  - Uses `RecursiveCharacterTextSplitter` to break down large files into manageable chunks (800 chars).
  - Converts chunks into vector embeddings using HuggingFace models.
  - Stores these embeddings in a FAISS vector database for semantic search.
- **Output:** A searchable vector store.

### 4. 🎯 Retrieval Agent
- **Responsibility:** Contextual Pinpointing.
- **Workflow:** Analyzes the user's question or query. It performs a semantic search against the FAISS index to find the Top-5 most relevant code snippets.
- **Output:** Context-rich documents related to the specific query.

### 5. 🧠 Analyzer Agent (The Brain)
- **Responsibility:** Logic Analysis & Fix Generation.
- **Workflow:** 
  - Acts as a **Senior Software Engineer**.
  - Review the retrieved code context alongside the user's question.
  - Identifies bugs, logical errors, or architectural improvements.
  - Generates a structured JSON response containing the issue description, fix rationale, and the updated code.
- **Output:** Structured list of actionable issues and fixes.

---

## 🚀 Key Features

- **Semantic Understanding:** Doesn't just search for keywords; understands the intent of your question.
- **Automated Fixes:** Provides production-ready code snippets to resolve identified issues.
- **Stateful Processing:** Uses LangGraph to maintain a consistent state across the entire analysis pipeline.
- **Blazing Fast:** Powered by Groq for near-instant LLM responses.

---

## 📝 Usage

1. **Submit Repository:** Provide the GitHub/GitLab link.
2. **Ask a Question:** Ask about a specific bug, a performance bottleneck, or request a general code review.
3. **Review Results:** The platform displays a beautiful breakdown of identified issues and their corresponding fixes.

---

