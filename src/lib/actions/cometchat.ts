'use server';

export async function getCometChatConfig() {
  return {
    appId: process.env.NEXT_PUBLIC_COMETCHAT_APP_ID || '',
    region: process.env.NEXT_PUBLIC_COMETCHAT_REGION || '',
    authKey: process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY || '',
  };
}
