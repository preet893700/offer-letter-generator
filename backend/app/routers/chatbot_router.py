from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from app.utils.content_loader import load_json

router = APIRouter(tags=["Chatbot"])

# ===================== MODELS =====================

class ChatMessage(BaseModel):
    id: str
    content: str
    sender: str
    timestamp: str


class MessageRequest(BaseModel):
    conversation_id: Optional[str] = None
    message: str


class MessageResponse(BaseModel):
    conversation_id: str
    bot_response: ChatMessage


# ===================== STORAGE =====================

conversations_db = {}


# ===================== ROUTES =====================

@router.get("/conversations")
async def get_conversations():
    return {
        "conversations": [
            {
                "id": cid,
                "title": c["title"],
                "last_message": c["last_message"],
                "timestamp": c["timestamp"],
            }
            for cid, c in conversations_db.items()
        ]
    }


@router.get("/conversations/{conversation_id}")
async def get_conversation(conversation_id: str):
    if conversation_id not in conversations_db:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return conversations_db[conversation_id]


@router.post("/message", response_model=MessageResponse)
async def send_message(request: MessageRequest):
    conv_id = request.conversation_id or f"conv_{len(conversations_db) + 1}"

    user_msg = ChatMessage(
        id=f"msg_{datetime.now().timestamp()}",
        content=request.message,
        sender="user",
        timestamp=datetime.now().isoformat(),
    )

    bot_text = get_bot_response(request.message)

    bot_msg = ChatMessage(
        id=f"msg_{datetime.now().timestamp() + 0.001}",
        content=bot_text,
        sender="bot",
        timestamp=datetime.now().isoformat(),
    )

    if conv_id not in conversations_db:
        conversations_db[conv_id] = {
            "id": conv_id,
            "title": request.message[:50],
            "last_message": bot_text,
            "timestamp": datetime.now().isoformat(),
            "messages": [user_msg.dict(), bot_msg.dict()],
        }
    else:
        conversations_db[conv_id]["messages"].extend(
            [user_msg.dict(), bot_msg.dict()]
        )
        conversations_db[conv_id]["last_message"] = bot_text
        conversations_db[conv_id]["timestamp"] = datetime.now().isoformat()

    return MessageResponse(conversation_id=conv_id, bot_response=bot_msg)


@router.get("/faqs")
async def get_faqs():
    return {"faqs": load_json("faqs.json")}


@router.get("/articles")
async def get_articles():
    return {"articles": load_json("articles.json")}


# ===================== BOT LOGIC =====================

def get_bot_response(message: str) -> str:
    msg = message.lower()

    if "generate" in msg and "offer" in msg:
        return "Click 'Generate Offer Letter' on the home page to start."

    if "template" in msg:
        return "We provide 6 professional offer letter templates."

    if "design" in msg:
        return "Choose from 6 design styles like Professional Blue and Minimalist Gold."

    if "pdf" in msg:
        return "Click 'Download PDF' after previewing your letter."

    if "hello" in msg or "hi" in msg:
        return "Hello! How can I help you today?"

    return (
        "I can help with:\n"
        "• Generating offer letters\n"
        "• Templates & design styles\n"
        "• PDFs & downloads\n"
        "• FAQs & help articles"
    )
