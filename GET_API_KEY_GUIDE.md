# 🔑 How to Get Your Google API Key

## Quick Steps (5 minutes)

### Step 1: Go to Google Cloud Console
1. Open: **https://console.cloud.google.com**
2. Sign in with your Google account (Gmail or Google Workspace)

### Step 2: Create or Select a Project
- If first time: Click **"Create Project"**
  - Project name: `ScholarMatch` (or any name)
  - Click **"Create"**
  - Wait ~30 seconds for it to create

- If existing: Select your project from the dropdown at the top

### Step 3: Enable Google Sheets API
1. In the search bar at the top, type: **`Google Sheets API`**
2. Click the result that says "Google Sheets API"
3. Click the blue **"ENABLE"** button
4. Wait for it to load (usually 10-30 seconds)

### Step 4: Create API Key
1. On the left sidebar, click **"Credentials"**
2. Click the blue button **"+ CREATE CREDENTIALS"**
3. Select **"API Key"** from the dropdown
4. A popup will appear with your API key

### Step 5: Copy Your API Key
1. You'll see your key displayed (looks like: `AIzaSyD...` or similar)
2. Click the **copy icon** (📋) next to it
3. **Save it somewhere safe!** (Notepad, password manager, etc.)

---

## What Your API Key Looks Like

```
AIzaSyD_e6-x7_k-8m0_z1a2b3c4d5e6f7g8h9i0j
```

It starts with `AIzaSy` and is about 39 characters long.

---

## Add It to Your Project

### In VS Code:
1. Open your project folder
2. Right-click on `.env.example` file
3. Select "Copy"
4. Right-click in empty space → "Paste"
5. Rename to `.env` (remove `.example`)
6. Open `.env` file
7. Find this line:
   ```
   GOOGLE_SHEETS_API_KEY=your_google_sheets_api_key_here
   ```
8. Replace `your_google_sheets_api_key_here` with your actual API key
9. **Save the file** (Ctrl+S)

**Example after adding:**
```
GOOGLE_SHEETS_API_KEY=AIzaSyD_e6-x7_k-8m0_z1a2b3c4d5e6f7g8h9i0j
```

---

## Verify It Works

1. Open terminal in VS Code
2. Type: `npm start`
3. Press Enter
4. Go to: **http://localhost:3000**
5. Check if scholarships appear from your Google Sheet

---

## Troubleshooting

### "Invalid API Key"
- Copy your key again (make sure no extra spaces)
- Check it starts with `AIzaSy`
- Restart the server (`npm start`)

### "Permission Denied"
- Make sure you enabled Google Sheets API (Step 3)
- Check your Google Sheet is public/shared

### Can't find Google Cloud Console
- Make sure you're signed into Google
- Clear cookies and try again
- Try incognito/private browser window

---

## Security Tips ⚠️

✅ **DO:**
- Keep your API key private
- Don't share in emails or chat
- Store in `.env` file (not in code)

❌ **DON'T:**
- Commit `.env` to GitHub
- Share your key publicly
- Use test keys in production

---

## Common Questions

**Q: Where's my API key button?**
A: It should appear right after you click "API Key" in Step 4. If not, refresh the page.

**Q: Can I use the same key for multiple projects?**
A: Yes! One key can be used everywhere.

**Q: What if I lose my key?**
A: No problem! Just create a new one in Credentials. Old keys still work until you delete them.

**Q: Do I need to pay?**
A: Google Sheets API has free tier (25,000 reads/writes per day), more than enough for this project.

---

## Still Stuck?

1. Check: https://console.cloud.google.com (are you signed in?)
2. Verify: Did you click "ENABLE" on Google Sheets API?
3. Confirm: Is your API key showing in Credentials section?

If you see your key, you're good to go! 🎉

Add it to `.env` and start the server!

