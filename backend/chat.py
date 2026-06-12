import os
import logging
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from motor.motor_asyncio import AsyncIOMotorClient
from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

from auth import get_current_user, User

logger = logging.getLogger(__name__)

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

router = APIRouter(prefix="/chat", tags=["chat"])

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY")


class ChatRequest(BaseModel):
    session_id: str
    message: str
    country: str = ""
    city: str = ""
    profile: str = ""
    language: str = "fr"


def build_system_message(country: str, city: str, profile: str, language: str = "fr") -> str:
    context = ""
    if country:
        context += f"\nLe voyageur s'intéresse actuellement à ce pays : {country}."
    if city:
        context += f" Ville sélectionnée : {city}."
    if profile:
        context += f" Style de voyage : {profile}."
    lang_rule = (
        "Tu réponds TOUJOURS en anglais (the user switched the app to English)."
        if language == "en"
        else "Tu parles français de manière amicale et tutoies l'utilisateur."
    )
    return (
        "Tu es TripAI 🌴, l'assistant voyage expert et fun de l'application TripTips. "
        + lang_rule + " "
        "Tu donnes des bons plans concrets, des conseils anti-arnaques, des prix réels locaux, "
        "des phrases utiles dans la langue locale, et des conseils culturels. "
        "Tu es direct, pratique et concis (réponses courtes, listes à puces quand utile, quelques emojis). "
        "Si on te pose une question hors voyage, ramène gentiment la conversation au voyage."
        + context
    )


@router.post("")
async def chat_stream(body: ChatRequest, user: User = Depends(get_current_user)):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="Clé LLM non configurée")

    # Rebuild conversation history from DB
    history_docs = await db.chat_messages.find(
        {"session_id": body.session_id, "user_id": user.user_id}, {"_id": 0}
    ).sort("created_at", 1).to_list(50)

    system_message = build_system_message(body.country, body.city, body.profile, body.language)
    initial_messages = [{"role": "system", "content": system_message}]
    for doc in history_docs:
        initial_messages.append({"role": doc["role"], "content": doc["content"]})

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=body.session_id,
        system_message=system_message,
        initial_messages=initial_messages,
    ).with_model("openai", "gpt-5.5")

    now = datetime.now(timezone.utc).isoformat()
    await db.chat_messages.insert_one({
        "session_id": body.session_id,
        "user_id": user.user_id,
        "role": "user",
        "content": body.message,
        "created_at": now,
    })

    async def event_generator():
        full_response = ""
        try:
            async for event in chat.stream_message(UserMessage(text=body.message)):
                if isinstance(event, TextDelta):
                    full_response += event.content
                    yield f"data: {event.content.replace(chr(10), '<|nl|>')}\n\n"
                elif isinstance(event, StreamDone):
                    break
        except Exception as e:
            logger.error(f"Chat stream error: {e}")
            yield "data: [ERROR]\n\n"
        finally:
            if full_response:
                await db.chat_messages.insert_one({
                    "session_id": body.session_id,
                    "user_id": user.user_id,
                    "role": "assistant",
                    "content": full_response,
                    "created_at": datetime.now(timezone.utc).isoformat(),
                })
            yield "data: [DONE]\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@router.get("/history/{session_id}")
async def chat_history(session_id: str, user: User = Depends(get_current_user)):
    docs = await db.chat_messages.find(
        {"session_id": session_id, "user_id": user.user_id}, {"_id": 0}
    ).sort("created_at", 1).to_list(100)
    return docs


@router.delete("/history/{session_id}")
async def clear_chat(session_id: str, user: User = Depends(get_current_user)):
    await db.chat_messages.delete_many({"session_id": session_id, "user_id": user.user_id})
    return {"ok": True}
