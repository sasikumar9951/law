// Simple Twilio WhatsApp test script.
// Usage (POSIX or PowerShell):
// TWILIO_ACCOUNT_SID=ACxxx TWILIO_AUTH_TOKEN=yyy node tools/test-twilio.js +919999999999 "Hello from test"
// Or set env vars in your shell beforehand.

const twilio = require('twilio');

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node tools/test-twilio.js <toPhoneWithCountryCode> "message body"');
  process.exit(1);
}

const to = args[0];
const body = args[1];

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const from = process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886';

if (!accountSid || !authToken) {
  console.error('TWILIO_ACCOUNT_SID or TWILIO_AUTH_TOKEN not set in env');
  process.exit(2);
}

(async () => {
  try {
    const client = twilio(accountSid, authToken);
    console.log('Using Twilio SID preview:', accountSid ? `${accountSid.slice(0,4)}...${accountSid.slice(-4)}` : '(none)');
    console.log('Sending message from', from, 'to', `whatsapp:+${to.replace(/\D/g,'')}`);
    const msg = await client.messages.create({
      from,
      to: to.startsWith('+') || to.startsWith('whatsapp:') ? to : `whatsapp:+${to.replace(/\D/g,'')}`,
      body,
    });
    console.log('Message queued:', msg.sid);
  } catch (err) {
    console.error('Send error:', err);
    if (err.status) console.error('Status:', err.status);
    if (err.code) console.error('Code:', err.code);
    if (err.moreInfo) console.error('More:', err.moreInfo);
    process.exit(3);
  }
})();
