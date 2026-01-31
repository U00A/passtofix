import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { Video, Play } from 'lucide-react';

interface VideoBlockProps extends BaseBlockProps {
  url?: string;
  source?: 'youtube' | 'vimeo' | 'direct';
  aspectRatio?: '16:9' | '4:3' | '1:1' | '9:16';
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  coverImage?: string;
}

export const VideoBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: VideoBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const aspectRatioClasses = {
    '16:9': 'aspect-video',
    '4:3': 'aspect-[4/3]',
    '1:1': 'aspect-square',
    '9:16': 'aspect-[9/16]',
  };
  
  const getVideoEmbedUrl = (url: string, source: string) => {
    if (!url) return '';
    
    if (source === 'youtube') {
      // Extract YouTube video ID
      const match = url.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([\w-]{11})/);
      const videoId = match ? match[1] : url;
      const params = new URLSearchParams();
      if (props.autoplay) params.set('autoplay', '1');
      if (!props.controls) params.set('controls', '0');
      if (props.loop) params.set('loop', '1');
      if (props.muted) params.set('mute', '1');
      return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
    }
    
    if (source === 'vimeo') {
      // Extract Vimeo video ID
      const match = url.match(/vimeo\.com\/(\d+)/);
      const videoId = match ? match[1] : url;
      const params = new URLSearchParams();
      if (props.autoplay) params.set('autoplay', '1');
      if (props.loop) params.set('loop', '1');
      if (props.muted) params.set('muted', '1');
      return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
    }
    
    return url;
  };

  if (!props.url) {
    if (mode === 'preview') return null;
    return (
      <div 
        className={cn(
          'flex flex-col items-center justify-center bg-muted/50 py-12 border border-dashed rounded-lg',
          aspectRatioClasses[props.aspectRatio || '16:9']
        )}
      >
        <Video className="h-16 w-16 text-muted-foreground/50 mb-4" />
        <p className="text-muted-foreground">No video selected</p>
        <p className="text-xs text-muted-foreground/70">Add a YouTube or Vimeo URL</p>
      </div>
    );
  }

  const embedUrl = getVideoEmbedUrl(props.url, props.source || 'youtube');

  // Show cover image in editing mode or before play
  if (props.coverImage && mode === 'edit') {
    return (
      <div 
        className={cn(
          'relative overflow-hidden group cursor-pointer rounded-lg',
          aspectRatioClasses[props.aspectRatio || '16:9']
        )}
      >
        <img 
          src={props.coverImage} 
          alt="Video cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
          <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
            <Play className="h-8 w-8 text-primary ml-1" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={cn(
        'relative overflow-hidden rounded-lg',
        aspectRatioClasses[props.aspectRatio || '16:9']
      )}
    >
      <iframe
        src={embedUrl}
        title="Video"
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};
