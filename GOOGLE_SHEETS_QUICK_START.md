# ⚡ Quick Setup - Google Sheets Integration

## 3 Simple Steps

### Step 1: Get Google API Key (2 minutes)

1. Go to: https://console.cloud.google.com
2. Create new project or select existing
3. Search for "Google Sheets API" → Click Enable
4. Go to **Credentials** → Click **Create Credentials** → **API Key**
5. Copy your API key ✅

### Step 2: Update .env File (1 minute)

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and update:
```
GOOGLE_SHEETS_ID=10DoPLV8jkTt_eWQFPW4Cx4xuSgl6LCbPlkM3PzPohBw
GOOGLE_SHEETS_API_KEY=paste_your_api_key_here
```

### Step 3: Prepare Your Google Sheet (2 minutes)

Your sheet needs these columns in **Row 1**:

```
Name | Amount | Provider | Eligibility | Description | Deadline | Website
```

Example data:
```
Merit Scholarship | 5000 | University | Min 3.5 GPA | Award for merit | 2024-12-31 | https://uni.edu
```

### Step 4: Make Sheet Public (1 minute)

1. Open your Google Sheet
2. Click **Share** (top right)
3. Change to "Anyone with the link can view"
4. Done! ✅

## Run Your App

```bash
npm install  # If first time
npm start
```

Visit: **http://localhost:3000**

## Features Working

✅ **View Scholarships** - Reads from your Google Sheet
✅ **Add Scholarship** - Adds new row to your sheet
✅ **Delete Scholarship** - Removes row from your sheet
✅ **Edit Eligibility** - Updates eligibility requirements
✅ **Check Eligibility** - AI eligibility checking

## Test It

1. Click "+ Add Scholarship"
2. Fill form and click "Save"
3. Check your Google Sheet - new row appears! ✨
4. Go back to site - it loads automatically!

## If Scholarships Don't Show

**Check:**
- Is your API key in `.env`?
- Is Google Sheet public?
- Does Sheet have headers in Row 1?
- Are columns in right order?

**Debug:**
- Open browser console (F12)
- Look for error messages
- Check server terminal for errors

## Column Order Important!

Must be exactly:
1. **Name** - Scholarship name
2. **Amount** - Number (SGD)
3. **Provider** - Organization
4. **Eligibility** - Requirements text
5. **Description** - Full description
6. **Deadline** - Date (YYYY-MM-DD)
7. **Website** - Website URL

## That's It! 🎉

Your website is now live with your Google Sheet as the database!

---

**Need help?** Check GOOGLE_SHEETS_SETUP.md for detailed guide
