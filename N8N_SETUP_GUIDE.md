# N8N Integration Setup Guide

## Overview

This guide helps you configure N8N to work with the ScholarMatch application for scholarship management and AI eligibility checking.

## Prerequisites

- N8N instance running (self-hosted or cloud)
- Google Sheets with scholarship data
- Google Drive credentials in N8N
- Basic N8N workflow knowledge

## Step 1: Create Webhook in N8N

1. Create a new N8N workflow
2. Add **Webhook** trigger:
   - Method: `POST`
   - Path: `/scholarships` (or your preferred path)
3. Save and activate the webhook
4. Copy the full webhook URL
5. Paste into `.env` as `N8N_WEBHOOK_URL`

Example webhook URL:
```
https://your-instance.n8n.cloud/webhook/scholarships
```

## Step 2: Set Up Google Sheets

1. In N8N, add **Google Sheets** node
2. Authenticate with Google Drive account that has access to your scholarships sheet
3. Configure to read/write scholarship data with columns:
   - `id` - Unique identifier
   - `name` - Scholarship name
   - `amount` - Award amount
   - `provider` - Organization
   - `eligibility` - Requirements
   - `description` - Full description
   - `deadline` - Application deadline
   - `website` - Website URL

Example sheet structure:
```
| id | name | amount | provider | eligibility | description | deadline | website |
```

## Step 3: Create Action Handlers

In your N8N workflow, add a **Switch** node after the webhook to handle different actions:

```
action = "chat"                → Handle chat message
action = "get_scholarships"    → Fetch all scholarships from Google Sheets
action = "add_scholarship"     → Insert new scholarship to Google Sheets
action = "delete_scholarship"  → Delete scholarship from Google Sheets
action = "update_scholarship"  → Update scholarship eligibility
action = "check_eligibility"   → Run AI eligibility check
```

## Step 4: Implement Each Action

### Action: get_scholarships
```json
Webhook → Google Sheets (read all rows)
Response: {
  "scholarships": [
    { "id": "1", "name": "...", "amount": 5000, ... }
  ]
}
```

### Action: add_scholarship
```json
Input from app:
{
  "action": "add_scholarship",
  "scholarship": {
    "name": "...",
    "amount": 5000,
    "provider": "...",
    "eligibility": "...",
    "description": "...",
    "deadline": "2024-12-31",
    "website": "https://..."
  }
}

Process:
Webhook → Generate unique ID → Google Sheets (append row) → Return success
Response: {
  "reply": "Scholarship added successfully",
  "success": true
}
```

### Action: delete_scholarship
```json
Input from app:
{
  "action": "delete_scholarship",
  "scholarshipId": "123"
}

Process:
Webhook → Google Sheets (find and delete row where id = 123)
Response: {
  "reply": "Scholarship deleted successfully",
  "success": true
}
```

### Action: update_scholarship
```json
Input from app:
{
  "action": "update_scholarship",
  "scholarshipId": "123",
  "updates": {
    "eligibility": "New eligibility text"
  }
}

Process:
Webhook → Google Sheets (find row, update eligibility column)
Response: {
  "reply": "Scholarship eligibility updated",
  "success": true
}
```

### Action: check_eligibility
```json
Input from app:
{
  "action": "check_eligibility",
  "userProfile": "I'm a diploma student with 3.5 GPA",
  "scholarshipId": "123"
}

Process:
Webhook → Get scholarship eligibility from Google Sheets
       → Use OpenAI/Anthropic to check if user is eligible
Response: {
  "reply": "Based on your profile, you appear eligible for this scholarship!",
  "eligible": true,
  "reason": "You meet the GPA requirement (3.5 minimum)"
}
```

### Action: chat
```json
Input from app:
{
  "action": "chat",
  "message": "Help me find scholarships"
}

Process:
Webhook → OpenAI/Anthropic (process with context about scholarships)
Response: {
  "reply": "I can help! What's your academic background?",
  "success": true
}
```

## Step 5: Configure AI (Optional but Recommended)

Add **OpenAI** or **Anthropic** nodes to handle:
- Eligibility checking with natural language
- Chat responses with scholarship context
- Personalized recommendations

Example prompt for eligibility check:
```
You are a scholarship eligibility expert. 
Given a user profile and scholarship requirements, determine if they're eligible.

User Profile: {userProfile}
Scholarship Requirements: {eligibility}

Respond with JSON: {"eligible": true/false, "reason": "explanation"}
```

## Step 6: Test the Integration

1. Start your Node.js app:
   ```bash
   npm start
   ```

2. Visit `http://localhost:3000`

3. Test each feature:
   - ✅ View scholarships (opens GET request)
   - ✅ Add scholarship (opens POST request)
   - ✅ Check eligibility (opens POST request)
   - ✅ Chat message (opens POST /api/chat)

4. Watch N8N workflow execution in real-time

5. Check Google Sheets to verify data updates

## Step 7: Error Handling

In N8N, add error handlers to:
- Log failed API calls
- Return user-friendly error messages
- Send notifications on critical failures

Response format for errors:
```json
{
  "success": false,
  "error": "Google Sheets read failed",
  "message": "Unable to fetch scholarships"
}
```

## Production Checklist

- [ ] N8N webhook is active and tested
- [ ] Google Sheets authentication is secure
- [ ] Error handling is implemented
- [ ] Response timeouts are configured (>30s)
- [ ] Logging is enabled in N8N
- [ ] `.env` contains correct webhook URL
- [ ] App server has internet access to N8N
- [ ] SSL/HTTPS is configured for N8N
- [ ] Rate limiting is set up
- [ ] Backup of Google Sheets data exists

## Troubleshooting

### "Failed to connect to N8N"
- Verify webhook URL is correct and accessible
- Check firewall/network allowing outbound requests
- Ensure N8N instance is running
- Test with `curl -X POST <webhook_url> -d '{"test":"data"}'`

### "No scholarships returned"
- Check Google Sheets connector authentication
- Verify sheet name and column names match
- Test Google Sheets connection in N8N directly
- Check N8N workflow logs for errors

### "Eligibility check not working"
- Verify OpenAI API key is configured
- Check prompt format and model selection
- Test AI node independently in N8N
- Review API usage limits

### "Chat responses are slow"
- Check OpenAI model selection
- Add timeout handling in N8N
- Consider using faster models (GPT-3.5 vs GPT-4)
- Optimize prompt length

## Support Resources

- [N8N Docs](https://docs.n8n.io)
- [Google Sheets Node Guide](https://docs.n8n.io/nodes/n8n-nodes-base.googleSheets/)
- [Webhook Docs](https://docs.n8n.io/workflows/triggers/webhook/)
- [OpenAI Node Guide](https://docs.n8n.io/nodes/n8n-nodes-base.openAi/)
