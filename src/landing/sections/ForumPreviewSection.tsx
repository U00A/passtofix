"use client";

import { ScrollReveal } from '@/landing/components/ScrollReveal';
import { useTilt } from '@/landing/hooks/useTilt';

const forumPosts = [
  {
    device: 'iPhone 12',
    problem: 'Screen flickering after iOS 17 update — green lines appearing',
    tags: ['Mobile', 'iOS', 'Display'],
    votes: 24,
    replies: 8,
    urgency: 'Normal',
    status: 'Solved',
    rotation: -3,
  },
  {
    device: 'Dell XPS 15',
    problem: 'Laptop won\'t charge — battery stuck at 0%, charger LED blinking orange',
    tags: ['Laptop', 'Dell', 'Battery'],
    votes: 42,
    replies: 15,
    urgency: 'Urgent',
    status: 'Open',
    rotation: 0,
  },
  {
    device: 'Samsung Refrigerator',
    problem: 'Ice maker not working after power outage — no water flow detected',
    tags: ['Appliance', 'Samsung', 'Ice Maker'],
    votes: 18,
    replies: 6,
    urgency: 'Normal',
    status: 'Solved',
    rotation: 3,
  },
];

function ForumCard({
  post,
}: {
  post: (typeof forumPosts)[0];
}) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt({
    maxRotation: 8,
    scale: 1.01,
  });

  return (
    <div
      className="glass-card p-6 lg:p-8"
      style={{
        transform: `rotateY(${post.rotation}deg)`,
        transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={ref}
    >
      <p className="section-eyebrow mb-3">{post.device}</p>
      <p className="text-base font-medium text-black dark:text-white mb-4 line-clamp-2 leading-snug">
        {post.problem}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-[var(--gray-500)] bg-black/[0.04] dark:bg-white/[0.05] px-2.5 py-1 rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[var(--gray-200)]">
        <div className="flex gap-4 text-sm text-[var(--gray-400)]">
          <span>{post.votes} votes</span>
          <span>{post.replies} replies</span>
        </div>
        <div className="flex gap-2">
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-medium ${
              post.urgency === 'Urgent'
                ? 'border border-orange-400 text-orange-400'
                : 'border border-[var(--accent)] text-[var(--accent)]'
            }`}
          >
            {post.urgency}
          </span>
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-medium ${
              post.status === 'Solved'
                ? 'bg-[var(--accent)] text-black'
                : 'border border-[var(--gray-300)] text-[var(--gray-400)]'
            }`}
          >
            {post.status}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ForumPreviewSection() {
  return (
    <section
      id="forum"
      className="py-20 lg:py-32 relative"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background:
            'linear-gradient(135deg, transparent 60%, rgba(179,224,216,0.15) 100%)',
        }}
      />

      <div className="section-container relative z-10">
        <ScrollReveal className="text-center mb-12 lg:mb-16">
          <p className="section-eyebrow mb-4">COMMUNITY</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Real problems, real solutions
          </h2>
          <p className="text-lg text-[var(--gray-400)] max-w-[600px] mx-auto">
            Browse thousands of solved electronics issues from across Algeria
          </p>
        </ScrollReveal>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ perspective: '1200px' }}
        >
          {forumPosts.map((post, index) => (
            <ScrollReveal key={index} delay={index * 0.15}>
              <ForumCard post={post} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-12" delay={0.3}>
          <button className="btn-primary rounded-full">Browse All Problems</button>
        </ScrollReveal>
      </div>
    </section>
  );
}
