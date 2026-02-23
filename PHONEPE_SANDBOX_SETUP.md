# PhonePe Sandbox Account Setup Guide

## Step-by-Step Sandbox Account Creation

### Step 1: Register on PhonePe Business Portal

1. Visit **https://merchant.phonepe.com/** (or **https://business.phonepe.com/**)
2. Click **"Sign Up"** or **"Register Here"**
3. Fill in the registration form:
   - **Business Name**: Your organization name
   - **Email**: Your business email
   - **Phone**: Registered business phone number
   - **Address**: Complete business address
   - **Business Type**: Select appropriate category (e.g., Legal Services, Professional Services)

4. Verify your email and phone number through OTP

### Step 2: Complete KYC (Know Your Customer) Documents

After initial registration, you'll need to submit:

- **Pan Card** (PAN number of business or proprietor)
- **Business Registration/License** (if applicable)
- **GST Certificate** (if registered for GST)
- **Bank Account Details** (for settlements):
  - Account holder name
  - IFSC code
  - Account number
  - Bank name
  - Branch name

**Note**: PhonePe requires document verification. This typically takes 24-48 hours.

### Step 3: Access Sandbox Credentials

Once your account is verified:

1. Log in to **https://merchant.phonepe.com/**
2. Go to **Settings** → **API Keys** or **Integration Settings**
3. You should see two environment tabs:
   - **SANDBOX** (for testing)
   - **PRODUCTION** (for live transactions)

4. In the **SANDBOX** tab, you'll find:
   - **Client ID** (Merchant ID)
   - **Client Secret** (API Key/Secret)

5. Copy these credentials

### Step 4: Add Your Redirect URLs

In the merchant portal:

1. Go to **Settings** → **Redirect URLs** or **Webhook Configuration**
2. Add your callback/redirect URLs:
   - **Development**: `http://localhost:3000/api/payment/callback`
   - **Staging**: `https://<your-staging-domain>/api/payment/callback`
   - **Production**: `https://<your-domain>/api/payment/callback`

3. Save the configuration

### Step 5: Configure Environment Variables

Add the following to your `.env.local` file:

```env
# PhonePe Configuration - SANDBOX
PHONEPE_CLIENT_ID=YOUR_SANDBOX_CLIENT_ID
PHONEPE_CLIENT_SECRET=YOUR_SANDBOX_CLIENT_SECRET
PHONEPE_CLIENT_VERSION=1
PHONEPE_ENV=SANDBOX

# For Production (later)
# PHONEPE_ENV=PRODUCTION
# PHONEPE_CLIENT_ID=YOUR_PRODUCTION_CLIENT_ID
# PHONEPE_CLIENT_SECRET=YOUR_PRODUCTION_CLIENT_SECRET

# Optional: Webhook authentication
PHONEPE_WEBHOOK_USERNAME=your_webhook_username
PHONEPE_WEBHOOK_PASSWORD=your_webhook_password

# Your application base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Step 6: Install PhonePe SDK (if not already installed)

```bash
npm i https://phonepe.mycloudrepo.io/public/repositories/phonepe-pg-sdk-node/releases/v2/phonepe-pg-sdk-node.tgz
```

**Note**: If the above URL is blocked in your environment, you may need to:

- Use a proxy
- Download and mirror the package
- Contact PhonePe support for an alternative distribution method

## Testing the Integration Locally

### 1. Verify Environment Variables

Check your `.env.local` has all required variables:

```bash
grep PHONEPE .env.local
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Test Payment Flow

#### Via API (using curl or Postman):

```bash
curl -X POST http://localhost:3000/api/payment/initiate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": "service-id-123",
    "selectedPriceIds": ["price-id-123"],
    "customerInfo": {
      "name": "Test Customer",
      "email": "test@example.com",
      "phone": "9123456789"
    },
    "caseId": "case-id-123"
  }'
```

#### Via UI:

1. Go to: `http://localhost:3000/services`
2. Select a service
3. Choose pricing option
4. Fill in customer details:
   - **Name**: Test Name
   - **Email**: test@example.com
   - **Phone**: 9123456789 (valid Indian mobile format)
5. Click **"Proceed to Payment"**
6. You'll be redirected to PhonePe payment page

### 4. PhonePe Sandbox Payment Testing

On the PhonePe payment page, use these **test credentials**:

**Success Flow:**

- **Mobile Number**: 9999999999
- **OTP**: 111111
- **Password**: 111111

**Failure Flow:**

- **Mobile Number**: 9876543210
- **OTP**: 111111
- **Password**: 111111

**Note**: These are sandbox test numbers provided by PhonePe. Actual credentials won't work in sandbox.

## Sandbox vs Production Differences

| Feature             | Sandbox                      | Production                      |
| ------------------- | ---------------------------- | ------------------------------- |
| **Credentials**     | Use sandbox client ID/secret | Use production client ID/secret |
| **Environment**     | `PHONEPE_ENV=SANDBOX`        | `PHONEPE_ENV=PRODUCTION`        |
| **Real Money**      | No real transactions         | Real money transactions         |
| **Payment Testing** | Use test numbers             | Actual customer payments        |
| **Settlement**      | No settlement                | Daily settlement to bank        |
| **Fees**            | No charges                   | Standard merchant fees apply    |
| **SSL**             | Optional                     | Required (HTTPS)                |

## Environment Variables Reference

### Required Variables:

```env
# Merchant Credentials (from PhonePe Portal)
PHONEPE_CLIENT_ID=<Your Sandbox Client ID>
PHONEPE_CLIENT_SECRET=<Your Sandbox Client Secret>
PHONEPE_CLIENT_VERSION=1                    # Usually 1
PHONEPE_ENV=SANDBOX                          # or PRODUCTION

# Application URLs
NEXT_PUBLIC_BASE_URL=http://localhost:3000   # Dev
# For staging: https://your-staging-domain
# For production: https://your-domain

# Database (if using payment storage)
DATABASE_URL=<Your PostgreSQL URL>

# Optional: Webhook Security
PHONEPE_WEBHOOK_USERNAME=admin
PHONEPE_WEBHOOK_PASSWORD=secure_password_here
```

## Common Issues & Solutions

### 1. "Invalid Client ID/Secret" Error

**Solution:**

- Verify you're using SANDBOX credentials (not production)
- Check spelling/spaces in `.env.local`
- Restart dev server after updating `.env`

### 2. "SDK Installation Failed"

**Solution:**

```bash
# Try clearing npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
npm i https://phonepe.mycloudrepo.io/public/repositories/phonepe-pg-sdk-node/releases/v2/phonepe-pg-sdk-node.tgz
```

### 3. "Redirect URL Mismatch" Error

**Solution:**

- Ensure callback URL in code matches configured URL in merchant portal
- For localhost: `http://localhost:3000/api/payment/callback`
- For staging: `https://<your-domain>/api/payment/callback`

### 4. "Invalid Phone Format" Error

**Solution:**

- Use valid Indian mobile number format: 10 digits starting with 6-9
- Example: `9123456789` ✓ (Valid)
- Example: `912345678` ✗ (Invalid - only 9 digits)
- Example: `+919123456789` ✗ (Invalid - has country code in API)

### 5. Payment Page Not Loading

**Solution:**

- Check browser console for CORS errors
- Verify `NEXT_PUBLIC_BASE_URL` is set correctly
- Check that redirect URL is configured in PhonePe portal

## File Locations in Your Project

- **Initiate Payment**: `src/app/api/payment/initiate/route.ts`
- **Handle Callback**: `src/app/api/payment/callback/route.ts`
- **Check Status**: `src/app/api/payment/status/route.ts`
- **PhonePe Service**: `src/lib/phonepe/` (likely)
- **Payment Form UI**: `src/app/(non-auth)/services/[categoryName]/[serviceName]/payment/payment-form.tsx`

## Migration from Sandbox to Production

When ready to go live:

1. **Get Production Credentials**:
   - Submit your staging URL and payment details to PhonePe
   - They will provide production client ID and secret

2. **Update Environment Variables**:

   ```env
   PHONEPE_ENV=PRODUCTION
   PHONEPE_CLIENT_ID=<Production Client ID>
   PHONEPE_CLIENT_SECRET=<Production Client Secret>
   NEXT_PUBLIC_BASE_URL=https://yourdomain.com
   ```

3. **Update Redirect URLs** in PhonePe portal to production domain

4. **SSL Certificate**: Ensure HTTPS is configured

5. **Testing**: Perform full end-to-end test with small transaction

6. **Deploy**: Deploy changes to production

## Support & Resources

- **PhonePe Developer Docs**: https://developer.phonepe.com/
- **Merchant Portal**: https://merchant.phonepe.com/
- **Status Page**: https://status.phonepe.com/
- **Support Email**: merchant-support@phonepe.com
- **SDK Documentation**: See `phonepe.md` in project root

## Next Steps

1. ✅ Create PhonePe merchant account
2. ✅ Verify KYC documents
3. ✅ Get sandbox credentials
4. ✅ Add credentials to `.env.local`
5. ✅ Test payment flow locally
6. ✅ Deploy to staging environment
7. ✅ Test with actual staging URL
8. ✅ Submit staging URL to PhonePe for verification
9. ✅ Receive production credentials
10. ✅ Go live with production credentials
