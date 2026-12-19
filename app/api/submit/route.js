import { google } from "googleapis";
import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

// Basic in-memory throttle: per-instance only, but stops casual flooding.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 3;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many requests, please try again in a minute." },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const data = {
    firstname: clean(body.firstname, 100),
    lastname: clean(body.lastname, 100),
    email: clean(body.email, 200),
    phoneNumber: clean(body.phoneNumber, 30),
    service: clean(body.service, 100),
    message: clean(body.message, 5000),
  };

  if (
    !data.firstname ||
    !data.lastname ||
    !EMAIL_RE.test(data.email) ||
    !PHONE_RE.test(data.phoneNumber) ||
    !data.service ||
    !data.message
  ) {
    return NextResponse.json(
      { message: "Please fill in all fields with valid details." },
      { status: 400 }
    );
  }

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ auth, version: "v4" });

    // Prefix values that a spreadsheet could interpret as formulas.
    const safe = (v) => (/^[=+\-@]/.test(v) ? `'${v}` : v);

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "A1:F1",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            safe(data.firstname),
            safe(data.lastname),
            safe(data.email),
            safe(data.phoneNumber),
            safe(data.service),
            safe(data.message),
          ],
        ],
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong, please try again later." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: "Only POST requests are allowed" },
    { status: 405 }
  );
}
