'use client';

import { useState } from 'react';

export type CallStatus = 'idle' | 'calling' | 'incoming' | 'connected' | 'ended';

export function useWebRTC(currentUserId?: string, recipientId?: string) {
  // Temporarily mocked during CometChat migration
  const [callStatus] = useState<CallStatus>('idle');
  const [localStream] = useState<MediaStream | null>(null);
  const [remoteStream] = useState<MediaStream | null>(null);
  const [isVideoCall] = useState(false);
  const [isMuted] = useState(false);
  const [isVideoOff] = useState(false);
  
  if (currentUserId === recipientId) { /* Avoid warn */ }

  return {
    callStatus,
    localStream,
    remoteStream,
    isVideoCall,
    isMuted,
    isVideoOff,
    startCall: async (video: boolean) => { console.log('startCall mock', video); },
    acceptIncomingCall: async () => {},
    rejectIncomingCall: () => {},
    endCall: () => {},
    toggleAudio: () => {},
    toggleVideo: () => {}
  };
}
