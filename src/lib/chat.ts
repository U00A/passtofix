import { supabase } from './supabase';

export const chatService = {
  // Subscribe to messages in a thread
  subscribeToThread(threadId: string, onMessage: (message: any) => void) {
    return supabase
      .channel(`thread:${threadId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'Message',
          filter: `threadId=eq.${threadId}`,
        },
        (payload) => {
          onMessage(payload.new);
        }
      )
      .subscribe();
  },

  // Send a message
  async sendMessage(threadId: string, senderId: string, content: string) {
    const { data, error } = await supabase
      .from('Message')
      .insert([
        {
          threadId,
          senderId,
          content,
          type: 'TEXT',
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Get messages for a thread
  async getMessages(threadId: string) {
    const { data, error } = await supabase
      .from('Message')
      .select('*')
      .eq('threadId', threadId)
      .order('createdAt', { ascending: true });

    if (error) throw error;
    return data;
  },
};
