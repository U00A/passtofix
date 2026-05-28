'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
// Removed CometChat top-level import to prevent SSR crashes
import { CometChatCalls } from '@cometchat/calls-sdk-javascript';
import { getIsCometChatInitialized } from '@/lib/cometchat-service';

export type CallStatus = 'idle' | 'calling' | 'incoming' | 'connected' | 'ended';

// module-level flag so init only runs once
let callsInitialized = false;

async function ensureCallsInit() {
  if (callsInitialized) return;
  const appId = process.env.NEXT_PUBLIC_COMETCHAT_APP_ID || '';
  const region = process.env.NEXT_PUBLIC_COMETCHAT_REGION || '';
  if (!appId || !region) return;

  const callAppSettings = new CometChatCalls.CallAppSettingsBuilder()
    .setAppId(appId)
    .setRegion(region)
    .build();

  await CometChatCalls.init(callAppSettings);
  callsInitialized = true;
}

export function useWebRTC(currentUserId: string, recipientId: string) {
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callToken, setCallToken] = useState<string | null>(null);

  const activeCallRef = useRef<CometChat.Call | null>(null);
  const callListenerId = useRef(`CALL_LISTENER_${currentUserId}_${Date.now()}`);

  // ──────────────────────────────────────────────
  // Helpers
  // ──────────────────────────────────────────────
  const cleanupCall = useCallback(() => {
    setCallStatus('idle');
    setCallToken(null);
    setIsMuted(false);
    setIsVideoOff(false);
    activeCallRef.current = null;
  }, []);

  const connectSession = useCallback(async (call: CometChat.Call) => {
    try {
      await ensureCallsInit();
      const authToken = CometChat.getLoggedinUser().then(u => u?.getAuthToken() || '');
      const { token } = await CometChatCalls.generateToken(
        call.getSessionId(),
        await authToken
      );
      setCallToken(token);
      setCallStatus('connected');
    } catch (e) {
      console.error('[WebRTC] Failed to generate call token', e);
      cleanupCall();
    }
  }, [cleanupCall]);

  // ──────────────────────────────────────────────
  // Incoming-call listener
  // ──────────────────────────────────────────────
  useEffect(() => {
    if (!currentUserId) return;
    const id = callListenerId.current;

    const register = () => {
      CometChat.addCallListener(
        id,
        new CometChat.CallListener({
          onIncomingCallReceived: (call: CometChat.Call) => {
            activeCallRef.current = call;
            setIsVideoCall(call.getType() === CometChat.CALL_TYPE.VIDEO);
            setCallStatus('incoming');
          },
          onOutgoingCallAccepted: async (call: CometChat.Call) => {
            activeCallRef.current = call;
            await connectSession(call);
          },
          onOutgoingCallRejected: () => cleanupCall(),
          onIncomingCallCancelled: () => cleanupCall(),
        })
      );
    };

    const tryRegister = () => {
      if (getIsCometChatInitialized()) {
        register();
      } else {
        const poll = setInterval(() => {
          if (getIsCometChatInitialized()) {
            clearInterval(poll);
            register();
          }
        }, 500);
        return () => clearInterval(poll);
      }
    };

    const cleanup = tryRegister();
    return () => {
      cleanup?.();
      CometChat.removeCallListener(id);
    };
  }, [currentUserId]); // eslint-disable-line react-hooks/exhaustive-deps



  // ──────────────────────────────────────────────
  // Public API
  // ──────────────────────────────────────────────
  const startCall = useCallback(async (video: boolean) => {
    if (!getIsCometChatInitialized() || !recipientId) return;
    setIsVideoCall(video);
    setCallStatus('calling');

    const callType = video ? CometChat.CALL_TYPE.VIDEO : CometChat.CALL_TYPE.AUDIO;
    const call = new CometChat.Call(recipientId, callType, CometChat.RECEIVER_TYPE.USER);

    try {
      const initiated = await CometChat.initiateCall(call);
      activeCallRef.current = initiated;
    } catch (error) {
      console.error('[WebRTC] Failed to initiate call', error);
      cleanupCall();
    }
  }, [recipientId, cleanupCall]);

  const acceptIncomingCall = useCallback(async () => {
    const call = activeCallRef.current;
    if (!call) return;
    try {
      const accepted = await CometChat.acceptCall(call.getSessionId());
      activeCallRef.current = accepted;
      await connectSession(accepted);
    } catch (error) {
      console.error('[WebRTC] Failed to accept call', error);
      cleanupCall();
    }
  }, [connectSession, cleanupCall]);

  const rejectIncomingCall = useCallback(() => {
    const call = activeCallRef.current;
    if (!call) return;
    CometChat.rejectCall(call.getSessionId(), CometChat.CALL_STATUS.REJECTED)
      .then(cleanupCall)
      .catch(() => cleanupCall());
  }, [cleanupCall]);

  const endCall = useCallback(() => {
    const call = activeCallRef.current;
    if (!call) return;
    CometChat.endCall(call.getSessionId())
      .then(cleanupCall)
      .catch(() => cleanupCall());
  }, [cleanupCall]);

  const toggleAudio = useCallback(() => {
    if (isMuted) {
      CometChatCalls.unMuteAudio?.();
    } else {
      CometChatCalls.muteAudio?.();
    }
    setIsMuted(prev => !prev);
  }, [isMuted]);

  const toggleVideo = useCallback(() => {
    if (isVideoOff) {
      CometChatCalls.resumeVideo?.();
    } else {
      CometChatCalls.pauseVideo?.();
    }
    setIsVideoOff(prev => !prev);
  }, [isVideoOff]);

  return {
    callStatus,
    callToken,          // ← CallOverlay uses this to start the CometChat session
    isVideoCall,
    isMuted,
    isVideoOff,
    // kept for API compat with CallOverlay — no longer raw streams
    localStream: null as MediaStream | null,
    remoteStream: null as MediaStream | null,
    startCall,
    acceptIncomingCall,
    rejectIncomingCall,
    endCall,
    toggleAudio,
    toggleVideo,
  };
}
