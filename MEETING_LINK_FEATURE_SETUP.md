# Meeting Link Generation & WhatsApp Notification Setup

## Current Status

✅ **FEATURE IS ALREADY IMPLEMENTED** with the following capabilities:

- Generate meeting links with start/end times
- Send meeting links to Customer separately with custom message
- Send meeting links to Lawyer separately with custom message
- WhatsApp notifications via Twilio

## API Keys Required

### 1. **Twilio API Keys** (For WhatsApp Messaging)

You need the following environment variables in your `.env.local`:

```env
TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886  # Twilio's default sandbox number or your registered number
```

**How to get these:**

1. Go to https://www.twilio.com/console
2. Sign up or log in
3. Copy your Account SID and Auth Token
4. Enable WhatsApp in Twilio (Settings > WhatsApp)
5. Use the provided WhatsApp number or register your own business number

### 2. **Daily.co API Keys** (For Meeting Link Generation)

You need the following environment variable:

```env
DAILY_API_KEY=your_daily_api_key_here
```

**How to get this:**

1. Go to https://www.daily.co/
2. Sign up or log in
3. Go to Dashboard > Developers > API Keys
4. Copy your API key

## Current Implementation Details

### Components & Files

#### **Frontend Component:**

- File: `src/components/admin/meeting-modal.tsx`
- Features:
  - Meeting name generation with sanitization
  - Auto-calculation of start/end times and duration
  - Meeting link generation button
  - Custom message textarea for Customer
  - Custom message textarea for Lawyer
  - Separate send buttons for each participant
  - Default fallback messages if no custom message provided

#### **Backend API:**

- File: `src/app/api/admin/cases/[id]/send-meeting-whatsapp/route.ts`
- Features:
  - Sends WhatsApp messages via Twilio
  - Supports selective sending (customer only, lawyer only, or both)
  - Handles phone number formatting (E.164 format)
  - Error handling and retry logic

#### **Meeting Link Generation:**

- File: `src/lib/meeting/actions.ts` or similar
- Uses Daily.co API to generate unique meeting links

## UI Features Available in Meeting Modal

### Send Meeting Link Section (After Link is Generated):

1. **"Send Meeting Link to Participants"** button (toggles send options)
2. **Custom Message for Customer** (textarea)
3. **"📱 Send to Customer"** button (blue)
4. **Custom Message for Lawyer** (textarea) - Only shows if lawyer phone exists
5. **"⚖️ Send to Lawyer"** button (purple)
6. **Close** button to dismiss the send options

## Setup Instructions

### Step 1: Add Environment Variables

Create or update your `.env.local` file:

```env
# Twilio Configuration
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886

# Daily.co Configuration
DAILY_API_KEY=your_daily_api_key_here

# Your app URL (for meeting links)
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Step 2: Install Twilio Package (if not already installed)

```bash
npm install twilio
```

### Step 3: Test the Feature

1. Go to Admin Dashboard > Cases
2. Select a case or create a new one
3. Click "Add Meeting"
4. Fill in meeting details (name, start time, end time, duration)
5. Click "Generate Meeting Link"
6. Click "Send Meeting Link to Participants"
7. Enter custom messages (optional) or use defaults
8. Click "📱 Send to Customer" or "⚖️ Send to Lawyer"

## Message Format

### Default Customer Message:

```
Hi [Customer Name], your meeting link is ready. 🔗 Link: [Meeting Link]. Scheduled for [Date/Time].
```

### Default Lawyer Message:

```
Hi [Lawyer Name], meeting link for case [Case ID]. 🔗 Link: [Meeting Link]. Scheduled for [Date/Time].
```

### Custom Messages:

Users can override defaults by providing their own custom message in the textarea fields.

## Features Added to Meeting Modal:

1. **customMessageCustomer** state - Stores custom message for customer
2. **customMessageLawyer** state - Stores custom message for lawyer
3. **isSendingToCustomer** state - Loading state for customer send
4. **isSendingToLawyer** state - Loading state for lawyer send
5. **showSendOptions** state - Toggle to show/hide send options
6. **sendMeetingLinkToCustomer()** function - Handles customer notification
7. **sendMeetingLinkToLawyer()** function - Handles lawyer notification

## Error Handling

- If Twilio credentials are missing, the API returns a 500 error with details
- If phone numbers are invalid, WhatsApp formatting handles it automatically
- Separate error messages for customer and lawyer sends
- Toast notifications for success/failure feedback

## Security Considerations

1. **API Keys** - Store in `.env.local` (never commit to git)
2. **Phone Numbers** - Are formatted to E.164 before sending to Twilio
3. **Message Content** - User-provided messages should be validated on backend
4. **Rate Limiting** - Consider adding rate limiting to prevent abuse

## Troubleshooting

### WhatsApp Messages Not Sending:

1. Verify Twilio credentials in `.env.local`
2. Check Twilio WhatsApp sandbox status (messages only work with approved numbers in production)
3. Verify phone numbers are in correct format with country code
4. Check Twilio console for error logs

### Meeting Links Not Generating:

1. Verify Daily.co API key is correct
2. Check that start time, end time, and duration are all provided
3. Verify meeting name is not empty

### Custom Messages Not Working:

1. Ensure message content is not empty or whitespace only
2. Check that textarea is properly updated with onChange event
3. Verify sendToCustomerOnly/sendToLawyerOnly flags in API request

## Future Improvements

1. **Email Notifications** - Add email option alongside WhatsApp
2. **Template Messages** - Use Twilio approved templates for production
3. **Bulk Send** - Send to multiple recipients in batch
4. **Message History** - Log all sent messages for audit trail
5. **SMS Fallback** - Use SMS if WhatsApp fails
6. **Calendar Integration** - Auto-add to Google Calendar/Outlook
7. **Remind** - Auto-send reminders before meeting
