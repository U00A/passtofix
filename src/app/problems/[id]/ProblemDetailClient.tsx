'use client';

import { useState, useMemo } from 'react';
import { useSession } from 'next-auth/react';
import { formatRelativeTime, getInitials, cn } from '@/lib/utils';
import { 
  MessageSquare, 
  Share2, 
  ArrowBigUp, 
  ArrowBigDown, 
  CornerDownRight, 
  CheckCircle2, 
  Bookmark, 
  MoreHorizontal, 
  X 
} from 'lucide-react';
import { 
  Modal, 
  ModalContent, 
  ModalBody, 
  useDisclosure, 
  Button 
} from "@heroui/react";

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar: string | null;
    reputation: number;
  };
  votes: number;
  createdAt: string;
  isSolution: boolean;
  parentId: string | null;
}

type ThreadedComment = Comment & { children: ThreadedComment[] };

interface ProblemData {
  id: string;
  title: string;
  content: string;
  tags: string[];
  status: string;
  viewCount: number;
  createdAt: string;
  author: {
    id: string;
    name: string;
    image: string | null;
    reputationPoints: number;
  };
  category?: {
    name: string;
    icon: string | null;
  };
   image?: string | null; // Added image support
}

interface Props {
  problem: ProblemData;
  voteScore: number;
  comments: Comment[];
}

export default function ProblemDetailClient({ problem, voteScore, comments }: Props) {
  const { data: session } = useSession();
  
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  // Local comments state (flat list, we build tree on render)
  const [localComments, setLocalComments] = useState<Comment[]>(comments);
  
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const isAuthor = session?.user?.id === problem.author.id;

  // Build Tree
  const commentTree = useMemo(() => {
    const map = new Map<string, ThreadedComment>();
    const roots: ThreadedComment[] = [];
    
    localComments.forEach(c => map.set(c.id, { ...c, children: [] }));
    
    localComments.forEach(c => {
      const node = map.get(c.id)!;
      if (c.parentId && map.has(c.parentId)) {
        map.get(c.parentId)!.children.push(node);
      } else {
        roots.push(node);
      }
    });
    
    // Sort: Solution first, then votes, then new
    return roots.sort((a, b) => {
        if (a.isSolution) return -1;
        if (b.isSolution) return 1;
        return b.votes - a.votes;
    });
  }, [localComments]);

  const handleVote = async (type: 'up' | 'down') => {
    if (!session) return alert('Please login to vote');
    const newVote = userVote === type ? null : type;
    setUserVote(newVote);
    try {
      await fetch(`/api/problems/${problem.id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: newVote === 'up' ? 'UPVOTE' : newVote === 'down' ? 'DOWNVOTE' : 'REMOVE' }),
      });
    } catch { setUserVote(userVote); }
  };

  const handleSubmitComment = async (e: React.FormEvent, parentId?: string) => {
    e.preventDefault();
    if (!session) return alert('Please login to comment');
    
    const text = parentId ? replyText : commentText;
    if (!text.trim()) return;
    
    if (!parentId) setIsSubmitting(true);
    setErrorMessage('');
    
    try {
      const res = await fetch(`/api/problems/${problem.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text, parentId }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      const newComment = {
        id: data.id,
        content: data.content,
        author: {
          id: session.user?.id || '',
          name: session.user?.name || 'Anonymous',
          avatar: session.user?.image || null,
          reputation: 0,
        },
        votes: 0,
        createdAt: new Date().toISOString(),
        isSolution: false,
        parentId: data.parentId || null,
      };

      setLocalComments([...localComments, newComment]);
      if (parentId) {
          setReplyingToId(null);
          setReplyText('');
      } else {
          setCommentText('');
      }
    } catch (error) {
      console.error('Comment failed:', error);
      if (!parentId) setErrorMessage('Failed to post comment.');
    } finally {
      if (!parentId) setIsSubmitting(false);
    }
  };

  // Helper for recursive rendering
  const CommentItem = ({ comment, depth = 0 }: { comment: ThreadedComment, depth?: number }) => {
     return (
        <div className={`flex gap-4 ${depth > 0 ? 'mt-6 relative' : 'mt-0'}`}>
           {depth > 0 && <div className="absolute -left-5 top-0 bottom-0 w-px bg-white/10" />}
           
           <div className="flex flex-col items-center gap-1 min-w-[32px]">
               <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/10">
                   {comment.author.avatar ? (
                       // eslint-disable-next-line @next/next/no-img-element
                       <img src={comment.author.avatar} alt={comment.author.name} className="w-full h-full object-cover" />
                   ) : (
                       <span className="text-xs font-bold">{getInitials(comment.author.name)}</span>
                   )}
               </div>
               {depth > 0 && <div className="w-px h-full bg-white/10 my-1" />}
           </div>

           <div className="flex-1 min-w-0 bg-white/5 border border-white/5 rounded-2xl p-4 hover:bg-white/10 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                 <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-foreground">{comment.author.name}</span>
                    <span className="text-xs text-muted-foreground">• {formatRelativeTime(new Date(comment.createdAt))}</span>
                    {comment.isSolution && (
                        <div className="flex items-center gap-1 px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full">
                            <CheckCircle2 size={12} className="text-green-500" />
                            <span className="text-[10px] font-bold text-green-500 uppercase">Solution</span>
                        </div>
                    )}
                 </div>
                 {/* Votes */}
                 <div className="flex items-center gap-1 bg-black/20 rounded-lg px-2 py-1">
                     <button className="hover:text-green-400 transition-colors"><ArrowBigUp size={16} /></button>
                     <span className="text-xs font-bold mx-1">{comment.votes}</span>
                     <button className="hover:text-red-400 transition-colors"><ArrowBigDown size={16} /></button>
                 </div>
              </div>

              <div className="text-sm text-foreground/90 leading-relaxed mb-3 whitespace-pre-wrap">
                 {comment.content}
              </div>

              <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground pt-2 border-t border-white/5">
                 <button onClick={() => setReplyingToId(replyingToId === comment.id ? null : comment.id)} className="hover:text-foreground flex items-center gap-1.5 transition-colors">
                    <CornerDownRight size={14} />
                    Reply
                 </button>
                 {isAuthor && !comment.isSolution && (
                   <button className="hover:text-green-500 transition-colors">Mark Solution</button>
                 )}
                 <button className="hover:text-foreground transition-colors ml-auto"><MoreHorizontal size={14} /></button>
              </div>

              {/* Reply Input */}
              {replyingToId === comment.id && (
                  <form onSubmit={(e) => handleSubmitComment(e, comment.id)} className="mt-4">
                     <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write a reply..."
                        className="w-full p-3 bg-black/20 border border-white/10 rounded-xl focus:border-primary/50 outline-none text-sm min-h-[80px]"
                        autoFocus
                     />
                     <div className="flex justify-end gap-2 mt-2">
                        <button type="button" onClick={() => setReplyingToId(null)} className="px-3 py-1.5 text-xs rounded-lg hover:bg-white/5">Cancel</button>
                        <button type="submit" className="px-3 py-1.5 text-xs bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-semibold">Reply</button>
                     </div>
                  </form>
              )}

              {/* Nested Children */}
              {comment.children.length > 0 && (
                 <div className="mt-4">
                    {comment.children.map(child => (
                       <CommentItem key={child.id} comment={child} depth={depth + 1} />
                    ))}
                 </div>
              )}
           </div>
        </div>
     );
  };

  return (
    <>
      {/* Problem Content (Glassmorphism) */}
      <div className="bg-background/20 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl mb-8">
         {/* Main Post Area */}
         <div className="flex flex-col md:flex-row">



            {/* Content Area */}
            <div className="flex-1 p-4 sm:p-6 md:p-10">
                {/* Meta */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        {problem.category?.icon && (
                             // eslint-disable-next-line @next/next/no-img-element
                            <img src={problem.category.icon} className="w-5 h-5 object-contain grayscale opacity-70" alt="" />
                        )}
                        <span className="font-semibold text-foreground/80 hover:underline">r/{problem.category?.name || 'General'}</span>
                        <span>•</span>
                        <span>Posted by <span className="text-foreground hover:underline cursor-pointer">{problem.author.name}</span></span>
                        <span>•</span>
                        <span>{formatRelativeTime(new Date(problem.createdAt))}</span>
                    </div>
                    <div className="flex gap-2">
                        {problem.tags.map(tag => (
                            <span key={tag} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Title */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">{problem.title}</h1>
                </div>

                {/* Problem Image - Full focus layout */}
                {problem.image && (
                    <>
                        <div 
                        className="mb-8 -mx-4 sm:mx-0 sm:rounded-xl overflow-hidden border-y sm:border border-white/10 bg-black/40 relative group cursor-pointer hover:border-primary/50 transition-all active:scale-[0.99]"
                            onClick={onOpen}
                        >
                           {/* eslint-disable-next-line @next/next/no-img-element */}
                           <img 
                             src={problem.image} 
                             alt={problem.title}
                             className="w-full h-auto max-h-[300px] sm:max-h-[400px] md:max-h-[600px] object-contain mx-auto transition-transform group-hover:scale-[1.01]"
                           />
                           <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                               <div className="bg-black/60 backdrop-blur-md text-white px-6 py-3 rounded-full text-sm font-bold border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                   Tap to expand
                               </div>
                           </div>
                        </div>

                        <Modal 
                            isOpen={isOpen} 
                            onOpenChange={onOpenChange}
                            size="full"
                            hideCloseButton
                            classNames={{
                                base: "bg-black/95 backdrop-blur-2xl",
                            }}
                        >
                            <ModalContent>
                                {(onClose) => (
                                    <ModalBody className="flex items-center justify-center p-0 relative">
                                        <Button
                                            isIconOnly
                                            className="absolute right-6 top-6 z-50 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 rounded-full"
                                            onClick={onClose}
                                        >
                                            <X size={24} />
                                        </Button>
                                        
                                        <div 
                                            className="w-full h-full flex items-center justify-center p-2 sm:p-4 md:p-12 cursor-zoom-out"
                                            onClick={onClose}
                                        >
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img 
                                                src={problem.image!} 
                                                alt={problem.title}
                                                className="max-w-full max-h-[85vh] object-contain shadow-[0_0_100px_rgba(0,0,0,0.5)] rounded-lg animate-in zoom-in-95 duration-300"
                                            />
                                        </div>
                                    </ModalBody>
                                )}
                            </ModalContent>
                        </Modal>
                    </>
                )}

                {/* Body */}
                <div className="prose prose-invert max-w-none mb-8 text-foreground/90 leading-relaxed whitespace-pre-wrap">
                    {problem.content}
                </div>

                {/* Action Bar (Reddit Style) */}
                <div className="flex items-center gap-2 pt-8 border-t border-white/10">
                    {/* Votes */}
                    <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
                       <button 
                            onClick={() => handleVote('up')}
                            className={cn("p-1.5 px-3 rounded-full transition-all", userVote === 'up' ? 'text-orange-500 bg-orange-500/10' : 'text-muted-foreground hover:bg-white/5')}
                       >
                          <ArrowBigUp className="w-6 h-6 outline-none" fill={userVote === 'up' ? 'currentColor' : 'none'} />
                       </button>
                       <span className={cn("text-sm font-black min-w-[30px] text-center", userVote === 'up' ? 'text-orange-500' : userVote === 'down' ? 'text-blue-400' : 'text-foreground')}>
                          {voteScore + (userVote === 'up' ? 1 : userVote === 'down' ? -1 : 0)}
                       </span>
                       <button 
                            onClick={() => handleVote('down')}
                            className={cn("p-1.5 px-3 rounded-full transition-all", userVote === 'down' ? 'text-blue-400 bg-blue-400/10' : 'text-muted-foreground hover:bg-white/5')}
                       >
                          <ArrowBigDown className="w-6 h-6 outline-none" fill={userVote === 'down' ? 'currentColor' : 'none'} />
                       </button>
                    </div>

                    {/* Comments */}
                    <div className="flex items-center gap-2 bg-white/5 rounded-full px-5 py-2.5 border border-white/10 text-muted-foreground text-sm font-bold">
                       <MessageSquare className="w-5 h-5" />
                       <span>{comments.length}</span>
                    </div>
                    
                    {/* Share */}
                    <button className="flex items-center gap-2 bg-white/5 rounded-full px-5 py-2.5 border border-white/10 hover:bg-white/10 text-muted-foreground hover:text-foreground text-sm font-bold transition-all">
                       <Share2 className="w-5 h-5" />
                       <span className="hidden sm:inline">Share</span>
                    </button>

                    <button className="hidden sm:flex items-center gap-2 bg-white/5 rounded-full px-5 py-2.5 border border-white/10 hover:bg-white/10 text-muted-foreground hover:text-foreground text-sm font-bold transition-all ml-auto">
                        <Bookmark className="w-5 h-5" />
                        <span>Save</span>
                    </button>
                </div>
            </div>
         </div>
      </div>
      
      {/* Threaded Comments Section */}
      <div className="max-w-4xl mx-auto">
         {/* Input */}
         <div className="bg-background/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-8 shadow-xl">
             <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-white/10">
                     {session?.user?.image ? (
                         // eslint-disable-next-line @next/next/no-img-element
                         <img src={session.user.image} alt="" className="w-full h-full rounded-full object-cover" />
                     ) : (
                         <span className="font-bold text-primary">{getInitials(session?.user?.name)}</span>
                     )}
                 </div>
                 <div className="flex-1">
                     <form onSubmit={(e) => handleSubmitComment(e)}>
                        <div className="relative">
                            <textarea 
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder="What are your thoughts?" 
                                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-primary/50 focus:bg-white/10 outline-none text-sm min-h-[120px] resize-y placeholder:text-muted-foreground/50 transition-all"
                            />
                            <div className="absolute bottom-3 right-3 flex items-center gap-4">
                                {errorMessage && <span className="text-xs text-red-500 font-medium">{errorMessage}</span>}
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting || !commentText.trim()} 
                                    className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Post Comment
                                </button>
                            </div>
                        </div>
                     </form>
                 </div>
             </div>
         </div>

         {/* List */}
         <div className="flex flex-col gap-2">
            {commentTree.map(comment => (
               <CommentItem key={comment.id} comment={comment} />
            ))}
         </div>
      </div>
    </>
  );
}
