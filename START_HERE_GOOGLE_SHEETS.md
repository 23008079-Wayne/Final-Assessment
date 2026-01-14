# 🚀 START HERE - Google Sheets Integration

## Your Configuration

✅ **Website:** ScholarMatch with N8N Chat Integration
✅ **Google Sheet:** https://docs.google.com/spreadsheets/d/10DoPLV8jkTt_eWQFPW4Cx4xuSgl6LCbPlkM3PzPohBw/edit
✅ **Features:** Add, View, Edit, Delete Scholarships (All synced with Google Sheet)

---

## 4-Step Quick Setup

### ⏱️ Time Required: ~5 minutes

### Step 1: Get Google API Key (2 min)

1. Open: https://console.cloud.google.com
2. Click "Create Project" (or select existing)
3. Search bar → Type "Google Sheets API"
4. Click result → Click "ENABLE"
5. Wait for it to load
6. Left sidebar → Click "Credentials"
7. Click "+ CREATE CREDENTIALS"
8. Select "API Key"
9. **Copy your API Key** ✅ (save it!)
10. Close the dialog

### Step 2: Update .env File (1 min)

In your project folder:

1. Open `.env.example` 
2. Copy all content
3. Create new file called `.env`
4. Paste the content
5. Find this line:
   ```
   GOOGLE_SHEETS_API_KEY=your_google_sheets_api_key_here
   ```
6. Replace `your_google_sheets_api_key_here` with your API key from Step 1
7. **IMPORTANT:** Keep `GOOGLE_SHEETS_ID` as is (already set correctly)
8. Save `.env` file ✅

### Step 3: Prepare Google Sheet (1 min)

1. Open your Google Sheet
2. **Check Row 1 has these headers:**
   ```
   Name | Amount | Provider | Eligibility | Description | Deadline | Website
   ```
   
   If not, add them:
   - A1: Name
   - B1: Amount
   - C1: Provider
   - D1: Eligibility
   - E1: Description
   - F1: Deadline
   - G1: Website

3. **Add sample data (optional):**
   ```
   Row 2: Merit Scholarship | 5000 | University ABC | 3.5+ GPA | Award for academic merit | 2024-12-31 | https://uni.edu
   ```

4. **Save your sheet** ✅

### Step 4: Share Your Sheet (1 min)

1. Click **"Share"** button (top right of sheet)
2. Click "Change to anyone with the link"
3. Select **"Viewer"** access
4. Click "Share"
5. Done! ✅

---

## Start Your Application

### Option 1: Command Line

```bash
# Open terminal in your project folder

# Install dependencies (first time only)
npm install

# Start the server
npm start
```

### Option 2: VS Code

1. Open VS Code
2. Terminal → New Terminal
3. Type: `npm start`
4. Press Enter

### You're Running! 🎉

```
✅ Server running on http://localhost:3000
```

Open **http://localhost:3000** in your browser

---

## Test Your Integration

### Test 1: View Scholarships ✅
- Scholarships from your Google Sheet should appear
- If blank, check API key and sheet headers

### Test 2: Add Scholarship ✅
1. Click **"+ Add Scholarship"**
2. Fill in the form
3. Click **"Save Scholarship"**
4. **Check your Google Sheet** - new row should appear!

### Test 3: Delete Scholarship ✅
1. Click **"Delete"** on any scholarship
2. Confirm
3. Check your Google Sheet - row should be gone!

### Test 4: Chat Bubble ✅
1. Click chat bubble (bottom right)
2. Ask: "help"
3. Get response about features

---

## Common Issues & Solutions

### "No scholarships showing"
**Check:**
- Is API key in `.env` file?
- Is GOOGLE_SHEETS_ID correct?
- Does your Sheet have headers in Row 1?
- Is your sheet public/shared?

**Debug:**
- Open Chrome DevTools (F12)
- Go to Console tab
- Refresh page (F5)
- Look for red error messages
- Screenshot and check error details

### "Cannot add scholarship"
**Possible causes:**
- API key doesn't have write permissions
- Sheet is not public
- Headers not in Row 1

**Fix:**
- Verify API key
- Make sheet public
- Add headers to Row 1

### Server won't start
**Check:**
- Did you run `npm install`?
- Is port 3000 free?
- Is Node.js installed?

**Try:**
- Restart terminal
- Run `npm install` again
- Change port in `.env` to 3001

---

## What's Happening Behind The Scenes

```
Website UI
    ↓
/api/scholarships (GET)
    ↓
Google Sheets API
    ↓
Your Google Sheet
    ↓
Displays on website
```

**When you add a scholarship:**
```
Form Submit
    ↓
/api/scholarships/add (POST)
    ↓
Google Sheets API
    ↓
New row added to sheet
    ↓
Page refreshes & shows it
```

---

## Features You Have Now

✨ **View Scholarships**
- Shows all from Google Sheet
- Real-time updates
- Beautiful card layout

✨ **Add Scholarship**
- Form to create new
- Auto-saves to Google Sheet
- Instant display

✨ **Delete Scholarship**
- One-click deletion
- Removed from Google Sheet
- Confirms before deleting

✨ **Check Eligibility**
- Quick eligibility check
- Basic AI matching
- Shows results

✨ **Chat Bubble**
- Talk to N8N agent
- Get help with features
- Friendly responses

---

## File Structure

```
your-project/
├── app.js                    # Main server
├── package.json             # Dependencies
├── .env                     # Your config (created by you)
├── routes/
│   ├── index.js            # Routes
│   └── api.js              # API endpoints (GOOGLE SHEETS)
├── views/
│   ├── index.ejs           # Main page
│   └── partials/
│       └── navbar.ejs      # Navigation
├── public/
│   └── css/
│       └── styles.css      # Styling
└── docs/
    ├── INTEGRATION_COMPLETE.md
    ├── GOOGLE_SHEETS_SETUP.md
    └── GOOGLE_SHEETS_QUICK_START.md
```

---

## Next Steps (After Testing)

1. ✅ Run the application
2. ✅ Test all features
3. ✅ Add your scholarships to Google Sheet
4. ✅ Verify they appear on website
5. ✅ Test add/edit/delete functions
6. ✅ Check Google Sheet updates
7. ✅ Share with others
8. ✅ Deploy when ready (optional)

---

## Deployment (Optional Later)

When you're ready to deploy:
- Use Heroku, Vercel, or your preferred platform
- Set environment variables on hosting platform
- Add your `.env` values to platform settings
- Never commit `.env` to GitHub

---

## Support Documents

📖 **Detailed Setup:** GOOGLE_SHEETS_SETUP.md
⚡ **Quick Reference:** GOOGLE_SHEETS_QUICK_START.md
✨ **What's Complete:** INTEGRATION_COMPLETE.md

---

## You're All Set! 🎉

**Your website is connected to your Google Sheet. Start managing your scholarships!**

Any questions? Check the support documents or restart from Step 1.

Happy scholarship managing! 🚀
