# Bhatkanti Express — Live JSON Content Folder (Hostinger)

Upload or edit `destinations.json`, `blogs.json`, or `businesses.json` inside this folder using **Hostinger File Manager** or **FTP/SFTP**. Changes take effect immediately on the next page request—**no rebuild, redeploy, or Node.js restart required**.

> Optional: Set `CONTENT_DIR=/custom/path/to/content-data` in your Hostinger Node.js environment variables if you store these files outside the app root.

## How Merge-by-Slug Works

1. **Add a new item**: Add an object with a new URL-safe `slug` (lowercase letters, numbers, hyphens). Its `/mr/...`, `/hi/...`, and `/en/...` URLs, SEO meta tags, JSON-LD, and XML sitemap entries activate automatically.
2. **Update an existing item**: Add an object with an existing `slug` and include only the fields you want to change (or the full object).
3. **Hide / remove any item**: Add `{ "slug": "existing-slug", "deleted": true }`. It disappears immediately from the website and XML sitemaps.

---

## Example: Add a Business Listing (`businesses.json`)

```json
[
  {
    "slug": "sahyadri-heritage-villa-pune",
    "domain": "stay",
    "subCategory": "sahyadri-resort",
    "category": "hotels-resorts",
    "region": "pune-region",
    "district": "pune",
    "planTier": "premium",
    "name": {
      "mr": "सह्याद्री हेरिटेज व्हिला",
      "hi": "सह्याद्री हेरिटेज विला",
      "en": "Sahyadri Heritage Villa"
    },
    "location": {
      "mr": "मुळशी, पुणे",
      "hi": "मुलशी, पुणे",
      "en": "Mulshi, Pune"
    },
    "coverImage": "/src/assets/images/hero_sahyadri_fort_1796370539919.jpg",
    "shortSummary": {
      "mr": "मुळशी धरणाजवळील निसर्गरम्य व्हिला आणि पारंपरिक महाराष्ट्रीयन जेवण.",
      "hi": "मुलशी झील के पास शांत विला और पारंपरिक महाराष्ट्रीयन भोजन।",
      "en": "Scenic villa overlooking Mulshi Lake with authentic Maharashtrian dining."
    },
    "description": {
      "mr": "सह्याद्रीच्या डोंगररांगांमध्ये शांत कुटुंब सहलीसाठी उत्तम निवासस्थान.",
      "hi": "सह्याद्री की पहाड़ियों में परिवार के साथ शांत छुट्टी के लिए बेहतरीन स्थान।",
      "en": "A tranquil family retreat nestled in the Sahyadri hills near Mulshi Dam."
    },
    "contactDisplay": {
      "phonePlaceholder": "+91 98220 12345",
      "whatsappNumber": "919822012345",
      "ownerEmail": "stay@example.com",
      "whatsappAvailable": true,
      "instagramHandle": "@sahyadriheritagevilla"
    },
    "sampleTariffNote": {
      "mr": "₹3,500 पासून सुरू",
      "hi": "₹3,500 से शुरू",
      "en": "Starts from ₹3,500 / night"
    }
  }
]
```

## Example: Hide an Item

```json
[
  {
    "slug": "some-old-slug",
    "deleted": true
  }
]
```
