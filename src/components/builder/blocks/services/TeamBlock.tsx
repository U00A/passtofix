import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { Linkedin, Twitter, Mail, User } from 'lucide-react';
import TiltCard from '@/components/builder/effects/TiltCard';
import GlassCard from '@/components/builder/effects/GlassCard';
import Image from 'next/image';

interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  email?: string;
  [key: string]: string | undefined;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  bio?: string;
  socialLinks?: SocialLinks;
}

interface TeamBlockProps extends BaseBlockProps {
  title?: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  showBio?: boolean;
  showSocial?: boolean;
  members?: TeamMember[];
  backgroundColor?: string;
  cardBackgroundColor?: string;
}

export const TeamBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: TeamBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--background))';
  
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section
      className="py-20 px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: backgroundColor,
      }}
    >
      {/* Background decoration */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          background: 'radial-gradient(ellipse at bottom right, hsl(316 70% 52% / 0.3), transparent 60%)',
        }}
      />

      {props.title && (
        <h2 
          className="text-3xl md:text-4xl font-bold text-center mb-4 animate-fade-up"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          {props.title}
        </h2>
      )}
      
      {props.subtitle && (
        <p 
          className="text-center text-lg mb-14 opacity-80 animate-fade-up"
          style={{ 
            color: 'hsl(var(--foreground))',
            animationDelay: '100ms',
          }}
        >
          {props.subtitle}
        </p>
      )}
      
      <div className={cn(
        'relative z-10 max-w-5xl mx-auto',
        `grid gap-8 ${gridCols[props.columns || 3]}`
      )}>
        {props.members?.map((member, index) => (
          <TiltCard
            key={member.id}
            className="animate-fade-up"
            maxTilt={8}
            scale={1.02}
            glare
            style={{ animationDelay: `${index * 100 + 200}ms` }}
          >
            <GlassCard
              className="p-6 text-center group"
              intensity="medium"
              glow
              glowColor={'hsl(262 83% 58% / 0.1)'}
            >
              {/* Avatar */}
              <div className="relative mx-auto mb-6 w-28 h-28">
                <div 
                  className="absolute inset-0 rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(135deg, hsl(262 83% 58%), hsl(316 70% 52%))',
                  }}
                />
                <div 
                  className="relative w-full h-full rounded-full overflow-hidden border-4 border-background"
                  style={{
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  }}
                >
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: 'hsl(var(--secondary))' }}
                    >
                      <User 
                        className="w-12 h-12 opacity-50"
                        style={{ color: 'hsl(var(--foreground))' }}
                      />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Name */}
              <h3 
                className="font-bold text-xl mb-1"
                style={{ color: 'hsl(var(--foreground))' }}
              >
                {member.name}
              </h3>
              
              {/* Role */}
              <p 
                className="text-sm font-medium mb-3 bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, hsl(262 83% 58%), hsl(316 70% 52%))`,
                }}
              >
                {member.role}
              </p>
              
              {/* Bio */}
              {props.showBio && member.bio && (
                <p 
                  className="text-sm opacity-70 mb-4"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {member.bio}
                </p>
              )}
              
              {/* Social Links */}
              {props.showSocial && member.socialLinks && (
                <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {member.socialLinks.linkedin && (
                    <a
                      href={mode === 'edit' ? '#' : member.socialLinks.linkedin}
                      onClick={(e) => mode === 'edit' && e.preventDefault()}
                      className="p-2 rounded-full transition-all duration-300 hover:scale-110"
                      style={{
                        background: 'hsl(var(--primary) / 0.1)',
                        color: 'hsl(var(--primary))',
                      }}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.socialLinks.twitter && (
                    <a
                      href={mode === 'edit' ? '#' : member.socialLinks.twitter}
                      onClick={(e) => mode === 'edit' && e.preventDefault()}
                      className="p-2 rounded-full transition-all duration-300 hover:scale-110"
                      style={{
                        background: 'hsl(var(--primary) / 0.1)',
                        color: 'hsl(var(--primary))',
                      }}
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                  {member.socialLinks.email && (
                    <a
                      href={mode === 'edit' ? '#' : `mailto:${member.socialLinks.email}`}
                      onClick={(e) => mode === 'edit' && e.preventDefault()}
                      className="p-2 rounded-full transition-all duration-300 hover:scale-110"
                      style={{
                        background: 'hsl(var(--primary) / 0.1)',
                        color: 'hsl(var(--primary))',
                      }}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </GlassCard>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};
