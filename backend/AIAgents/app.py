from fastapi import APIRouter
from .models import APIResponse, AutoCodeNexus
from .graph import graph
app = APIRouter()


@app.post('/autocodenexus')
async def autocodenexus_agent(request:AutoCodeNexus)->APIResponse:
    repo_link = request.repo_link
    user_question = request.user_question
    use_existing = request.use_existing
    
    state={
        'repo_link':repo_link,
        'user_question':user_question,
        'use_existing': use_existing
    }
    
    result = await graph.ainvoke(state)

    return APIResponse(
        status=result.get('status'),
        issues = result.get('issues')
    )