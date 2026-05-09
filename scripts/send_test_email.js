/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

// Load .env into process.env (simple parser)
const envPath = path.resolve(__dirname, '../.env');
if (fs.existsSync(envPath)) {
  const env = fs.readFileSync(envPath, 'utf8');
  env.split(/\r?\n/).forEach(line => {
    const m = line.match(/^\s*([^#=\s]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(.*))\s*$/);
    if (m) {
      const key = m[1];
      const val = m[2] ?? m[3] ?? m[4] ?? '';
      if (!process.env[key]) process.env[key] = val;
    }
  });
}

(async () => {
  try {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY not found in .env');
    }
    const { Resend } = await import('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    const to = process.argv[2] || 'utkarshpandey.up.2004@gmail.com';
    const from = process.env.RESEND_FROM || process.env.EMAIL_FROM || 'Grolix Media <no-reply@grolixmedia.com>';

    console.log('Sending test email to', to, 'from', from);
    const resp = await resend.emails.send({
      from,
      to,
      subject: 'Test Email from Grolix Media (Resend)',
      html: `<p>This is a test message sent from your local Grolix Media app at ${new Date().toISOString()}.</p>`,
    });

    console.log('Resend response:', resp);
    console.log('Test email sent successfully.');
  } catch (err) {
    console.error('Failed to send test email:', err);
    process.exitCode = 1;
  }
})();
