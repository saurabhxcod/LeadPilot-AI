<<<<<<< HEAD
   # WhatsApp Cloud API (Meta) Setup Guide

   This guide explains how to set up the Meta WhatsApp Cloud API and webhooks for **LeadPilot AI** to send real template messages and process customer replies.

   ---

   ## Step 1: Create a Meta Developer Account

   1. Go to [Meta for Developers Portal](https://developers.facebook.com/).
   2. Log in with your Facebook account and register as a developer.
   3. Click **My Apps** in the top-right corner and select **Create App**.
   4. Choose **Other** as the app category, click Next, and select **Business** as the app type.
   5. Name your app (e.g., `LeadPilot AI CRM`), link it to your Facebook Business Manager Account, and click **Create App**.

   ---
   
   ## Step 2: Add WhatsApp to Your App

   1. On your App Dashboard, scroll down to the "Add products to your app" section.
   2. Locate **WhatsApp** and click **Set Up**.
   3. Accept the Meta Terms and Conditions.
   4. Once completed, your app will automatically generate a **Temporary Access Token** and a test WhatsApp phone number.

   ---

   ## Step 3: Get API Credentials

   1. On the left navigation pane under the WhatsApp menu, select **API Setup**.
   2. Locate and copy the following parameters:
      - **Phone Number ID**: A unique number identifying your sending line (e.g., `1095555554321`).
      - **Temporary Access Token**: Copy this token (Note: Temporary tokens expire in 24 hours. For production deployment, you will need to create a System User Permanent Token in your Facebook Business Manager).
      - **WhatsApp Business Account ID**: (Useful for template registration).

   ---

   ## Step 4: Configure CRM Environment Variables

   1. Open your CRM's `backend/.env` file.
   2. Configure the following variables using your copied values:

   ```env
   # Disable simulation mode to route messages through actual Meta servers
   WHATSAPP_SIMULATION_MODE=false

   # Paste the Phone Number ID and Access Token from Meta Portal
   WHATSAPP_PHONE_NUMBER_ID="your_copied_phone_number_id"
   WHATSAPP_ACCESS_TOKEN="your_copied_access_token_here"

   # A custom security string you choose to verify webhooks (default is leadpilot_verify_token)
   WHATSAPP_VERIFY_TOKEN="leadpilot_verify_token"
   ```

   ---

   ## Step 5: Configure Incoming Message Webhooks

   To receive live customer replies and message delivery statuses in real-time, you must set up a public webhook link.

   1. **Deploy your backend**: Meta requires a public `https://` endpoint to send webhook notifications. Deploy your FastAPI backend to a service like Railway/Render (or use a tool like `ngrok` for local testing, e.g., `ngrok http 8000`).
   2. **Set Webhook in Meta Console**:
      - Go to **WhatsApp > Configuration** in your Meta App Sidebar.
      - Under **Webhook**, click **Edit**.
      - **Callback URL**: Enter `https://your-deployed-domain.com/api/v1/whatsapp/webhook`
      - **Verify Token**: Enter your verify token (e.g., `leadpilot_verify_token` matching your `.env`).
      - Click **Verify and Save**.
   3. **Subscribe to Fields**:
      - In the Webhook Configuration dashboard under "Webhook fields", locate the **messages** field.
      - Click **Subscribe** (this notifies your backend when leads reply or when message delivery receipts update).

   ---

   ## Step 6: Create WhatsApp Message Templates

   WhatsApp only permits business-initiated messages using pre-approved templates.

   1. In the Meta API Setup panel, click the **WhatsApp Manager** link (or go to WhatsApp Manager > Account tools > Message templates).
   2. Click **Create Template**, specify a Category (e.g., Marketing or Utility), and choose a name (e.g., `introduction_welcome`).
   3. Add body text (use `{{1}}` for placeholders like customer name).
   4. Submit the template for approval (Meta usually approves templates within a few minutes).
   5. Once approved, match your template name inside the CRM's template panel to send it!
=======
# WhatsApp Cloud API (Meta) Setup Guide

This guide explains how to set up the Meta WhatsApp Cloud API and webhooks for **LeadPilot AI** to send real template messages and process customer replies.

---

## Step 1: Create a Meta Developer Account

1. Go to [Meta for Developers Portal](https://developers.facebook.com/).
2. Log in with your Facebook account and register as a developer.
3. Click **My Apps** in the top-right corner and select **Create App**.
4. Choose **Other** as the app category, click Next, and select **Business** as the app type.
5. Name your app (e.g., `LeadPilot AI CRM`), link it to your Facebook Business Manager Account, and click **Create App**.

---

## Step 2: Add WhatsApp to Your App

1. On your App Dashboard, scroll down to the "Add products to your app" section.
2. Locate **WhatsApp** and click **Set Up**.
3. Accept the Meta Terms and Conditions.
4. Once completed, your app will automatically generate a **Temporary Access Token** and a test WhatsApp phone number.

---

## Step 3: Get API Credentials

1. On the left navigation pane under the WhatsApp menu, select **API Setup**.
2. Locate and copy the following parameters:
   - **Phone Number ID**: A unique number identifying your sending line (e.g., `1095555554321`).
   - **Temporary Access Token**: Copy this token (Note: Temporary tokens expire in 24 hours. For production deployment, you will need to create a System User Permanent Token in your Facebook Business Manager).
   - **WhatsApp Business Account ID**: (Useful for template registration).

---

## Step 4: Configure CRM Environment Variables

1. Open your CRM's `backend/.env` file.
2. Configure the following variables using your copied values:

```env
# Disable simulation mode to route messages through actual Meta servers
WHATSAPP_SIMULATION_MODE=false

# Paste the Phone Number ID and Access Token from Meta Portal
WHATSAPP_PHONE_NUMBER_ID="your_copied_phone_number_id"
WHATSAPP_ACCESS_TOKEN="your_copied_access_token_here"

# A custom security string you choose to verify webhooks (default is leadpilot_verify_token)
WHATSAPP_VERIFY_TOKEN="leadpilot_verify_token"
```

---

## Step 5: Configure Incoming Message Webhooks

To receive live customer replies and message delivery statuses in real-time, you must set up a public webhook link.

1. **Deploy your backend**: Meta requires a public `https://` endpoint to send webhook notifications. Deploy your FastAPI backend to a service like Railway/Render (or use a tool like `ngrok` for local testing, e.g., `ngrok http 8000`).
2. **Set Webhook in Meta Console**:
   - Go to **WhatsApp > Configuration** in your Meta App Sidebar.
   - Under **Webhook**, click **Edit**.
   - **Callback URL**: Enter `https://your-deployed-domain.com/api/v1/whatsapp/webhook`
   - **Verify Token**: Enter your verify token (e.g., `leadpilot_verify_token` matching your `.env`).
   - Click **Verify and Save**.
3. **Subscribe to Fields**:
   - In the Webhook Configuration dashboard under "Webhook fields", locate the **messages** field.
   - Click **Subscribe** (this notifies your backend when leads reply or when message delivery receipts update).

---

## Step 6: Create WhatsApp Message Templates

WhatsApp only permits business-initiated messages using pre-approved templates.

1. In the Meta API Setup panel, click the **WhatsApp Manager** link (or go to WhatsApp Manager > Account tools > Message templates).
2. Click **Create Template**, specify a Category (e.g., Marketing or Utility), and choose a name (e.g., `introduction_welcome`).
3. Add body text (use `{{1}}` for placeholders like customer name).
4. Submit the template for approval (Meta usually approves templates within a few minutes).
5. Once approved, match your template name inside the CRM's template panel to send it!
>>>>>>> origin/main
