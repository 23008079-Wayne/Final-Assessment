# Quick Start Guide - ScholarMatch N8N Integration

## 🚀 5-Minute Setup

### Step 1: Clone & Install
```bash
npm install
```

### Step 2: Configure N8N
1. Copy `.env.example` to `.env`
2. Get your N8N webhook URL from your N8N instance
3. Update `.env`:
```
N8N_WEBHOOK_URL=https://your-n8n.com/webhook/scholarships
N8N_API_KEY=your_key_here
PORT=3000
```

### Step 3: Create N8N Webhook
In N8N:
1. Create a new workflow
2. Add a **Webhook** trigger (POST method)
3. Copy the webhook URL to `.env`
4. Add a **Google Sheets** node to read/write scholarships
5. Configure responses for actions: `chat`, `add_scholarship`, `get_scholarships`, `check_eligibility`, `delete_scholarship`, `update_scholarship`

### Step 4: Start Server
```bash
npm start
```

Visit `http://localhost:3000`

## 📋 Features

### Chat Bubble
- Bottom-right corner, click to open
- Powered by your N8N agent
- Real-time AI responses

### Scholarship Management
- View all scholarships from Google Sheets
- Add new scholarships with modal form
- Edit eligibility requirements
- Delete scholarships
- Check eligibility with AI

### N8N Actions
The app sends these action types to your webhook:
- `chat` - Chat messages
- `get_scholarships` - Fetch scholarships
- `add_scholarship` - Create new
- `update_scholarship` - Update eligibility
- `delete_scholarship` - Remove
- `check_eligibility` - AI eligibility check

## 🔧 N8N Webhook Response Format

Your N8N workflow should return:
```json
{
  "reply": "Response message",
  "scholarships": [],
  "eligible": true
}
```

## 🎨 Customization

- **Colors**: Edit `public/css/styles.css`
- **Chat behavior**: Edit JavaScript in `views/index.ejs`
- **Layout**: Modify HTML structure in `views/index.ejs`

## ❓ Common Issues

**Chat not responding**
- Check N8N webhook URL in `.env`
- Verify webhook is active in N8N
- Check browser console for errors

**Scholarships not showing**
- Ensure Google Sheets connector works in N8N
- Verify data format from Google Sheets
- Check N8N workflow logic

**Port 3000 in use**
- Change `PORT=3000` in `.env` to another port

## 📚 API Endpoints

```
POST /api/chat                           - Send chat message
POST /api/check-eligibility             - Check eligibility
GET  /api/scholarships                   - Get all scholarships
POST /api/scholarships/add               - Add scholarship
DELETE /api/scholarships/:id             - Delete scholarship
PUT  /api/scholarships/:id/eligibility   - Update eligibility
```

## 🎯 Next Steps

1. Set up Google Sheets connector in N8N
2. Configure scholarship data structure
3. Test chat integration
4. Customize styling and messaging
5. Deploy to production

---

Need help? Check the full README.md for detailed documentation.
