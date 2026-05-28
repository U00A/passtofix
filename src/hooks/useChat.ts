'use client';

import { useState, useEffect, useCallback } from 'react';
// Removed CometChat top-level import to prevent SSR crashes
import { Message } from '@/types/chat';
import { useSession } from 'next-auth/react';
import { getIsCometChatInitialized, initCometChat } from '@/lib/cometchat-service';

// read env vars directly — they are NEXT_PUBLIC so safe on the client
function getClientCometChatConfig() {
  return {
    appId: process.env.NEXT_PUBLIC_COMETCHAT_APP_ID || '',
    region: process.env.NEXT_PUBLIC_COMETCHAT_REGION || '',
    authKey: process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY || '',
  };
}

export function useChat(threadId: string) {
  const { data: session } = useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState<string | null>(null);

  const mapCometChatMessage = useCallback((msg: CometChat.BaseMessage): Message | null => {
    if (!(msg instanceof CometChat.TextMessage)) return null;
    
    return {
      id: msg.getId().toString(),
      content: msg.getText(),
      type: 'TEXT',
      senderId: msg.getSender().getUid(),
      threadId: msg.getReceiverId(),
      createdAt: new Date(msg.getSentAt() * 1000),
      updatedAt: new Date(msg.getSentAt() * 1000),
      sender: {
        id: msg.getSender().getUid(),
        name: msg.getSender().getName(),
        image: msg.getSender().getAvatar(),
        username: msg.getSender().getUid(),
      }
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    let listenerCreated = false;
    // single declaration — used for both adding and removing the listener
    const listenerId = `LISTENER_${threadId}_${Date.now()}`;

    const setupChat = async () => {
      if (!threadId || !session?.user?.id) return;

      // CometChatProvider handles init on app load, but if it hasn't happened yet
      // (e.g. deep-linking directly to a chat URL), initialise now using client env vars
      if (!getIsCometChatInitialized()) {
        const config = getClientCometChatConfig();
        if (config.appId && config.region) {
          await initCometChat(config.appId, config.region);
        } else {
          return;
        }
      }
      
      if (!isMounted) return;

      const ensureGroupExists = async () => {
        try {
          await CometChat.getGroup(threadId);
        } catch (error: unknown) {
          const err = error as { code?: string };
          if (err.code === 'ERR_GUID_NOT_FOUND') {
            const group = new CometChat.Group(threadId, `Chat-${threadId.slice(-4)}`, CometChat.GROUP_TYPE.PUBLIC, '');
            try {
              await CometChat.createGroup(group);
              await CometChat.joinGroup(threadId, CometChat.GROUP_TYPE.PUBLIC as unknown as CometChat.GroupType, '');
            } catch (e: unknown) {
              const createErr = e as { code?: string };
              if (createErr.code !== 'ERR_GROUP_ALREADY_EXISTS' && createErr.code !== 'ERR_ALREADY_JOINED') {
                console.error('Failed to auto-create CometChat group:', e);
              }
            }
          } else {
            console.error('Failed to get CometChat group:', error);
          }
        }
    
        try {
          await CometChat.joinGroup(threadId, CometChat.GROUP_TYPE.PUBLIC as unknown as CometChat.GroupType, '');
        } catch (e: unknown) {
          const joinErr = e as { code?: string };
          if (joinErr.code !== 'ERR_ALREADY_JOINED' && joinErr.code !== 'ERR_NO_MODIFICATION_IMPLICIT') {
            console.warn('CometChat joinGroup expected failure:', e);
          }
        }
      };

      const initThread = async () => {
        await ensureGroupExists();
        
        const messagesRequest = new CometChat.MessagesRequestBuilder()
          .setGUID(threadId)
          .setLimit(50)
          .build();

        try {
          const fetchedMessages = await messagesRequest.fetchPrevious();
          if (!isMounted) return;
          
          const mapped = fetchedMessages
            .map(mapCometChatMessage)
            .filter((m: Message | null): m is Message => m !== null);
            
          setMessages(mapped);
        } catch (error) {
          console.error('Message fetching failed', error);
        }
      };

      initThread();

      CometChat.addMessageListener(
        listenerId,
        new CometChat.MessageListener({
          onTextMessageReceived: (textMessage: CometChat.TextMessage) => {
            if (textMessage.getReceiverId() === threadId) {
              const mapped = mapCometChatMessage(textMessage);
              if (mapped && isMounted) {
                setMessages((prev) => [...prev, mapped]);
              }
            }
          },
          onTypingStarted: (typingIndicator: CometChat.TypingIndicator) => {
            if (typingIndicator.getReceiverId() === threadId) {
              setTypingUser(typingIndicator.getSender().getUid());
              setIsTyping(true);
            }
          },
          onTypingEnded: (typingIndicator: CometChat.TypingIndicator) => {
            if (typingIndicator.getReceiverId() === threadId) {
              setIsTyping(false);
              setTypingUser(null);
            }
          }
        })
      );
      listenerCreated = true;
    };

    setupChat();

    return () => {
      isMounted = false;
      if (listenerCreated) {
        CometChat.removeMessageListener(listenerId);
      }
    };
  }, [threadId, session?.user?.id, mapCometChatMessage]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || !getIsCometChatInitialized()) return;
    
    const textMessage = new CometChat.TextMessage(
      threadId,
      content,
      CometChat.RECEIVER_TYPE.GROUP
    );

    try {
      const sentMessage = await CometChat.sendMessage(textMessage);
      const mapped = mapCometChatMessage(sentMessage);
      if (mapped) {
        setMessages((prev) => [...prev, mapped]);
      }
    } catch (error: unknown) {
      console.error('Message sending failed', error);
    }
  };
  
  const editMessage = async (messageId: string, newContent: string) => {
    if (!getIsCometChatInitialized()) return;
    try {
      const msg = new CometChat.TextMessage(threadId, newContent, CometChat.RECEIVER_TYPE.GROUP);
      msg.setId(parseInt(messageId));
      const updatedMsg = await CometChat.editMessage(msg);
      
      const mapped = mapCometChatMessage(updatedMsg);
      if (mapped) {
        setMessages(prev => prev.map(m => m.id === messageId ? mapped : m));
      }
    } catch (e: unknown) {
      console.error('Failed to edit msg', e);
    }
  };
  
  const deleteMessage = async (messageId: string) => {
    if (!getIsCometChatInitialized()) return;
    try {
      await CometChat.deleteMessage(messageId);
      setMessages(prev => prev.filter(m => m.id !== messageId));
    } catch (e: unknown) {
      console.error('Failed to delete msg', e);
    }
  };
  
  const startTyping = () => {
    if (!getIsCometChatInitialized()) return;
    const typingNotification = new CometChat.TypingIndicator(threadId, CometChat.RECEIVER_TYPE.GROUP);
    CometChat.startTyping(typingNotification);
  };
  
  const stopTyping = () => {
    if (!getIsCometChatInitialized()) return;
    const typingNotification = new CometChat.TypingIndicator(threadId, CometChat.RECEIVER_TYPE.GROUP);
    CometChat.endTyping(typingNotification);
  };

  return {
    messages,
    setMessages,
    sendMessage,
    editMessage,
    deleteMessage,
    isTyping,
    typingUser,
    startTyping,
    stopTyping,
  };
}
