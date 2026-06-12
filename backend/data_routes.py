import os
import logging
from typing import Optional

from fastapi import APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

logger = logging.getLogger(__name__)

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

router = APIRouter(tags=["data"])


@router.get("/countries")
async def list_countries():
    countries = await db.countries.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return countries


@router.get("/countries/{slug}")
async def get_country(slug: str):
    country = await db.countries.find_one({"slug": slug}, {"_id": 0})
    if not country:
        raise HTTPException(status_code=404, detail="Pays introuvable")
    cities = await db.cities.find({"country_slug": slug}, {"_id": 0}).to_list(50)
    country["cities"] = cities
    return country


@router.get("/countries/{slug}/phrases")
async def get_phrases(slug: str):
    phrases = await db.phrases.find({"country_slug": slug}, {"_id": 0}).to_list(100)
    return phrases


@router.get("/countries/{slug}/tips")
async def get_tips(slug: str, city: Optional[str] = None, profile: Optional[str] = None, type: Optional[str] = None):
    query = {"country_slug": slug}
    if type:
        query["type"] = type
    tips = await db.tips.find(query, {"_id": 0}).to_list(200)
    # Soft filtering: city/profile-specific tips first, generic tips kept
    if city:
        tips = [t for t in tips if not t.get("city") or t["city"] == city]
    if profile:
        tips = [t for t in tips if not t.get("profiles") or profile in t["profiles"]]
    return tips


@router.get("/cities")
async def list_all_cities():
    """All cities with coordinates, for the interactive map."""
    cities = await db.cities.find({}, {"_id": 0}).to_list(200)
    return cities


@router.get("/cities/top")
async def top_world_cities():
    """The biggest cities in the world, across all countries."""
    cities = await db.cities.find({"world_top": True}, {"_id": 0}).sort("population_m", -1).to_list(50)
    return cities
