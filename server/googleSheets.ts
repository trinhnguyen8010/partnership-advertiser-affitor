import { google } from 'googleapis';

interface GoogleSheetsConfig {
  type: string;
  project_id: string;
  private_key_id: string;
  private_key: string;
  client_email: string;
  client_id: string;
  auth_uri: string;
  token_uri: string;
  auth_provider_x509_cert_url: string;
  client_x509_cert_url: string;
  universe_domain: string;
}

let sheetsClient: ReturnType<typeof google.sheets> | null = null;

function getGoogleSheetsClient() {
  if (sheetsClient) return sheetsClient;

  const credentials = process.env.GOOGLE_SHEETS_CREDENTIALS;
  if (!credentials) {
    throw new Error('GOOGLE_SHEETS_CREDENTIALS environment variable is not set');
  }

  let config: GoogleSheetsConfig;
  try {
    config = JSON.parse(credentials);
  } catch (error) {
    throw new Error('Failed to parse GOOGLE_SHEETS_CREDENTIALS JSON');
  }

  const auth = new google.auth.GoogleAuth({
    credentials: config,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  sheetsClient = google.sheets({ version: 'v4', auth });
  return sheetsClient;
}

export interface ApplicationFormData {
  companyName: string;
  yourName: string;
  website: string;
  email: string;
  country: string;
  category: string;
  productDescription: string;
  goals: string;
}

export async function appendToGoogleSheet(data: ApplicationFormData) {
  const sheetId = process.env.SHEET_ID;
  if (!sheetId) {
    throw new Error('SHEET_ID environment variable is not set');
  }

  const sheets = getGoogleSheetsClient();
  
  const values = [
    [
      new Date().toISOString(),
      data.companyName,
      data.yourName,
      data.website,
      data.email,
      data.country,
      data.category,
      data.productDescription,
      data.goals,
    ],
  ];

  try {
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'Sheet1!A:I',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values,
      },
    });

    return {
      success: true,
      updatedRange: response.data.updates?.updatedRange,
    };
  } catch (error) {
    console.error('Error appending to Google Sheets:', error);
    throw new Error('Failed to submit application to Google Sheets');
  }
}

