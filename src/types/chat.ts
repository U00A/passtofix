export interface Message {
  id: string;
  content: string;
  type: 'TEXT' | 'IMAGE' | 'FILE' | 'SYSTEM';
  senderId: string;
  threadId: string;
  attachments?: string[];
  readBy?: string[];
  isDeleted?: boolean;
  editedAt?: Date | string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  sender?: {
    id: string;
    name: string | null | undefined;
    image: string | null | undefined;
    username: string | null | undefined;
  };
}

export interface User {
  id: string;
  name: string | null | undefined;
  image: string | null | undefined;
  username: string | null | undefined;
}

export interface ChatWindowProps {
  threadId: string;
  recipient: User;
  initialMessages?: Message[];
}
