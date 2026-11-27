import { supabase } from './client';

export interface ClubUpdate {
  id: string;
  title: string;
  description: string;
  date: string;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
}

export async function fetchPublishedUpdates(): Promise<ClubUpdate[]> {
  const { data, error } = await supabase
    .from('latest_updates')
    .select('id, title, description, date, image_url, is_published, created_at')
    .eq('is_published', true)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(6);

  if (error) {
    throw error;
  }

  return (data || []) as ClubUpdate[];
}

export function subscribeToPublishedUpdates(
  onData: (updates: ClubUpdate[]) => void,
  onError: (error: Error) => void
): () => void {
  let isSubscribed = true;

  const refresh = async () => {
    try {
      const updates = await fetchPublishedUpdates();
      if (isSubscribed) onData(updates);
    } catch (error) {
      console.error('Error fetching latest updates from Supabase:', error);
      if (isSubscribed) {
        onError(error instanceof Error ? error : new Error('Failed to load latest updates.'));
      }
    }
  };

  void refresh();

  const channel = supabase
    .channel('public:latest_updates')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'latest_updates' },
      () => void refresh()
    )
    .subscribe();

  return () => {
    isSubscribed = false;
    void supabase.removeChannel(channel);
  };
}
