# 📸 Image Upload Guide - Coir & Craft E-commerce

## ✨ New Features Added

Your e-commerce website now supports:
1. **Multiple images per product** - Add as many product images as you want
2. **Local file upload** - Upload images directly from your computer
3. **Image gallery** - Customers can view all product images with thumbnails
4. **Primary image selection** - First uploaded image becomes the primary image

---

## 🔐 Admin Access

### Login Credentials:
- **Email:** `admin@coircraft.com`
- **Password:** `admin123`

### Access Admin Panel:
1. Go to: https://coir-crafted.preview.emergentagent.com
2. Click **"Login"** button (top right)
3. Enter admin credentials
4. After login, click **"Admin"** button in navigation
5. Or directly visit: https://coir-crafted.preview.emergentagent.com/admin

---

## 📤 How to Upload Images from Your Computer

### Option 1: Upload Multiple Images (Recommended)

1. **Go to Admin Panel** → Click **"Products"** tab
2. Click **"Add Product"** or **"Edit"** an existing product
3. In the product form, find the **"Upload Images from Computer"** section
4. Click **"Choose Files"** button
5. Select multiple images from your computer (Ctrl+Click or Cmd+Click)
6. Supported formats: **JPG, PNG, WEBP, GIF**
7. Images will be uploaded automatically
8. You'll see thumbnails of uploaded images below
9. **First image = Primary image** (shown on product cards and listings)
10. Click **X** button on any thumbnail to remove it
11. Fill in other product details and click **"Add Product"** or **"Update Product"**

### Option 2: Use Image URL (Legacy Method)

If you have images already hosted online:
1. Copy the image URL (e.g., https://example.com/image.jpg)
2. Paste it in the **"Image URL"** field
3. This works as a fallback if no local images are uploaded

---

## 🖼️ Image Display Features

### For Customers:

1. **Product Cards** (Shop Page & Home Page)
   - Shows the primary image (first image)
   - Hover effect with smooth zoom

2. **Product Detail Page**
   - Large main image viewer
   - Thumbnail gallery below (if multiple images)
   - Click thumbnails to view different images
   - Responsive design for mobile and desktop

3. **Cart & Checkout**
   - Shows primary product image
   - Clean, compact display

---

## 📁 Where Images are Stored

- **Local uploads** are stored in: `/app/backend/uploads/`
- Images are served at: `https://your-domain.com/uploads/filename.jpg`
- Each image gets a unique filename to prevent conflicts
- Images persist even after server restarts

---

## 🔄 How It Works (Technical)

### Backend:
- **Endpoint:** `POST /api/upload-images` (for multiple files)
- **Endpoint:** `POST /api/upload-image` (for single file)
- **Authentication:** Requires admin token
- **File Handling:** Files are saved with UUID filenames
- **Static Files:** Served via FastAPI StaticFiles at `/uploads` route

### Frontend:
- **Multi-file upload:** Uses HTML5 file input with `multiple` attribute
- **Preview:** Shows uploaded images with thumbnails
- **Primary image:** First image in array is used as main image
- **Fallback:** Uses `image_url` if no images array

### Database:
- Product model now includes:
  - `images`: Array of image URLs (new)
  - `image_url`: Single image URL (legacy, optional)

---

## 💡 Best Practices

1. **Image Size:** Optimize images before upload (recommended: under 2MB per image)
2. **Dimensions:** 800x800px or 1200x1200px works great for products
3. **Format:** JPEG for photos, PNG for graphics with transparency
4. **Number of Images:** 3-6 images per product is ideal
5. **Primary Image:** Choose your best product photo as the first image

---

## 🐛 Troubleshooting

### "Failed to upload images"
- Check if you're logged in as admin
- Ensure file is an image format (JPG, PNG, WEBP)
- Try refreshing the page and logging in again

### "Image not showing"
- Wait a few seconds for upload to complete
- Check if backend server is running: `sudo supervisorctl status backend`
- Verify uploads folder exists: `ls /app/backend/uploads`

### "Old products not showing images"
- Old products use `image_url` field
- Edit them and upload new images, or keep the existing URL

---

## 🎯 Quick Start Example

1. Login as admin
2. Go to Admin Panel → Products
3. Click "Add Product"
4. Fill in:
   - Name: "Beautiful Hanging Planter"
   - Description: "Perfect for indoor plants"
   - Category: "Planters"
   - Price: 499
   - Stock: 20
5. Click "Choose Files" and select 3-4 product images
6. Wait for upload (you'll see green success message)
7. Add usage instructions (optional)
8. Click "Add Product"
9. Done! Visit the shop page to see your product

---

## 📞 Need Help?

If you encounter any issues:
1. Check backend logs: `tail -f /var/log/supervisor/backend.err.log`
2. Check if uploads folder has proper permissions
3. Restart backend: `sudo supervisorctl restart backend`

---

**Happy Selling! 🌿**
