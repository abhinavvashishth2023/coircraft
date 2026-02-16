import asyncio
import sys
from motor.motor_asyncio import AsyncIOMotorClient
import bcrypt
import uuid
from datetime import datetime, timezone
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

async def create_admin_user():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    # Check if admin already exists
    existing_admin = await db.users.find_one({"email": "admin@coircraft.com"})
    if existing_admin:
        print("Admin user already exists!")
        print(f"Email: admin@coircraft.com")
        print("You can now login with this account")
        client.close()
        return
    
    # Create admin user
    password = "admin123"
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    admin_user = {
        "id": str(uuid.uuid4()),
        "email": "admin@coircraft.com",
        "full_name": "Admin User",
        "password": hashed_password,
        "role": "admin",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.users.insert_one(admin_user)
    
    print("=" * 50)
    print("✅ Admin user created successfully!")
    print("=" * 50)
    print(f"Email: admin@coircraft.com")
    print(f"Password: admin123")
    print(f"Role: admin")
    print("=" * 50)
    print("⚠️  Please change the password after first login!")
    print("=" * 50)
    
    client.close()

if __name__ == "__main__":
    print("Creating admin user...")
    asyncio.run(create_admin_user())
