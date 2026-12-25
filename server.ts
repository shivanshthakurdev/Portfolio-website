import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.set('trust proxy', true);
app.use(express.json({limit: '32kb'}));

// Simple in-memory rate limiter for contact submissions (per IP)
const rateBuckets = new Map<string, {count: number; resetAt: number}>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(ip, {count: 1, resetAt: now + RATE_WINDOW_MS});
    return false;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  existing.count += 1;
  return false;
}

function getDeliveryConfig() {
  const resendKey = process.env.RESEND_API_KEY?.trim() || '';
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || '';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'onboarding@resend.dev';
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim() || '';

  if (resendKey && toEmail) {
    return {configured: true, method: 'resend' as const, resendKey, toEmail, fromEmail, webhookUrl: ''};
  }
  if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
    return {configured: true, method: 'webhook' as const, resendKey: '', toEmail: '', fromEmail: '', webhookUrl};
  }
  return {configured: false, method: null, resendKey: '', toEmail: '', fromEmail: '', webhookUrl: ''};
}

function isSafeWebhookUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLen);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.get('/api/contact/status', (_req, res) => {
  const cfg = getDeliveryConfig();
  res.json({configured: cfg.configured, method: cfg.method});
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Too many requests. Please wait a few minutes and try again.',
    });
    return;
  }

  const body = req.body as Record<string, unknown> | null;
  if (!body || typeof body !== 'object') {
    res.status(400).json({error: 'Invalid request body.'});
    return;
  }

  const fullName = cleanText(body.fullName, 120);
  const email = cleanText(body.email, 160);
  const projectType = cleanText(body.projectType, 100);
  const budget = cleanText(body.budget, 80);
  const description = cleanText(body.description, 3000);

  if (fullName.length < 2) {
    res.status(400).json({error: 'Please enter your full name.'});
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({error: 'Please enter a valid email address.'});
    return;
  }
  if (!projectType) {
    res.status(400).json({error: 'Please select a project type.'});
    return;
  }
  if (description.length < 10) {
    res.status(400).json({
      error: 'Please share a brief project description (at least 10 characters).',
    });
    return;
  }

  const cfg = getDeliveryConfig();
  if (!cfg.configured) {
    res.status(503).json({
      configured: false,
      error:
        'Message delivery is not yet connected on the server. Configure RESEND_API_KEY and CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) in environment settings, or reach out directly through LinkedIn, Instagram, or GitHub.',
    });
    return;
  }

  try {
    if (cfg.method === 'resend') {
      const textBody = [
        `New Portfolio Inquiry`,
        `---------------------`,
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Project Type: ${projectType}`,
        budget ? `Budget: ${budget}` : null,
        ``,
        `Project Description:`,
        description,
      ]
        .filter((line): line is string => line !== null)
        .join('\n');

      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cfg.resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: cfg.fromEmail,
          to: [cfg.toEmail],
          reply_to: email,
          subject: `Portfolio Inquiry: ${projectType} — ${fullName}`,
          text: textBody,
        }),
      });

      if (!upstream.ok) {
        res.status(502).json({
          error: 'Could not deliver the message via the email provider. Please try again later or reach out on social media.',
        });
        return;
      }

      res.status(200).json({sent: true});
      return;
    }

    if (cfg.method === 'webhook') {
      const upstream = await fetch(cfg.webhookUrl, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          source: 'shivansh-portfolio',
          submittedAt: new Date().toISOString(),
          fullName,
          email,
          projectType,
          budget: budget || null,
          description,
        }),
      });

      if (!upstream.ok) {
        res.status(502).json({
          error: 'Could not deliver the message to the configured webhook endpoint.',
        });
        return;
      }

      res.status(200).json({sent: true});
      return;
    }

    res.status(503).json({
      configured: false,
      error: 'Message delivery is not yet connected on the server.',
    });
  } catch {
    res.status(502).json({
      error: 'A network error occurred while sending your message. Please try again shortly.',
    });
  }
});

async function startServer() {
  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
