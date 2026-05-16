# Google Sheets API Integration Guide

This guide explains how to set up the two-way Google Sheets synchronization for **LeadPilot AI**.

---

## Step 1: Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Click on the project dropdown in the top-left and select **New Project**.
3. Name your project (e.g., `LeadPilot AI CRM`) and click **Create**.

---

## Step 2: Enable the Google Sheets API

1. In the Google Cloud Console, search bar at the top, search for **Google Sheets API**.
2. Select **Google Sheets API** from the results.
3. Click the **Enable** button.

---

## Step 3: Create a Service Account and Generate a JSON Key

1. Go to **APIs & Services > Credentials** from the left navigation drawer.
2. Click **+ CREATE CREDENTIALS** at the top and select **Service account**.
3. Fill in the service account details:
   - **Service account name**: `leadpilot-sheets-sync`
   - **Service account ID**: (automatically generated)
4. Click **CREATE AND CONTINUE**, then click **DONE** (no roles are required for sheets-only operations).
5. In the **Service Accounts** list, click on the email address of the account you just created.
6. Switch to the **Keys** tab at the top.
7. Click **ADD KEY > Create new key**.
8. Choose **JSON** as the key type and click **Create**.
9. A JSON file will automatically download to your computer. Keep this file secure!

---

## Step 4: Share Your Google Sheet

1. Open the Google Sheet you want to sync with the CRM.
2. Copy the service account email (e.g., `leadpilot-sheets-sync@your-project-id.iam.gserviceaccount.com`).
3. Click the **Share** button in the top-right corner of the Google Sheet.
4. Paste the service account email, grant it **Editor** permissions, and click **Send** (uncheck "Notify people" to avoid spam).

---

## Step 5: Configure CRM Environment Variables

1. Open the JSON credentials file downloaded in Step 3.
2. Minimize it into a single-line string (removing newlines) or copy the entire JSON object.
3. Open your CRM's `backend/.env` file.
4. Set the following environment variables:

```env
# The ID of the spreadsheet (found in the sheet URL: https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit)
GOOGLE_SHEETS_SPREADSHEET_ID="your_google_sheet_id_here"

# The entire contents of the downloaded credentials JSON file, formatted as a single-line string
GOOGLE_SHEETS_SERVICE_ACCOUNT_INFO='{"type": "service_account", "project_id": "...", "private_key_id": "...", "private_key": "...", ...}'
```

---

## Technical Flow of Sync

```mermaid
sequenceDiagram
    participant CRM as LeadPilot CRM
    participant API as Google Sheets API
    participant Sheet as Google Sheet (Cloud)

    rect rgb(26, 38, 64)
    Note over CRM, Sheet: Two-Way Sync Cycle
    CRM->>API: Authenticate with Service Account JSON
    CRM->>API: Read columns (Name, Phone, Email, City, Interest, Message)
    API->>Sheet: Retrieve grid data
    Sheet-->>CRM: Return rows
    CRM->>CRM: Identify new rows (leads not in CRM database)
    CRM->>CRM: Grade new leads via Gemini AI
    CRM->>CRM: Save to database
    end

    rect rgb(35, 25, 50)
    CRM->>API: Write back AI scores, pipeline status & priorities
    API->>Sheet: Update rows
    end
```
