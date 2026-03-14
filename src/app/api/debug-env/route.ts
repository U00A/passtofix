import { NextResponse } from 'next/server';

export async function GET() {
  const envVars = {
    NEXT_PUBLIC_COMETCHAT_APP_ID: process.env.NEXT_PUBLIC_COMETCHAT_APP_ID ? 'Present (len: ' + process.env.NEXT_PUBLIC_COMETCHAT_APP_ID.length + ')' : 'Missing',
    NEXT_PUBLIC_COMETCHAT_REGION: process.env.NEXT_PUBLIC_COMETCHAT_REGION ? 'Present (' + process.env.NEXT_PUBLIC_COMETCHAT_REGION + ')' : 'Missing',
    NEXT_PUBLIC_COMETCHAT_AUTH_KEY: process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY ? 'Present (redacted: ' + process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY.substring(0, 4) + '...)' : 'Missing',
    NODE_ENV: process.env.NODE_ENV,
  };

  return NextResponse.json(envVars);
}
