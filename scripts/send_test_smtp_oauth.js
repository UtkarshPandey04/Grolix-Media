#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const { google } = require('googleapis');

// Load .env (simple parser)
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

async function main() {
  try {
    const host = process.env.EMAIL_HOST || 'smtp.gmail.com';
    const port = parseInt(process.env.EMAIL_PORT || '465');
    const secure = process.env.EMAIL_PORT === '465';
    const user = process.env.EMAIL_USER;
    const from = process.env.EMAIL_FROM || `Grolix Media <${user}>`;
    const to = process.argv[2] || 'utkarshpandey.up.2004@gmail.com';

    // Prefer OAuth2 if refresh token present
    const clientId = process.env.EMAIL_OAUTH_CLIENT_ID;
    const clientSecret = process.env.EMAIL_OAUTH_CLIENT_SECRET;
    const refreshToken = (process.env.EMAIL_OAUTH_REFRESH_TOKEN || '').replace(/^"|"$/g, '');

    let transporter;

    if (clientId && clientSecret && refreshToken && user) {
      console.log('Using OAuth2 for SMTP');
      const oAuth2Client = new google.auth.OAuth2(clientId, clientSecret);
      oAuth2Client.setCredentials({ refresh_token: refreshToken });
      const accessTokenObj = await oAuth2Client.getAccessToken();
      const accessToken = accessTokenObj?.token;

      transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          type: 'OAuth2',
          user,
          clientId,
          clientSecret,
          refreshToken,
          accessToken,
        },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 10000,
      });
    } else if (process.env.EMAIL_PASS) {
      console.log('Using password auth for SMTP');
      transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass: process.env.EMAIL_PASS },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 10000,
      });
    } else {
      throw new Error('No SMTP credentials found in .env (EMAIL_OAUTH_* or EMAIL_PASS)');
    }

    console.log(`Sending test email from ${user} to ${to} via ${host}:${port}`);
    const res = await transporter.sendMail({
      from,
      to,
      subject: 'Grolix Media SMTP OAuth2 test',
      html: `<p>Test sent at ${new Date().toISOString()}</p>`,
    });
    console.log('Send result:', res);
    process.exit(0);
  } catch (err) {
    console.error('SMTP OAuth2 test failed:', err);
    process.exit(1);
  }
}

main();
