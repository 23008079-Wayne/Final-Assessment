const express = require('express');
const router = express.Router();
const axios = require('axios');

const SHEETS_ID = process.env.GOOGLE_SHEETS_ID;
const API_KEY = process.env.GOOGLE_SHEETS_API_KEY;
const SHEETS_API_URL = 'https://sheets.googleapis.com/v4/spreadsheets';

// Diagnostic endpoint to check sheet metadata
router.get('/debug/sheets', async (req, res) => {
  try {
    if (!API_KEY || !SHEETS_ID) {
      return res.json({
        success: false,
        message: 'API Key or Sheet ID not configured'
      });
    }

    const response = await axios.get(
      `${SHEETS_API_URL}/${SHEETS_ID}?key=${API_KEY}`,
      { timeout: 30000 }
    );

    const sheets = response.data.sheets?.map(s => ({
      title: s.properties.title,
      sheetId: s.properties.sheetId
    })) || [];

    res.json({
      success: true,
      sheetTitle: response.data.properties.title,
      sheets: sheets,
      message: 'Use one of these sheet titles in the API'
    });
  } catch (error) {
    console.error('Debug Error:', error.message);
    res.json({
      success: false,
      error: error.response?.data?.error?.message || error.message
    });
  }
});

// Get all scholarships from Google Sheets
router.get('/scholarships', async (req, res) => {
  try {
    if (!API_KEY || !SHEETS_ID) {
      return res.json({
        success: false,
        scholarships: [],
        message: 'Google Sheets API not configured'
      });
    }

    const response = await axios.get(
      `${SHEETS_API_URL}/${SHEETS_ID}/values/ScholarMatch?key=${API_KEY}`,
      { timeout: 30000 }
    );

    const rows = response.data.values || [];
    
    if (rows.length <= 1) {
      return res.json({
        success: true,
        scholarships: [],
        count: 0
      });
    }

    // Convert rows to objects (first row is headers)
    const headers = rows[0];
    const scholarships = rows.slice(1).map((row, index) => {
      const obj = { id: index.toString() };
      headers.forEach((header, idx) => {
        obj[header.toLowerCase().replace(/ /g, '_')] = row[idx] || '';
      });
      return obj;
    });

    res.json({
      success: true,
      scholarships,
      count: scholarships.length
    });
  } catch (error) {
    console.error('Google Sheets API Error:', error.message);
    console.error('Status Code:', error.response?.status);
    console.error('Error Details:', error.response?.data);
    
    let errorMessage = 'Failed to fetch scholarships';
    if (error.response?.status === 403) {
      errorMessage = '403 Forbidden - Sheet is not publicly shared. Please share your Google Sheet with "Anyone with the link" access.';
    } else if (error.response?.status === 404) {
      errorMessage = '404 Not Found - Check your Sheet ID and sheet name (Sheet1).';
    }
    
    res.status(500).json({
      success: false,
      error: errorMessage,
      scholarships: [],
      debug: {
        sheetId: SHEETS_ID,
        apiKeyExists: !!API_KEY,
        statusCode: error.response?.status
      }
    });
  }
});

// Add new scholarship to Google Sheets
router.post('/scholarships/add', async (req, res) => {
  try {
    const { name, amount, provider, eligibility, description, deadline, website } = req.body;

    if (!API_KEY || !SHEETS_ID) {
      return res.json({
        success: false,
        message: 'Google Sheets API not configured'
      });
    }

    const newRow = [name, amount, provider, eligibility, description, deadline, website];

    const response = await axios.post(
      `${SHEETS_API_URL}/${SHEETS_ID}/values/ScholarMatch/append?key=${API_KEY}`,
      {
        values: [newRow],
        majorDimension: 'ROWS'
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 30000
      }
    );

    res.json({
      success: true,
      message: 'Scholarship added successfully',
      data: response.data
    });
  } catch (error) {
    console.error('Google Sheets API Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to add scholarship',
      message: error.message
    });
  }
});

// Delete scholarship from Google Sheets
router.delete('/scholarships/:id', async (req, res) => {
  try {
    const scholarshipId = parseInt(req.params.id);

    if (!API_KEY || !SHEETS_ID) {
      return res.json({
        success: false,
        message: 'Google Sheets API not configured'
      });
    }

    // Row index + 1 (because first row is header)
    const rowIndex = scholarshipId + 1;

    const response = await axios.post(
      `${SHEETS_API_URL}/${SHEETS_ID}:batchUpdate?key=${API_KEY}`,
      {
        requests: [
          {
            deleteDimension: {
              range: {
                sheetId: 0,
                dimension: 'ROWS',
                startIndex: rowIndex,
                endIndex: rowIndex + 1
              }
            }
          }
        ]
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 30000
      }
    );

    res.json({
      success: true,
      message: 'Scholarship deleted successfully'
    });
  } catch (error) {
    console.error('Google Sheets API Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to delete scholarship',
      message: error.message
    });
  }
});

// Update entire scholarship row
router.put('/scholarships/:id', async (req, res) => {
  try {
    const scholarshipId = parseInt(req.params.id);
    const { scholarship_name, provider, education_level, min_gpa, income_cap, citizenship, cca_required, interest_area, deadline, link, raw_description } = req.body;

    if (!API_KEY || !SHEETS_ID) {
      return res.json({
        success: false,
        message: 'Google Sheets API not configured'
      });
    }

    // Row index + 1 (because first row is header)
    const rowIndex = scholarshipId + 1;

    // Update entire row with all values
    const response = await axios.put(
      `${SHEETS_API_URL}/${SHEETS_ID}/values/ScholarMatch!A${rowIndex}:K${rowIndex}?key=${API_KEY}`,
      {
        values: [[
          scholarship_name,
          provider,
          education_level,
          min_gpa,
          income_cap,
          citizenship,
          cca_required,
          interest_area,
          deadline,
          link,
          raw_description
        ]],
        majorDimension: 'ROWS'
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 30000
      }
    );

    res.json({
      success: true,
      message: 'Scholarship updated successfully'
    });
  } catch (error) {
    console.error('Google Sheets API Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to update scholarship',
      message: error.message
    });
  }
});

// Update scholarship eligibility
router.put('/scholarships/:id/eligibility', async (req, res) => {
  try {
    const scholarshipId = parseInt(req.params.id);
    const { eligibility } = req.body;

    if (!API_KEY || !SHEETS_ID) {
      return res.json({
        success: false,
        message: 'Google Sheets API not configured'
      });
    }

    // Row index + 1 (because first row is header)
    const rowIndex = scholarshipId + 1;

    const response = await axios.post(
      `${SHEETS_API_URL}/${SHEETS_ID}/values/ScholarMatch!D${rowIndex + 1}?key=${API_KEY}`,
      {
        values: [[eligibility]],
        majorDimension: 'ROWS'
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 30000
      }
    );

    res.json({
      success: true,
      message: 'Scholarship eligibility updated successfully'
    });
  } catch (error) {
    console.error('Google Sheets API Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to update scholarship',
      message: error.message
    });
  }
});

// Chat endpoint - basic response
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    // Basic chat responses
    let reply = 'I\'m here to help you manage scholarships!';
    
    if (message.toLowerCase().includes('eligible')) {
      reply = 'To check your eligibility, click the "Check Eligibility" button on any scholarship card.';
    } else if (message.toLowerCase().includes('add')) {
      reply = 'To add a new scholarship, click the "+ Add Scholarship" button at the top.';
    } else if (message.toLowerCase().includes('delete')) {
      reply = 'To delete a scholarship, click the "Delete" button on the scholarship card.';
    } else if (message.toLowerCase().includes('help')) {
      reply = 'I can help you with:\n• Viewing scholarships\n• Adding new scholarships\n• Checking eligibility\n• Deleting scholarships\n• Updating scholarship info';
    }

    res.json({
      success: true,
      reply
    });
  } catch (error) {
    console.error('Chat Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to process message'
    });
  }
});

// Check eligibility - basic check
router.post('/check-eligibility', async (req, res) => {
  try {
    const { userProfile, scholarshipId } = req.body;

    // Fetch scholarship details
    const sheetsResponse = await axios.get(
      `${SHEETS_API_URL}/${SHEETS_ID}/values/ScholarMatch?key=${API_KEY}`
    );

    const rows = sheetsResponse.data.values || [];
    const scholarship = rows[scholarshipId + 1];

    if (!scholarship) {
      return res.json({
        success: false,
        message: 'Scholarship not found'
      });
    }

    // Simple eligibility check (you can enhance this with AI later)
    const eligibilityText = scholarship[3] || '';
    
    // Basic matching logic
    const userLower = userProfile.toLowerCase();
    const eligibilityLower = eligibilityText.toLowerCase();

    let eligible = true;
    let reason = 'You appear to meet the basic requirements.';

    // Check for common disqualifiers
    if (eligibilityLower.includes('degree') && !userLower.includes('degree')) {
      eligible = false;
      reason = 'This scholarship requires a degree, but you mentioned you are not pursuing one.';
    }
    
    if (eligibilityLower.includes('3.5 gpa') && userLower.includes('3.0')) {
      eligible = false;
      reason = 'Your GPA does not meet the minimum requirement of 3.5.';
    }

    res.json({
      success: true,
      eligible,
      message: reason,
      scholarshipName: scholarship[0]
    });
  } catch (error) {
    console.error('Eligibility Check Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to check eligibility'
    });
  }
});

module.exports = router;
