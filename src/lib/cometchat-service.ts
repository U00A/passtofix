import { CometChat } from '@cometchat/chat-sdk-javascript';

const appID = process.env.NEXT_PUBLIC_COMETCHAT_APP_ID || '';
const region = process.env.NEXT_PUBLIC_COMETCHAT_REGION || '';
const authKey = process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY || '';

let isInitialized = false;

export const getIsCometChatInitialized = () => isInitialized;

export const initCometChat = async () => {
  if (isInitialized) return true;
  
  if (!appID || !region) {
    console.warn('[CometChat] Cannot initialize: APP_ID or REGION is missing from environment variables.');
    return false;
  }

  const appSetting = new CometChat.AppSettingsBuilder()
    .subscribePresenceForAllUsers()
    .setRegion(region)
    .autoEstablishSocketConnection(true)
    .build();

  try {
    await CometChat.init(appID, appSetting);
    isInitialized = true;
    console.log('[CometChat] Initialized successfully');
    return true;
  } catch (error) {
    console.error('[CometChat] Initialization failed', error);
    return false;
  }
};

export const syncCometChatUser = async (uid: string, name: string, avatarUrl?: string) => {
  if (!isInitialized) await initCometChat();
  if (!authKey) throw new Error('CometChat Auth Key is missing');

  try {
    // Try to login directly
    const user = await CometChat.login(uid, authKey);
    
    // Check if we need to update the user's name or avatar
    let needsUpdate = false;
    if (user.getName() !== name) {
      user.setName(name);
      needsUpdate = true;
    }
    if (avatarUrl && user.getAvatar() !== avatarUrl) {
      user.setAvatar(avatarUrl);
      needsUpdate = true;
    }

    if (needsUpdate) {
      await CometChat.updateUser(user, authKey);
    }

    return user;
  } catch (error: unknown) {
    // User doesn't exist, create them
    const err = error as { code?: string };
    if (err.code === 'ERR_UID_NOT_FOUND') {
      const newUser = new CometChat.User(uid);
      newUser.setName(name);
      if (avatarUrl) newUser.setAvatar(avatarUrl);
      
      await CometChat.createUser(newUser, authKey);
      return await CometChat.login(uid, authKey);
    }
    console.error('Failed to sync CometChat user', error);
    throw error;
  }
};

export const logoutCometChat = async () => {
  try {
    await CometChat.logout();
  } catch (error) {
    console.error('CometChat logout failed', error);
  }
};
