'use client';

import { useEffect, useRef } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { CallStatus } from '@/hooks/useWebRTC';

interface CallOverlayProps {
  status: CallStatus;
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  recipientName: string;
  recipientImage?: string | null;
  isVideoCall: boolean;
  isMuted: boolean;
  isVideoOff: boolean;
  onAccept: () => void;
  onReject: () => void;
  onEnd: () => void;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
}

export default function CallOverlay({
  status,
  localStream,
  remoteStream,
  recipientName,
  recipientImage,
  isVideoCall,
  isMuted,
  isVideoOff,
  onAccept,
  onReject,
  onEnd,
  onToggleAudio,
  onToggleVideo,
}: CallOverlayProps) {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  if (status === 'idle') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl h-[80vh] bg-card rounded-2xl overflow-hidden shadow-2xl border border-border flex flex-col">
        
        {/* Main Video Area */}
        <div className="flex-1 relative bg-black flex items-center justify-center">
          {status === 'connected' && remoteStream ? (
             <video
               ref={remoteVideoRef}
               autoPlay
               playsInline
               className="w-full h-full object-cover"
             />
          ) : (
            <div className="flex flex-col items-center gap-4 animate-pulse">
              <div className="w-24 h-24 rounded-full bg-secondary overflow-hidden ring-4 ring-primary/20">
                {recipientImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={recipientImage} alt={recipientName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-bold text-3xl">
                    {recipientName.charAt(0)}
                  </div>
                )}
              </div>
              <h2 className="text-2xl font-semibold text-white">
                {status === 'incoming' ? 'Incoming Call...' : status === 'calling' ? 'Calling...' : recipientName}
              </h2>
              <p className="text-white/70">
                {status === 'incoming' ? `${recipientName} is calling you` : status === 'calling' ? 'Waiting for answer...' : status === 'ended' ? 'Call Ended' : ''}
              </p>
            </div>
          )}

          {/* Local Video (PIP) */}
          {status === 'connected' && localStream && isVideoCall && (
            <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-white/10">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover transform scale-x-[-1]"
              />
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="h-24 bg-card border-t border-border flex items-center justify-center gap-6">
          {status === 'incoming' ? (
            <>
              <button
                onClick={onReject}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-14 h-14 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg group-hover:bg-red-600 transition-all">
                  <PhoneOff className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">Decline</span>
              </button>
              <button
                onClick={onAccept}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg group-hover:bg-green-600 transition-all animate-bounce">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">Accept</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onToggleAudio}
                className={`p-4 rounded-full transition-all ${isMuted ? 'bg-secondary text-foreground' : 'bg-secondary/20 text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
              >
                {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>
              
              <button
                onClick={onEnd}
                className="p-4 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-lg hover:shadow-red-500/20 transition-all active:scale-95"
              >
                 <PhoneOff className="w-8 h-8" />
              </button>

              <button
                onClick={onToggleVideo}
                disabled={!isVideoCall}
                className={`p-4 rounded-full transition-all ${isVideoOff ? 'bg-secondary text-foreground' : 'bg-secondary/20 text-muted-foreground hover:bg-secondary hover:text-foreground'} ${!isVideoCall ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
