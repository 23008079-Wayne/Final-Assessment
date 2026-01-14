# 🔐 Enable Write Access to Google Sheets

Your website can currently **READ** scholarship data, but **WRITE operations require authentication**.

This guide helps you set up **Service Account authentication** to enable Edit, Add, and Delete features.

---

## Why This Matters

- **API Key (Current):** Read-only ❌ Write
- **Service Account (Needed):** Read ✅ Write ✅

---

## Setup Steps (10 minutes)

### Step 1: Create a Service Account

1. Go to: https://console.cloud.google.com
2. Make sure you're in the correct project
3. Left sidebar → Click **"Service Accounts"**
4. Click **"+ Create Service Account"**
5. Fill in:
   - **Service account name:** `ScholarMatch API`
   - **Description:** `For scholarship management`
6. Click **"Create and Continue"**

### Step 2: Create Service Account Key

1. In the "Keys" section, click **"+ Add Key"**
2. Select **"Create new key"**
3. Choose **"JSON"** format
4. Click **"Create"**
5. A JSON file will download automatically
   - **Save this file!** You'll need it

### Step 3: Get the Service Account Email

1. Go back to Service Accounts page
2. Find the service account you just created
3. Copy the email (looks like: `scholarmatch-api@project-id.iam.gserviceaccount.com`)

### Step 4: Share Google Sheet with Service Account

1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/10DoPLV8jkTt_eWQFPW4Cx4xuSgl6LCbPlkM3PzPohBw/edit
2. Click **"Share"** button (top right)
3. Paste the service account email
4. Give it **"Editor"** access
5. Click **"Share"**

### Step 5: Update Your Application

1. Open the JSON file you downloaded
2. Copy the entire content
3. In your project, create a new file: `.service-account.json`
4. Paste the JSON content
5. Save the file

### Step 6: Update your code

In your `app.js` or API file, update the initialization to use the service account:

```javascript
const { google } = require('googleapis');
const serviceAccount = require('./.service-account.json');

const auth = new google.auth.GoogleAuth({
  credentials: serviceAccount,
  scopes: ['https://www.googleapis.com/auth/spreadsheets']
});

const sheets = google.sheets({ version: 'v4', auth });
```

---

## Alternative: Use OAuth 2.0

If you prefer OAuth (users grant permission):

1. Go to Google Cloud Console
2. Create **OAuth 2.0 Client ID** (Web application)
3. Add redirect URLs
4. Implement OAuth flow in Node.js

This is more secure for multi-user apps but requires user authentication.

---

## Testing After Setup

1. Restart your server: `npm start`
2. Go to http://localhost:3000
3. Try to:
   - ✅ Add a new scholarship
   - ✅ Edit a scholarship
   - ✅ Delete a scholarship
4. Check your Google Sheet - changes should appear!

---

## Security Note ⚠️

- **.service-account.json** contains sensitive credentials
- **NEVER commit this file to GitHub**
- Add to `.gitignore`:
  ```
  .service-account.json
  .env
  node_modules/
  ```

---

## Still Having Issues?

- Check the browser console (F12) for error messages
- Check the server terminal for API errors
- Verify the sheet is shared with the service account email
- Make sure Google Sheets API is enabled in Cloud Console

---

## Next Steps

Once setup is complete, you'll have full CRUD (Create, Read, Update, Delete) functionality:

✅ View scholarships  
✅ Add new scholarships  
✅ Edit existing scholarships  
✅ Delete scholarships  
✅ All changes sync to Google Sheet!

Good luck! 🚀
