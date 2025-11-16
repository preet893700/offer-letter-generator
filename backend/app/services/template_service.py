from bson import ObjectId
from app.db.mongodb import get_database
from app.models.template_model import TemplateCreate, TemplateUpdate
from typing import List, Optional
from datetime import datetime

class TemplateService:
    @staticmethod
    async def get_all_templates() -> List[dict]:
        """Get all templates"""
        db = get_database()
        templates = []
        cursor = db["templates"].find()
        async for doc in cursor:
            doc["_id"] = str(doc["_id"])
            templates.append(doc)
        return templates
    
    @staticmethod
    async def get_template_by_id(template_id: str) -> Optional[dict]:
        """Get a specific template by ID"""
        db = get_database()
        template = await db["templates"].find_one({"_id": ObjectId(template_id)})
        if template:
            template["_id"] = str(template["_id"])
        return template
    
    @staticmethod
    async def create_template(template: TemplateCreate) -> dict:
        """Create a new template"""
        db = get_database()
        template_dict = template.dict()
        template_dict["created_at"] = datetime.utcnow()
        
        result = await db["templates"].insert_one(template_dict)
        template_dict["_id"] = str(result.inserted_id)
        return template_dict
    
    @staticmethod
    async def update_template(template_id: str, template: TemplateUpdate) -> Optional[dict]:
        """Update an existing template"""
        db = get_database()
        update_data = {k: v for k, v in template.dict().items() if v is not None}
        
        if update_data:
            await db["templates"].update_one(
                {"_id": ObjectId(template_id)},
                {"$set": update_data}
            )
        
        return await TemplateService.get_template_by_id(template_id)
    
    @staticmethod
    async def delete_template(template_id: str) -> bool:
        """Delete a template"""
        db = get_database()
        result = await db["templates"].delete_one({"_id": ObjectId(template_id)})
        return result.deleted_count > 0