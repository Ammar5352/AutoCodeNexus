import subprocess
import os
import json
from .models import State
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain_huggingface.embeddings import HuggingFaceEmbeddings
from langchain_groq import ChatGroq
from langchain_community.vectorstores import FAISS
from dotenv import load_dotenv

load_dotenv()

embeddings = HuggingFaceEmbeddings(model="sentence-transformers/all-MiniLM-L6-v2")
llm = ChatGroq(model="openai/gpt-oss-120b",api_key=os.getenv('GROQ_API_KEY'))
async def ClonerAgent(state:State):
    git_url = state.get('repo_link')
    base_dir = 'repos'
    os.makedirs(base_dir,exist_ok=True)
    repo_name = git_url.rstrip('/').split('/')[-1].replace('git','')
    repo_path = os.path.join(base_dir,repo_name)

    if os.path.exists(repo_path):
        return{
            'status':'already_exists',
            'repo_path':repo_path
        }
    result = subprocess.run(
        ["git","clone",git_url,repo_path],
        capture_output=True,
        text=True
    )
    if result.returncode != 0:
        return {
            "status": "error",
            "error": result.stderr
        }

    return {
        "status": "success",
        "repo_path": repo_path
    }
   
async def FileScannerAgent(state:State):
    repo_path = state.get('repo_path')
    code_files=[]
    ignore_dirs = {".git", "venv", "node_modules", "__pycache__"}
    for root, dirs, files in os.walk(repo_path):
        dirs[:] =[d for d in dirs if d not in ignore_dirs]

        for file in files:
            if file.endswith(('.py','.js','.ts')):
                full_path = os.path.join(root,file)

                try:
                    with open(full_path,'r',encoding="utf-8") as f:
                        content = f.read()

                    code_files.append({
                        'file':file,
                        'path':full_path,
                        'content':content
                    })
                except Exception as e:
                    continue
    return {
        'code_files':code_files
        }

async def IndexingAgent(state:State):
    code_files = state.get("code_files",[])
    docs=[]
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=100,
        separators=[
            "\n\n",   
            "\n",    
            " ",      
            ""
        ]
    )
    for file in code_files:
        chunks = splitter.split_text(file['content'])
        for chunk in chunks:
            docs.append(
                Document(
                    page_content =chunk,
                    metadata={'file':file['file'],'path':file['path']}
                )
            )

    vector_store = FAISS.from_documents(docs, embeddings)
    return {
        'vector_store':vector_store
    }

async def RetrievalAgent(state:State):
    user_question = state.get('user_question','')
    vector_store = state.get('vector_store')
    retriever = vector_store.as_retriever(search_kwargs = {'k':5})

    relevant_docs = await retriever.ainvoke(user_question)
    print(relevant_docs[:100])
    return {
        'relevant_docs':relevant_docs
    }


async def AnalyzerAgent(state:State):

    user_question = state.get('user_question','')
    docs = state.get('relevant_docs',[])
    context = '\n\n'.join([
        f"File :{doc.metadata['file']}\n{doc.page_content}"
        for doc in docs
    ])

    prompt = f"""
    You are a senior software engineer and code reviewer.

    Your task is to analyze the given code context and answer the user's question by identifying bugs and suggesting fixes.

    ## User Question:
    {user_question}

    ## Code Context:
    {context}

    ## Instructions:
    - Carefully analyze the code and identify the root cause of the issue.
    - The issue may involve one or multiple files.
    - Only include files that are relevant to the problem.
    - Do NOT make assumptions outside the given context.
    - Provide clear and correct fixes.

    ## Output Format (STRICT JSON ONLY):
    Return ONLY valid JSON. No explanation, no extra text.

    {{
    "issues": [
        {{
        "file": "file_name.py",
        "issue": "Clear description of the problem",
        "fix": "What needs to be changed and why",
        "updated_code": "Full corrected code for that file"
        }},
        {{
        "file": "file_name.py",
        "issue": "Clear description of the problem",
        "fix": "What needs to be changed and why",
        "updated_code": "Full corrected code for that file"
        }},{{
        "file": "file_name.py",
        "issue": "Clear description of the problem",
        "fix": "What needs to be changed and why",
        "updated_code": "Full corrected code for that file"
        }}
    ]
    }}

    ## Rules:
    - Always return a list inside "issues"
    - If multiple files are affected, include all of them
    - If no issue is found, return: {{"issues": []}}
    - Do NOT return anything outside JSON
    """
    response = await llm.ainvoke(prompt)

    response_content = json.loads(response.content)
    return {
        'issues':response_content.get("issues", [])
    }

