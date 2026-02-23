# PhonePe Sandbox Setup Checklist

## Quick Setup (5 Minutes)

- [ ] Go to https://merchant.phonepe.com/
- [ ] Click "Sign Up" and register with business details
- [ ] Verify email and phone via OTP
- [ ] Submit KYC documents (PAN, GST, Bank details)
- [ ] Wait for approval (24-48 hours)
- [ ] Log in and navigate to **Settings → API Keys**
- [ ] Copy **Sandbox Client ID** and **Sandbox Client Secret**
- [ ] Paste into `.env.local`:
  ```env
  PHONEPE_CLIENT_ID=<YOUR_SANDBOX_CLIENT_ID>
  PHONEPE_CLIENT_SECRET=<YOUR_SANDBOX_CLIENT_SECRET>
  PHONEPE_ENV=SANDBOX
  ```

## Testing Credentials (for Sandbox)

Use these test mobile credentials on the PhonePe payment page:

### Success Flow:

- **Mobile**: `9999999999`
- **OTP**: `111111`
- **Password**: `111111`

### Failure Flow:

- **Mobile**: `9876543210`
- **OTP**: `111111`
- **Password**: `111111`

## Required Environment Variables

```env
# Merchant Credentials
PHONEPE_CLIENT_ID=<Your Sandbox Client ID>
PHONEPE_CLIENT_SECRET=<Your Sandbox Client Secret>

# Settings
PHONEPE_CLIENT_VERSION=1
PHONEPE_ENV=SANDBOX
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Optional
PHONEPE_WEBHOOK_USERNAME=admin
PHONEPE_WEBHOOK_PASSWORD=your_password
```

## Documents Needed for KYC

- [ ] PAN Card (self/business)
- [ ] GST Certificate (if registered)
- [ ] Business License/Registration
- [ ] Bank Account Details
  - Account Holder Name
  - Account Number
  - IFSC Code
  - Bank Name

## Test Payment Flow

1. Start dev server: `npm run dev`
2. Go to: `http://localhost:3000/services`
3. Select a service
4. Fill customer details:
   - Name: Test
   - Email: test@example.com
   - Phone: `9123456789` (valid Indian format)
5. Click "Proceed to Payment"
6. Use sandbox test credentials above
7. Complete payment

## Files to Check

- ✅ Payment Initiation: `src/app/api/payment/initiate/route.ts`
- ✅ Payment Callback: `src/app/api/payment/callback/route.ts`
- ✅ Payment Status: `src/app/api/payment/status/route.ts`
- ✅ Payment Form: `src/app/(non-auth)/services/[categoryName]/[serviceName]/payment/payment-form.tsx`

## Common Test Scenarios

| Scenario | Phone      | OTP    | Password | Result             |
| -------- | ---------- | ------ | -------- | ------------------ |
| Success  | 9999999999 | 111111 | 111111   | ✅ Payment Success |
| Failure  | 9876543210 | 111111 | 111111   | ❌ Payment Failed  |
| Declined | 9111111111 | 111111 | 111111   | ❌ Card Declined   |

## Support

- **PhonePe Docs**: https://developer.phonepe.com/
- **Merchant Portal**: https://merchant.phonepe.com/
- **Support**: merchant-support@phonepe.com

## Production Migration

When ready to go live:

1. Get production credentials from PhonePe
2. Update `PHONEPE_ENV=PRODUCTION`
3. Update `PHONEPE_CLIENT_ID` and `PHONEPE_CLIENT_SECRET`
4. Update `NEXT_PUBLIC_BASE_URL` to production domain
5. Deploy to production
6. Test with real transactions
