import { supabase } from './client';

export interface ClubEvent {
  id?: string;
  title: string;
  date: string;
  dateTimestamp: number;
  month: number;
  day: number;
  year: number;
  image: string;
  category: string;
  description: string;
}

/**
 * Subscribes to real-time changes in the 'events' table.
 * Calls onData with the events list whenever data changes or is initially loaded.
 * Returns an unsubscribe function.
 */
export function subscribeToEvents(
  onData: (events: ClubEvent[]) => void
): () => void {
  let isSubscribed = true;

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('dateTimestamp', { ascending: true });

      if (error) {
        console.error('Error fetching events from Supabase:', error);
        if (isSubscribed) onData([]);
        return;
      }

      if (data && isSubscribed) {
        onData(data as ClubEvent[]);
      }
    } catch (err) {
      console.error('Unexpected error in events subscription:', err);
      if (isSubscribed) onData([]);
    }
  };

  // Initial fetch
  fetchEvents();

  // Real-time subscription
  const channel = supabase
    .channel('public:events')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'events' },
      () => {
        fetchEvents();
      }
    )
    .subscribe();

  return () => {
    isSubscribed = false;
    supabase.removeChannel(channel);
  };
}

export async function fetchEvents(): Promise<ClubEvent[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('dateTimestamp', { ascending: true });

  if (error) {
    console.error('Error fetching events:', error);
    return [];
  }
  return (data || []) as ClubEvent[];
}
