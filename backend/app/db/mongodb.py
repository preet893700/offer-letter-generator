from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

client: AsyncIOMotorClient = None
database = None

async def connect_db():
    """Connect to MongoDB"""
    global client, database
    try:
        client = AsyncIOMotorClient(settings.MONGO_URI)
        database = client[settings.DATABASE_NAME]
        print(f"✅ Connected to MongoDB: {settings.DATABASE_NAME}")
        
        # Initialize templates if collection is empty
        await initialize_templates()
    except Exception as e:
        print(f"❌ MongoDB connection failed: {e}")
        raise

async def close_db():
    """Close MongoDB connection"""
    global client
    if client:
        client.close()
        print("✅ MongoDB connection closed")

def get_database():
    """Get database instance"""
    return database

async def initialize_templates():
    """Initialize default templates if none exist"""
    templates_collection = database["templates"]
    count = await templates_collection.count_documents({})
    
    if count == 0:
        default_templates = [
            {
                "name": "Employment Offer",
                "category": "default",
                "content": """[Company name]

[Date and contact information]

Subject: Employment Offer | [Company Name]

Dear [Employee's First Name],

We at [Company Name] are pleased to offer you the position of [designation] in our [department].

Your starting date will be [joining date]. The starting salary is [amount] per year paid on a [biweekly/monthly] basis by direct deposit. This offer of employment is contingent on you passing a pre-employment background check and signing standard confidentiality agreements.

If you choose to accept this job offer, please sign and return this letter at your earliest convenience by [offer expiry date]. Once your acceptance has been received, we will send you information about onboarding and other asset details.

Congratulations! We look forward to working with you. Please let me know if you have any questions or concerns.

Sincerely,

[Hiring Manager's Name]
[Title]
[Company Name]

---
Generated with HEKAOS Offer Letter Engine
Where Cutting-Edge Tech Awakens Ancient Lore"""
            },
            {
                "name": "Offer with salary details",
                "category": "default",
                "content": """[Company name]

[Date and contact information]

Subject: Employment Offer with Compensation Details | [Company Name]

Dear [Employee's First Name],

We are thrilled to offer you the position of [designation] in our [department] at [Company Name].

Position Details:
- Start Date: [joining date]
- Base Salary: [amount] per year
- Payment Frequency: [biweekly/monthly]
- Payment Method: Direct deposit

Compensation Package:
- Annual Bonus: [bonus details]
- Health Insurance: [insurance details]
- Paid Time Off: [PTO days] days per year
- Retirement Plan: [401k/pension details]

This offer is contingent upon successful completion of background checks and signing of our standard confidentiality and non-compete agreements.

Please confirm your acceptance by [offer expiry date]. Upon acceptance, you will receive onboarding instructions and first-day details.

We are excited to have you join our team!

Best regards,

[Hiring Manager's Name]
[Title]
[Company Name]

---
Generated with HEKAOS Offer Letter Engine
Where Cutting-Edge Tech Awakens Ancient Lore"""
            },
            {
                "name": "Internal promotion",
                "category": "default",
                "content": """[Company name]

[Date and contact information]

Subject: Promotion Offer | [Company Name]

Dear [Employee's First Name],

Congratulations! We are pleased to inform you that you have been selected for promotion to the position of [designation] in the [department] department.

Promotion Details:
- Effective Date: [joining date]
- New Salary: [amount] per year
- Additional Benefits: [benefits details]
- New Responsibilities: [responsibilities summary]

Your dedication, hard work, and exceptional performance have earned you this well-deserved promotion. We are confident you will excel in your new role.

Please sign and return this letter by [offer expiry date] to confirm your acceptance.

We look forward to your continued success with [Company Name].

Congratulations once again!

Sincerely,

[Hiring Manager's Name]
[Title]
[Company Name]

---
Generated with HEKAOS Offer Letter Engine
Where Cutting-Edge Tech Awakens Ancient Lore"""
            },
            {
                "name": "Part time to full-time",
                "category": "default",
                "content": """[Company name]

[Date and contact information]

Subject: Transition to Full-Time Employment | [Company Name]

Dear [Employee's First Name],

We are delighted to offer you a full-time position as [designation] in our [department] at [Company Name].

Transition Details:
- Effective Date: [joining date]
- Full-Time Salary: [amount] per year
- Work Schedule: [schedule details]
- Benefits: You will now be eligible for our full benefits package including health insurance, PTO, and retirement plans

Your excellent performance as a part-time employee has demonstrated your value to our team, and we are excited to have you join us full-time.

Please confirm your acceptance by [offer expiry date]. We will schedule an onboarding session to review your new benefits and responsibilities.

We look forward to this new chapter of your career with us!

Best regards,

[Hiring Manager's Name]
[Title]
[Company Name]

---
Generated with HEKAOS Offer Letter Engine
Where Cutting-Edge Tech Awakens Ancient Lore"""
            },
            {
                "name": "Remote work offer",
                "category": "default",
                "content": """[Company name]

[Date and contact information]

Subject: Remote Employment Offer | [Company Name]

Dear [Employee's First Name],

We are excited to offer you the remote position of [designation] in our [department] at [Company Name].

Position Details:
- Start Date: [joining date]
- Salary: [amount] per year
- Work Location: Remote (work from home)
- Time Zone: [timezone details]
- Equipment: Company laptop and necessary tools will be provided

Remote Work Guidelines:
- Core working hours: [hours details]
- Communication tools: Slack, Zoom, Email
- Performance reviews: Quarterly
- Team meetings: Weekly via video conference

This offer is contingent on successful background checks and signing of remote work agreements.

Please accept by [offer expiry date]. Upon acceptance, we will ship your equipment and send onboarding materials.

We're thrilled to have you join our remote team!

Best regards,

[Hiring Manager's Name]
[Title]
[Company Name]

---
Generated with HEKAOS Offer Letter Engine
Where Cutting-Edge Tech Awakens Ancient Lore"""
            }
        ]
        
        await templates_collection.insert_many(default_templates)
        print(f"✅ Initialized {len(default_templates)} default templates")