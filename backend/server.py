from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from auth import router as auth_router  # noqa: E402
from chat import router as chat_router  # noqa: E402
from data_routes import router as data_router  # noqa: E402
from challenges import router as challenges_router  # noqa: E402
from seed import seed_database  # noqa: E402

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="TripTips API")

api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "TripTips API 🌴"}


api_router.include_router(auth_router)
api_router.include_router(chat_router)
api_router.include_router(data_router)
api_router.include_router(challenges_router)

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def startup_seed():
    await seed_database(db)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
