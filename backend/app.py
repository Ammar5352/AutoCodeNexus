from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .AIAgents.app import app as autocodenexus_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/serverhealth')
async def serverhealth_check():
    return "PONG"

app.include_router(autocodenexus_router, prefix='/autocodeai')