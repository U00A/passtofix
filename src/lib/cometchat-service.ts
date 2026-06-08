let isInitialized = false;
let activeLoginPromise: Promise<any> | null = null;

export const getIsCometChatInitialized = () => isInitialized;

const getCometChat = async () => {
  const { CometChat } = await import('@cometchat/chat-sdk-javascript');
  return CometChat;
};

export const initCometChat = async (appID: string, region: string) => {
  if (isInitialized) return true;
  
  if (!appID || !region) {
    console.warn('[CometChat] Cannot initialize: APP_ID or REGION is missing from environment variables.');
    return false;
  }

  try {
    const CometChat = await getCometChat();
    const appSetting = new CometChat.AppSettingsBuilder()
      .subscribePresenceForAllUsers()
      .setRegion(region.toLowerCase()) // Region is case sensitive in CometChat
      .autoEstablishSocketConnection(true)
      .build();

    await CometChat.init(appID, appSetting);
    isInitialized = true;
    console.log('[CometChat] Initialized successfully');
    return true;
  } catch (error) {
    console.error('[CometChat] Initialization failed', error);
    return false;
  }
};

export const syncCometChatUser = async (uid: string, name: string, appID: string, region: string, authKey: string, avatarUrl?: string) => {
  if (!isInitialized) await initCometChat(appID, region);
  if (!authKey) throw new Error('CometChat Auth Key is missing');

  // If a login is already in progress, wait for it to complete.
  if (activeLoginPromise) {
    try {
      await activeLoginPromise;
    } catch {
      // Ignored: if previous login failed, we try again anyway.
    }
  }

  const CometChat = await getCometChat();

  // Check if we are already logged in to the correct account.
  try {
    const loggedInUser = await CometChat.getLoggedinUser();
    if (loggedInUser && loggedInUser.getUid() === uid) {
      console.log('[CometChat] Already logged in as:', uid);
      return loggedInUser;
    }
  } catch (err) {
    console.warn('[CometChat] Failed to get logged in user:', err);
  }

  // Create login promise and cache it globally
  activeLoginPromise = (async () => {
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
    } catch (error: any) {
      // User doesn't exist, create them
      const err = error as { code?: string; message?: string };
      if (err.code === 'ERR_UID_NOT_FOUND') {
        const newUser = new CometChat.User(uid);
        newUser.setName(name);
        if (avatarUrl) newUser.setAvatar(avatarUrl);
        
        await CometChat.createUser(newUser, authKey);
        return await CometChat.login(uid, authKey);
      }
      console.error('Failed to sync CometChat user', error?.message || error);
      throw error;
    } finally {
      activeLoginPromise = null;
    }
  })();

  return activeLoginPromise;
};

export const ensureCometChatUser = async (uid: string, name: string, appID: string, region: string, authKey: string, avatarUrl?: string) => {
  if (!isInitialized) await initCometChat(appID, region);
  if (!authKey) throw new Error('CometChat Auth Key is missing');

  const CometChat = await getCometChat();

  try {
    // Check if user exists
    const user = await CometChat.getUser(uid);
    return user;
  } catch (error: any) {
    const err = error as { code?: string; message?: string };
    if (err.code === 'ERR_UID_NOT_FOUND') {
      const newUser = new CometChat.User(uid);
      newUser.setName(name);
      if (avatarUrl) newUser.setAvatar(avatarUrl);
      
      console.log('[CometChat] User not found, creating:', uid);
      return await CometChat.createUser(newUser, authKey);
    }
    console.error('[CometChat] Failed to ensure user exists:', error?.message || error);
    throw error;
  }
};

export const logoutCometChat = async () => {
  activeLoginPromise = null;
  try {
    const CometChat = await getCometChat();
    await CometChat.logout();
  } catch (error) {
    console.error('CometChat logout failed', error);
  }
};
