'use client';

import { useState, useEffect, useCallback } from 'react';
import { CometChat } from '@cometchat/chat-sdk-javascript';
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
    if (msg instanceof CometChat.TextMessage) {
      const metadata = msg.getMetadata() as any;
      const attachments = metadata?.attachments || [];
      return {
        id: msg.getId().toString(),
        content: msg.getText(),
        type: attachments.length > 0 ? 'IMAGE' : 'TEXT',
        senderId: msg.getSender().getUid(),
        threadId: msg.getReceiverId(),
        attachments: attachments,
        createdAt: new Date(msg.getSentAt() * 1000),
        updatedAt: new Date(msg.getSentAt() * 1000),
        sender: {
          id: msg.getSender().getUid(),
          name: msg.getSender().getName(),
          image: msg.getSender().getAvatar(),
          username: msg.getSender().getUid(),
        }
      };
    }

    if (msg instanceof CometChat.MediaMessage) {
      const url = msg.getAttachment()?.getUrl() || '';
      const isImage = msg.getType() === CometChat.MESSAGE_TYPE.IMAGE || url.match(/\.(jpeg|jpg|gif|png|webp)/i);
      return {
        id: msg.getId().toString(),
        content: isImage ? '' : 'Attached a file',
        type: isImage ? 'IMAGE' : 'FILE',
        senderId: msg.getSender().getUid(),
        threadId: msg.getReceiverId(),
        attachments: [url],
        createdAt: new Date(msg.getSentAt() * 1000),
        updatedAt: new Date(msg.getSentAt() * 1000),
        sender: {
          id: msg.getSender().getUid(),
          name: msg.getSender().getName(),
          image: msg.getSender().getAvatar(),
          username: msg.getSender().getUid(),
        }
      };
    }
    
    return null;
  }, []);

  useEffect(() => {
    let isMounted = true;
    let listenerCreated = false;
    const listenerId = `LISTENER_${threadId}_${Date.now()}`;

    const setupChat = async () => {
      if (!threadId || !session?.user?.id) return;

      if (!getIsCometChatInitialized()) {
        const config = getClientCometChatConfig();
        if (config.appId && config.region) {
          await initCometChat(config.appId, config.region);
        } else {
          return;
        }
      }
      
      if (!isMounted) return;

      const initThread = async () => {
        const messagesRequest = new CometChat.MessagesRequestBuilder()
          .setUID(threadId)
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

      await initThread();

      CometChat.addMessageListener(
        listenerId,
        new CometChat.MessageListener({
          onTextMessageReceived: (textMessage: CometChat.TextMessage) => {
            const senderId = textMessage.getSender().getUid();
            if (senderId === threadId) {
              const mapped = mapCometChatMessage(textMessage);
              if (mapped && isMounted) {
                setMessages((prev) => [...prev, mapped]);
              }
            }
          },
          onMediaMessageReceived: (mediaMessage: CometChat.MediaMessage) => {
            const senderId = mediaMessage.getSender().getUid();
            if (senderId === threadId) {
              const mapped = mapCometChatMessage(mediaMessage);
              if (mapped && isMounted) {
                setMessages((prev) => [...prev, mapped]);
              }
            }
          },
          onTypingStarted: (typingIndicator: CometChat.TypingIndicator) => {
            if (typingIndicator.getSender().getUid() === threadId) {
              setTypingUser(typingIndicator.getSender().getUid());
              setIsTyping(true);
            }
          },
          onTypingEnded: (typingIndicator: CometChat.TypingIndicator) => {
            if (typingIndicator.getSender().getUid() === threadId) {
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

  const sendMessage = async (content: string, attachments: string[] = []) => {
    if (!getIsCometChatInitialized()) return;
    
    let messageToSend: CometChat.BaseMessage;

    if (attachments.length > 0) {
      const text = content || '';
      const textMessage = new CometChat.TextMessage(
        threadId,
        text,
        CometChat.RECEIVER_TYPE.USER
      );
      textMessage.setMetadata({ attachments });
      messageToSend = textMessage;
    } else {
      if (!content.trim()) return;
      messageToSend = new CometChat.TextMessage(
        threadId,
        content.trim(),
        CometChat.RECEIVER_TYPE.USER
      );
    }

    try {
      const sentMessage = await CometChat.sendMessage(messageToSend);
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
      const msg = new CometChat.TextMessage(threadId, newContent, CometChat.RECEIVER_TYPE.USER);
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
    const typingNotification = new CometChat.TypingIndicator(threadId, CometChat.RECEIVER_TYPE.USER);
    CometChat.startTyping(typingNotification);
  };
  
  const stopTyping = () => {
    if (!getIsCometChatInitialized()) return;
    const typingNotification = new CometChat.TypingIndicator(threadId, CometChat.RECEIVER_TYPE.USER);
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
