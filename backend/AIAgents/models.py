from ast import Dict
from typing import TypedDict,Optional,List
from langchain_community.vectorstores.faiss import FAISS
from langchain_core.documents import Document
from pydantic import BaseModel

class Issue(TypedDict):
    file: str
    issue: str
    fix: str
    updated_code: str
class State(TypedDict):
    user_question: Optional[str]
    repo_link: Optional[str]
    repo_path: Optional[str]
    code_files: Optional[list]
    vector_store: Optional[FAISS]
    relevant_docs: Optional[List[Document]]  
    issues:Optional[List[Issue]]
    status: Optional[str]
    use_existing: Optional[bool]

class AutoCodeNexus(BaseModel):
    user_question:str
    repo_link:str
    use_existing: Optional[bool] = False

class APIResponse(BaseModel):
    status:Optional[str]
    issues:Optional[List[Issue]]