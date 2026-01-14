# Google Sheets Integration Setup

## Your Google Sheet Details

**Sheet ID:** `10DoPLV8jkTt_eWQFPW4Cx4xuSgl6LCbPlkM3PzPohBw`
**Sheet URL:** https://docs.google.com/spreadsheets/d/10DoPLV8jkTt_eWQFPW4Cx4xuSgl6LCbPlkM3PzPohBw/edit

## Step 1: Set Up Google Sheets API Key

### 1.1 Enable Google Sheets API
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or select existing)
3. Search for "Google Sheets API"
4. Click "Enable"

### 1.2 Create API Key
1. Go to **Credentials** section
2. Click **Create Credentials** → **API Key**
3. Copy the API key
4. Restrict it to **Google Sheets API** (recommended)

### 1.3 Update Your .env File
```
GOOGLE_SHEETS_ID=10DoPLV8jkTt_eWQFPW4Cx4xuSgl6LCbPlkM3PzPohBw
GOOGLE_SHEETS_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual API key.

## Step 2: Prepare Your Google Sheet

### 2.1 Sheet Structure
Make sure your Google Sheet has the following columns in the first row:

| Name | Amount | Provider | Eligibility | Description | Deadline | Website |
|------|--------|----------|-------------|-------------|----------|---------|
| Text | Number | Text | Text | Text | Date | URL |

**Example:**
```
Name                    | Amount  | Provider        | Eligibility                          | Description           | Deadline   | Website
Merit Scholarship       | 5000    | University ABC  | Min 3.5 GPA, Full-time student       | For academic merit     | 2024-12-31 | https://abc.edu
Need-Based Grant        | 3000    | Govt Foundation | Household income < $50k              | Financial aid program  | 2024-11-30 | https://govt.gov
Tech Excellence Award   | 7500    | Tech Company    | CS/Engineering major, 3.2+ GPA       | Tech internship track   | 2025-01-31 | https://tech.com
```

### 2.2 Important Notes
- Keep headers in the **first row**
- Column order must match: Name, Amount, Provider, Eligibility, Description, Deadline, Website
- Sheet name should be **"Sheet1"** (default)

## Step 3: Share Your Sheet (For Public API Access)

If your sheet is private, you need to enable public read access:

1. Open your Google Sheet
2. Click **Share** (top right)
3. Change to "Anyone with the link can view"
4. Or make it publicly accessible

**Alternative:** Use Service Account for private sheets (more complex setup)

## Step 4: Start Your Application

```bash
# 1. Ensure dependencies are installed
npm install

# 2. Update .env with your API key
# (Already have GOOGLE_SHEETS_ID configured)

# 3. Start the server
npm start

# 4. Visit http://localhost:3000
```

## Step 5: Test the Integration

### Test Reading Scholarships
1. Open your website
2. You should see scholarships loaded from your Google Sheet
3. If nothing appears, check browser console for errors

### Test Adding Scholarship
1. Click **"+ Add Scholarship"** button
2. Fill in the form
3. Click **"Save Scholarship"**
4. Check your Google Sheet - new row should appear!

### Test Deleting Scholarship
1. Click **"Delete"** on any scholarship card
2. Confirm deletion
3. The scholarship should disappear from your Google Sheet

### Test Editing Eligibility
1. Click **"Edit"** on any scholarship card
2. You can modify the eligibility requirements
3. Changes are saved to your Google Sheet

## Step 6: Enable Write Access (Optional - For Direct Sheet Access)

If you want to use your Google account directly instead of API key:

1. Use OAuth 2.0 (more complex)
2. Or temporarily make sheet editable and use API key with write permissions

### For This Setup (Recommended)
- **Read**: API Key (configured)
- **Write**: Google Sheets API with appropriate permissions

## Troubleshooting

### Error: "Scholarships not loading"
**Solution:**
- Check if API key is correct in `.env`
- Verify Sheet ID is correct
- Ensure Google Sheets API is enabled
- Check that your sheet is public or accessible

### Error: "Failed to add scholarship"
**Solution:**
- Verify sheet has correct headers
- Make sure columns are: Name, Amount, Provider, Eligibility, Description, Deadline, Website
- Check Google Sheet is not locked/protected
- Ensure API has write permissions

### Sheet not updating
**Solution:**
- Refresh the page after adding/deleting
- Check Google Sheet directly for changes
- Clear browser cache
- Restart the server

### CORS Error
**Solution:**
- This shouldn't happen with Google Sheets API
- If it does, verify your API key has correct restrictions

## Live Features

✅ **View Scholarships** - Reads from your Google Sheet
✅ **Add Scholarship** - Appends new row to Sheet
✅ **Delete Scholarship** - Removes row from Sheet
✅ **Edit Eligibility** - Updates eligibility cell in Sheet
✅ **Check Eligibility** - Basic AI check (can be enhanced)

## Sheet Columns Reference

| Column | Purpose | Format |
|--------|---------|--------|
| A (Name) | Scholarship name | Text (required) |
| B (Amount) | Award amount in SGD | Number (required) |
| C (Provider) | Organization offering | Text (required) |
| D (Eligibility) | Requirements | Text (required) |
| E (Description) | Full description | Text |
| F (Deadline) | Application deadline | Date (YYYY-MM-DD) |
| G (Website) | Scholarship website | URL |

## Security Notes

⚠️ **Important:**
- Keep your API key private
- Don't commit `.env` to version control
- Use `.gitignore` (already configured)
- For production, consider using service accounts
- Regenerate API key if leaked

## Next Steps

1. ✅ Get API key from Google Cloud Console
2. ✅ Add API key to `.env` file
3. ✅ Format your Google Sheet with correct headers
4. ✅ Share sheet publicly (or set up OAuth)
5. ✅ Start the server and test all features
6. ✅ Deploy to production when ready

---

**You're all set! Your website is now connected to your Google Sheet.** 🚀
