# ScholarMatch - N8N Chat Integration

A modern web application that integrates with N8N for scholarship management with AI-powered eligibility checking.

## Features

✨ **Key Features:**
- 💬 **N8N Chat Bubble** - Floating chat interface powered by N8N
- 🎓 **Scholarship Management** - View, add, edit, and delete scholarships
- ✅ **Eligibility Checking** - AI-powered eligibility verification
- 📊 **Google Sheets Integration** - Direct connection to your Google Sheets
- 🔄 **Real-time Updates** - Live sync with N8N webhooks

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and update with your N8N details:

```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=3000
NODE_ENV=development
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/scholarships
N8N_API_KEY=your_n8n_api_key_here
CHAT_BUBBLE_ID=your_chat_bubble_id
```

### 3. Start the Server
```bash
npm start
```

Visit `http://localhost:3000` in your browser.

## File Structure

```
.
├── app.js                 # Main Express app
├── package.json           # Dependencies
├── .env.example          # Environment template
├── routes/
│   ├── index.js          # Page routes
│   └── api.js            # API endpoints
├── views/
│   ├── index.ejs         # Main page with chat bubble
│   └── partials/
│       └── navbar.ejs    # Navigation bar
└── public/
    └── css/
        └── styles.css    # Styling
```

## API Endpoints

### Chat Endpoints
- `POST /api/chat` - Send message to N8N chat
- `POST /api/check-eligibility` - Check scholarship eligibility

### Scholarship Endpoints
- `GET /api/scholarships` - Get all scholarships
- `POST /api/scholarships/add` - Add new scholarship
- `DELETE /api/scholarships/:id` - Delete scholarship
- `PUT /api/scholarships/:id/eligibility` - Update eligibility requirements

## N8N Integration

The app sends requests to your N8N webhook with the following actions:

### Chat Message
```json
{
  "message": "user message",
  "action": "chat",
  "timestamp": "ISO timestamp"
}
```

### Get Scholarships
```json
{
  "action": "get_scholarships",
  "timestamp": "ISO timestamp"
}
```

### Add Scholarship
```json
{
  "action": "add_scholarship",
  "scholarship": {
    "name": "Scholarship Name",
    "amount": 5000,
    "provider": "Provider Name",
    "eligibility": "Eligibility requirements",
    "description": "Description",
    "deadline": "2024-12-31",
    "website": "https://example.com"
  },
  "timestamp": "ISO timestamp"
}
```

### Check Eligibility
```json
{
  "action": "check_eligibility",
  "userProfile": "User profile description",
  "scholarshipId": "scholarship_id",
  "timestamp": "ISO timestamp"
}
```

## N8N Workflow Setup

In your N8N instance, create a webhook that:
1. Receives POST requests from this app
2. Reads the `action` field to determine what to do
3. Connects to your Google Sheets to store/retrieve scholarship data
4. Returns responses in the format: `{ reply: "message", eligible: boolean }`

## Features Usage

### Chat Bubble
- Click the floating button in the bottom-right corner
- Type messages to interact with your N8N chat agent
- Get eligibility checks and scholarship recommendations

### Scholarship Management
- **View** all scholarships from your Google Sheets
- **Add** new scholarships through the modal form
- **Edit** eligibility requirements directly
- **Delete** scholarships with confirmation

### Eligibility Checking
- Click "Check Eligibility" on any scholarship
- Provide your profile information
- Get instant AI-powered eligibility assessment

## Customization

### Styling
Edit `public/css/styles.css` to customize colors, fonts, and layout.

### Chat Messages
Modify the initial chat message in `views/index.ejs` (line with "Hi! 👋").

### N8N Actions
Add new action types by extending the switch statement in your N8N workflow.

## Troubleshooting

### Chat not connecting
- Verify N8N_WEBHOOK_URL is correct and accessible
- Check N8N webhook is active
- Look at browser console for errors

### Scholarships not loading
- Ensure N8N webhook returns data in correct format
- Check Google Sheets connector in N8N
- Verify authentication with Google

### Port already in use
```bash
# Change port in .env
PORT=3001
```

## Support

For issues with N8N integration, refer to:
- [N8N Documentation](https://docs.n8n.io)
- [N8N Webhooks Guide](https://docs.n8n.io/workflows/triggers/webhook/)

## License

ISC
