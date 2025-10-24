# Affitor App - Deployment Guide

This guide will help you deploy the Affitor application to Vercel.

## Prerequisites

1. A Vercel account (sign up at https://vercel.com)
2. Google Cloud service account credentials with Google Sheets API access
3. A Google Sheets spreadsheet ID

## Environment Variables

You need to configure the following environment variables in Vercel:

### Required Variables

1. **GOOGLE_SHEETS_CREDENTIALS**
   - Your Google Cloud service account JSON credentials
   - Format: Single-line JSON string
   - Example: `{"type":"service_account","project_id":"...","private_key":"...","client_email":"...",...}`

2. **SHEET_ID**
   - Your Google Sheets spreadsheet ID
   - Example: `1__DAnHoFDLc7ypXjZIsO2YQjhIJbzTLxmMlvFvjmbtc`
   - You can find this in your Google Sheets URL: `https://docs.google.com/spreadsheets/d/SHEET_ID/edit`

3. **DATABASE_URL**
   - MySQL/TiDB connection string
   - Format: `mysql://user:password@host:port/database`

4. **JWT_SECRET**
   - Secret key for JWT token signing
   - Generate a random string (at least 32 characters)

5. **VITE_APP_TITLE**
   - Application title (default: "Affitor")

6. **VITE_APP_LOGO**
   - URL to your application logo

### Optional Variables (for Manus OAuth)

If you're using Manus OAuth:
- `OAUTH_SERVER_URL`
- `VITE_OAUTH_PORTAL_URL`
- `VITE_APP_ID`
- `OWNER_OPEN_ID`
- `OWNER_NAME`

## Deployment Steps

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from the project directory:
   ```bash
   cd affitor-app
   vercel
   ```

4. Follow the prompts to configure your project

5. Set environment variables:
   ```bash
   vercel env add GOOGLE_SHEETS_CREDENTIALS
   vercel env add SHEET_ID
   vercel env add DATABASE_URL
   vercel env add JWT_SECRET
   vercel env add VITE_APP_TITLE
   vercel env add VITE_APP_LOGO
   ```

6. Redeploy with environment variables:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Go to https://vercel.com/new

3. Import your repository

4. Configure the project:
   - **Framework Preset**: Other
   - **Build Command**: `pnpm build`
   - **Output Directory**: `dist`

5. Add environment variables in the "Environment Variables" section:
   - Add all required variables listed above
   - Make sure to add them for all environments (Production, Preview, Development)

6. Click "Deploy"

## Google Sheets Setup

Your Google Sheets spreadsheet should have the following columns in Sheet1:

| Timestamp | Company Name | Your Name | Website | Email | Country | Category | Product Description | Goals |
|-----------|--------------|-----------|---------|-------|---------|----------|---------------------|-------|

The application will automatically append new rows with form submissions.

## Verifying Deployment

After deployment:

1. Visit your Vercel URL
2. Test the landing page loads correctly
3. Fill in an email and click "Apply Now"
4. Verify you're redirected to the form with the email pre-filled
5. Submit the form
6. Check your Google Sheets to confirm the data was added

## Troubleshooting

### Form submission fails
- Check that `GOOGLE_SHEETS_CREDENTIALS` is properly formatted as a single-line JSON
- Verify the service account has edit access to the spreadsheet
- Check Vercel function logs for detailed error messages

### Email not pre-filling
- Check browser console for localStorage errors
- Verify the URL parameter is being passed correctly

### Build fails
- Ensure all dependencies are installed
- Check that Node.js version is 18 or higher
- Review build logs in Vercel dashboard

## Support

For issues or questions, please refer to the project documentation or contact the development team.

