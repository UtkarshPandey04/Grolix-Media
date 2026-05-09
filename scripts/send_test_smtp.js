/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

// Load .env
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
    const host = process.env.EMAIL_HOST;
    const port = parseInt(process.env.EMAIL_PORT || '465');
    const secure = process.env.EMAIL_PORT === '465';
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const from = process.env.EMAIL_FROM || `Grolix Media <${user}>`;
    const to = process.argv[2] || 'utkarshpandey.up.2004@gmail.com';

    if (!host || !user || !pass) {
      throw new Error('Missing SMTP configuration in .env');
    }

    console.log('Connecting to SMTP', host, port, 'as', user);
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass }, connectionTimeout:5000, greetingTimeout:5000, socketTimeout:10000 });

    const info = await transporter.sendMail({ from, to, subject: 'SMTP Test from Grolix Media', html: `<p>This is a test email sent at ${new Date().toISOString()}</p>` });
    console.log('SMTP send result:', info);
  } catch (err) {
    console.error('SMTP send failed:', err);
    process.exitCode = 1;
  }
})();
