import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']
backend_url = os.environ.get('BACKEND_URL', 'https://coir-crafted.preview.emergentagent.com')

async def check_and_fix_image_urls():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    products = await db.products.find({}).to_list(1000)
    
    print(f"Found {len(products)} products\n")
    
    for product in products:
        print(f"Product: {product['name']}")
        print(f"  ID: {product['id']}")
        
        # Check if product has images array
        if 'images' in product and product['images']:
            print(f"  Images array: {len(product['images'])} images")
            for idx, img in enumerate(product['images']):
                print(f"    [{idx}] {img}")
            
            # Fix relative URLs
            fixed_images = []
            needs_update = False
            for img in product['images']:
                if img.startswith('/uploads/'):
                    fixed_url = f"{backend_url}{img}"
                    fixed_images.append(fixed_url)
                    needs_update = True
                else:
                    fixed_images.append(img)
            
            if needs_update:
                await db.products.update_one(
                    {'id': product['id']},
                    {'$set': {'images': fixed_images}}
                )
                print(f"  ✅ Fixed image URLs")
        
        # Check image_url field
        if 'image_url' in product and product['image_url']:
            print(f"  image_url: {product['image_url']}")
            
            # Fix if it's a relative URL
            if product['image_url'].startswith('/uploads/'):
                fixed_url = f"{backend_url}{product['image_url']}"
                await db.products.update_one(
                    {'id': product['id']},
                    {'$set': {'image_url': fixed_url}}
                )
                print(f"  ✅ Fixed image_url")
        
        print()
    
    print("=" * 50)
    print("✅ Image URL check complete!")
    print("=" * 50)
    
    client.close()

if __name__ == "__main__":
    asyncio.run(check_and_fix_image_urls())
