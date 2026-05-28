import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ success: false, message: 'Missing required fields.' }, { status: 400 });
    }

    // Process the contact form submission (e.g., send an email, save to database, etc.)
    // For now, just return success
    return NextResponse.json({ success: true, message: 'Message sent successfully.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Invalid request.' }, { status: 400 });
  }
}
