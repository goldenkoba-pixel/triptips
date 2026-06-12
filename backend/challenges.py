import os
import logging
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from motor.motor_asyncio import AsyncIOMotorClient

from auth import get_current_user, User

logger = logging.getLogger(__name__)

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

router = APIRouter(prefix="/challenges", tags=["challenges"])

CHALLENGES = [
    {"id": "first_country", "emoji": "🌍", "name": "Premier décollage", "name_en": "First takeoff",
     "desc": "Sélectionne ton premier pays", "desc_en": "Select your first country",
     "event": "country_selected", "target": 1, "distinct": False},
    {"id": "explorer_3", "emoji": "🧭", "name": "Explorateur", "name_en": "Explorer",
     "desc": "Explore 3 pays différents", "desc_en": "Explore 3 different countries",
     "event": "country_selected", "target": 3, "distinct": True},
    {"id": "globetrotter_10", "emoji": "✈️", "name": "Globe-trotteur", "name_en": "Globetrotter",
     "desc": "Explore 10 pays différents", "desc_en": "Explore 10 different countries",
     "event": "country_selected", "target": 10, "distinct": True},
    {"id": "citadin_5", "emoji": "🏙️", "name": "Citadin", "name_en": "City lover",
     "desc": "Sélectionne 5 villes différentes", "desc_en": "Select 5 different cities",
     "event": "city_selected", "target": 5, "distinct": True},
    {"id": "first_phrase", "emoji": "💬", "name": "Premier mot", "name_en": "First word",
     "desc": "Copie ta première phrase locale", "desc_en": "Copy your first local phrase",
     "event": "phrase_copied", "target": 1, "distinct": False},
    {"id": "polyglotte_10", "emoji": "🗣️", "name": "Polyglotte", "name_en": "Polyglot",
     "desc": "Copie 10 phrases locales", "desc_en": "Copy 10 local phrases",
     "event": "phrase_copied", "target": 10, "distinct": False},
    {"id": "first_chat", "emoji": "🤖", "name": "Ami de TripAI", "name_en": "TripAI's friend",
     "desc": "Pose ta première question à TripAI", "desc_en": "Ask TripAI your first question",
     "event": "chat_message_sent", "target": 1, "distinct": False},
    {"id": "strategist_10", "emoji": "🧠", "name": "Stratège", "name_en": "Strategist",
     "desc": "Envoie 10 messages à TripAI", "desc_en": "Send 10 messages to TripAI",
     "event": "chat_message_sent", "target": 10, "distinct": False},
    {"id": "deal_hunter", "emoji": "💎", "name": "Chasseur de plans", "name_en": "Deal hunter",
     "desc": "Consulte les bons plans 5 fois", "desc_en": "Browse the deals 5 times",
     "event": "tips_viewed", "target": 5, "distinct": False},
    {"id": "anti_scam", "emoji": "🛡️", "name": "Anti-arnaque", "name_en": "Scam buster",
     "desc": "Consulte les arnaques de 3 pays", "desc_en": "Check scams in 3 countries",
     "event": "scam_tab_viewed", "target": 3, "distinct": True},
    {"id": "cartographer", "emoji": "🗺️", "name": "Cartographe", "name_en": "Cartographer",
     "desc": "Ouvre la carte interactive", "desc_en": "Open the interactive map",
     "event": "map_viewed", "target": 1, "distinct": False},
]


class TrackRequest(BaseModel):
    event: str
    value: Optional[str] = None


async def get_progress(user_id: str):
    events = await db.user_events.find({"user_id": user_id}, {"_id": 0}).to_list(50)
    by_event = {e["event"]: e for e in events}
    badges = await db.user_badges.find({"user_id": user_id}, {"_id": 0}).to_list(50)
    unlocked_ids = {b["challenge_id"] for b in badges}
    result = []
    for ch in CHALLENGES:
        ev = by_event.get(ch["event"], {})
        progress = len(ev.get("values", [])) if ch["distinct"] else ev.get("count", 0)
        result.append({**ch, "progress": min(progress, ch["target"]), "unlocked": ch["id"] in unlocked_ids})
    return result


@router.get("")
async def list_challenges(user: User = Depends(get_current_user)):
    return await get_progress(user.user_id)


@router.post("/track")
async def track_event(body: TrackRequest, user: User = Depends(get_current_user)):
    update = {"$inc": {"count": 1}}
    if body.value:
        update["$addToSet"] = {"values": body.value}
    await db.user_events.update_one(
        {"user_id": user.user_id, "event": body.event}, update, upsert=True
    )

    # Detect newly unlocked badges
    progress_list = await get_progress(user.user_id)
    newly_unlocked = []
    for ch in progress_list:
        if not ch["unlocked"] and ch["progress"] >= ch["target"]:
            await db.user_badges.insert_one({
                "user_id": user.user_id,
                "challenge_id": ch["id"],
                "awarded_at": datetime.now(timezone.utc).isoformat(),
            })
            newly_unlocked.append({"id": ch["id"], "emoji": ch["emoji"], "name": ch["name"], "name_en": ch["name_en"]})
    return {"unlocked": newly_unlocked}
