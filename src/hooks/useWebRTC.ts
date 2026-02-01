import { useState, useEffect, useRef, useCallback } from 'react';
import { useSocket } from '@/providers/SocketProvider';

const STUN_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
  ],
};

export type CallStatus = 'idle' | 'calling' | 'incoming' | 'connected' | 'ended';

export function useWebRTC(currentUserId: string, recipientId: string) {
  const socket = useSocket();
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  // Refs for persistent values
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const pendingOfferRef = useRef<RTCSessionDescriptionInit | null>(null);

  // Cleanup Function
  const cleanupCall = useCallback(() => {
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
    }
    setLocalStream(null);
    setRemoteStream(null);
    setCallStatus('idle');
    setIsMuted(false);
    setIsVideoOff(false);
    pendingOfferRef.current = null;
  }, []);

  // Initialize Peer Connection helper
  const initializePeerConnection = useCallback(() => {
    const pc = new RTCPeerConnection(STUN_SERVERS);

    pc.onicecandidate = (event) => {
      if (event.candidate && socket) {
        socket.emit('ice_candidate', {
          recipientId,
          candidate: event.candidate,
        });
      }
    };

    pc.ontrack = (event) => {
      console.log('Received remote track', event.streams[0]);
      setRemoteStream(event.streams[0]);
    };
    
    // Debug logging
    pc.onconnectionstatechange = () => {
      console.log('Connection state:', pc.connectionState);
      if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed' || pc.connectionState === 'closed') {
        cleanupCall();
      }
    };

    peerConnectionRef.current = pc;
    return pc;
  }, [socket, recipientId, cleanupCall]);

  const getLocalStream = useCallback(async (video: boolean) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: video,
        audio: true,
      });
      setLocalStream(stream);
      localStreamRef.current = stream;
      return stream;
    } catch (err: unknown) {
      const error = err as { name: string; message: string };
      console.error('Error accessing media devices:', error);
      
      // Fallback: If video fails (e.g. NotReadableError or NotFoundError), try audio only if it was a video call
      if (video && (error.name === 'NotReadableError' || error.name === 'NotFoundError' || error.name === 'NotAllowedError')) {
         console.warn('Video access failed, falling back to audio only.');
         try {
            const audioStream = await navigator.mediaDevices.getUserMedia({
              video: false,
              audio: true,
            });
            setLocalStream(audioStream);
            localStreamRef.current = audioStream;
            setIsVideoCall(false); // Update state to reflect audio-only
            return audioStream;
         } catch (audioError) {
            console.error('Audio fallback also failed:', audioError);
            return null;
         }
      }
      return null;
    }
  }, []);

  // --- Call Actions ---

  const startCall = useCallback(async (video: boolean) => {
    setIsVideoCall(video);
    setCallStatus('calling');
    
    const stream = await getLocalStream(video);
    if (!stream) {
      setCallStatus('idle');
      return;
    }

    const pc = initializePeerConnection();
    stream.getTracks().forEach(track => pc.addTrack(track, stream));

    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
  
      if (socket) {
        socket.emit('start_call', {
          recipientId,
          offer,
          isVideo: video,
        });
      }
    } catch (err) {
      console.error('Error creating offer:', err);
      cleanupCall();
    }
  }, [getLocalStream, initializePeerConnection, socket, recipientId, cleanupCall]);

  const acceptIncomingCall = useCallback(async () => {
    const offer = pendingOfferRef.current;
    if (!offer) {
      console.error('No pending offer to accept');
      return;
    }
    
    setCallStatus('connected');
    
    const stream = await getLocalStream(isVideoCall);
    if (!stream) {
       cleanupCall();
       return;
    }

    const pc = initializePeerConnection();
    stream.getTracks().forEach(track => pc.addTrack(track, stream));

    try {
      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
  
      if (socket) {
        socket.emit('answer_call', {
          callerId: recipientId,
          answer,
        });
      }
    } catch (err) {
      console.error('Error answering call:', err);
      cleanupCall();
    }
  }, [getLocalStream, isVideoCall, initializePeerConnection, socket, recipientId, cleanupCall]);

  const rejectIncomingCall = useCallback(() => {
    if (socket) {
      socket.emit('reject_call', { callerId: recipientId });
    }
    cleanupCall();
  }, [socket, recipientId, cleanupCall]);

  const endCall = useCallback(() => {
    if (socket && (callStatus === 'connected' || callStatus === 'calling')) {
      socket.emit('end_call', { recipientId });
    }
    cleanupCall();
  }, [socket, callStatus, recipientId, cleanupCall]);

  const toggleAudio = useCallback(() => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMuted(prev => !prev);
    }
  }, []);

  const toggleVideo = useCallback(() => {
    if (localStreamRef.current) {
      localStreamRef.current.getVideoTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsVideoOff(prev => !prev);
    }
  }, []);

  // --- Socket Listeners ---

  useEffect(() => {
    if (!socket) return;

    const handleIncomingCall = (data: { callerId: string; offer: RTCSessionDescriptionInit; isVideo: boolean }) => {
      console.log('Incoming call from', data.callerId);
      if (data.callerId !== recipientId) return; // Ignore calls from others for now (or handle differently)
      
      // If already in a call, maybe auto-reject? For now, we overwrite.
      if (callStatus !== 'idle') return;

      pendingOfferRef.current = data.offer;
      setIsVideoCall(data.isVideo);
      setCallStatus('incoming');
    };

    const handleCallAccepted = async (data: { answer: RTCSessionDescriptionInit }) => {
      console.log('Call accepted');
      const pc = peerConnectionRef.current;
      if (pc && pc.signalingState !== 'stable') {
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
          setCallStatus('connected');
        } catch (err) {
          console.error('Error setting remote description:', err);
        }
      }
    };

    const handleCallRejected = () => {
      console.log('Call rejected');
      cleanupCall(); 
      // Maybe show a toast "Call Rejected"
    };

    const handleCallEnded = () => {
      console.log('Call ended remotely');
      cleanupCall();
    };

    const handleIceCandidate = async (data: { candidate: RTCIceCandidateInit }) => {
      const pc = peerConnectionRef.current;
      if (pc && pc.remoteDescription) {
        try {
          await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
        } catch (err) {
          console.error('Error adding ICE candidate:', err);
        }
      }
    };

    socket.on('call_incoming', handleIncomingCall);
    socket.on('call_accepted', handleCallAccepted);
    socket.on('call_rejected', handleCallRejected);
    socket.on('call_ended', handleCallEnded);
    socket.on('ice_candidate', handleIceCandidate);

    return () => {
      socket.off('call_incoming', handleIncomingCall);
      socket.off('call_accepted', handleCallAccepted);
      socket.off('call_rejected', handleCallRejected);
      socket.off('call_ended', handleCallEnded);
      socket.off('ice_candidate', handleIceCandidate);
    };
  }, [socket, recipientId, callStatus, cleanupCall]);

  return {
    callStatus,
    localStream,
    remoteStream,
    isVideoCall,
    isMuted,
    isVideoOff,
    startCall,
    acceptIncomingCall,
    rejectIncomingCall,
    endCall,
    toggleAudio,
    toggleVideo
  };
}
