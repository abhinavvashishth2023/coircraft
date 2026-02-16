import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import uuid
from datetime import datetime, timezone
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

sample_products = [
    {
        "name": "Natural Bird Nest",
        "description": "Handcrafted bird nest made from 100% natural coconut fiber. Provides a safe and comfortable home for small birds.",
        "category": "Bird Nests",
        "price": 299.00,
        "stock": 25,
        "image_url": "https://images.unsplash.com/photo-1452570053594-1b9880985240?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Hang in a shaded area away from direct sunlight. Ensure proper ventilation. Clean gently with a soft brush when needed."
    },
    {
        "name": "Hanging Coconut Planter",
        "description": "Beautiful hanging planter perfect for small flowering plants and succulents. Eco-friendly and breathable.",
        "category": "Planters",
        "price": 449.00,
        "stock": 30,
        "image_url": "https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Fill with potting soil, plant your favorite flowers or herbs. Water regularly but ensure good drainage."
    },
    {
        "name": "Coir Storage Basket",
        "description": "Versatile storage basket made from natural coconut fiber. Perfect for organizing your home or storing fruits.",
        "category": "Baskets",
        "price": 349.00,
        "stock": 40,
        "image_url": "https://images.unsplash.com/photo-1598512752271-33f913a5af13?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Use for storing dry items, fruits, or as a decorative piece. Wipe clean with a damp cloth."
    },
    {
        "name": "Wall-Mounted Planter",
        "description": "Space-saving wall planter ideal for balconies and small gardens. Made from sustainable coconut coir.",
        "category": "Planters",
        "price": 399.00,
        "stock": 20,
        "image_url": "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Mount securely on wall, fill with soil and plant herbs or trailing plants. Ensure proper drainage."
    },
    {
        "name": "Tree Grow Bag Set",
        "description": "Set of 3 coconut fiber grow bags perfect for small trees and large plants. Promotes healthy root growth.",
        "category": "Grow Bags",
        "price": 599.00,
        "stock": 15,
        "image_url": "https://images.unsplash.com/photo-1616627001308-285b8787c5e6?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Fill with quality soil mix, plant your sapling. The breathable material promotes air pruning of roots."
    },
    {
        "name": "Decorative Bird House",
        "description": "Charming bird house with rustic appeal. Handmade from coconut fiber, perfect for attracting garden birds.",
        "category": "Bird Nests",
        "price": 549.00,
        "stock": 18,
        "image_url": "https://images.unsplash.com/photo-1513875528452-39400945934d?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Hang 5-15 feet high in a quiet location. Face entrance away from prevailing winds."
    },
    {
        "name": "Small Herb Planter",
        "description": "Compact planter perfect for growing herbs on your kitchen windowsill. Made from natural coir.",
        "category": "Planters",
        "price": 249.00,
        "stock": 50,
        "image_url": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Ideal for basil, mint, parsley. Place in sunny location and water when soil feels dry."
    },
    {
        "name": "Large Garden Basket",
        "description": "Spacious garden basket for harvesting vegetables and fruits. Durable and eco-friendly.",
        "category": "Baskets",
        "price": 499.00,
        "stock": 22,
        "image_url": "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?q=80&w=800&auto=format&fit=crop",
        "usage_instructions": "Perfect for garden harvests. Rinse with water after use and dry in shade."
    }
]

async def add_sample_products():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    # Check if products already exist
    existing_count = await db.products.count_documents({})
    if existing_count > 0:
        print(f"Database already has {existing_count} products.")
        response = input("Do you want to add more sample products? (yes/no): ")
        if response.lower() != 'yes':
            print("Cancelled.")
            client.close()
            return
    
    print("Adding sample products...")
    
    for product in sample_products:
        product["id"] = str(uuid.uuid4())
        product["created_at"] = datetime.now(timezone.utc).isoformat()
        product["updated_at"] = datetime.now(timezone.utc).isoformat()
        await db.products.insert_one(product)
        print(f"✓ Added: {product['name']}")
    
    print("=" * 50)
    print(f"✅ Successfully added {len(sample_products)} products!")
    print("=" * 50)
    
    client.close()

if __name__ == "__main__":
    asyncio.run(add_sample_products())
