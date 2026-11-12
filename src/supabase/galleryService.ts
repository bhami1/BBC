import { supabase } from './client';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface PhotoRecord {
  id: string;
  url: string;
  caption: string;
  created_at?: string;
}

/**
 * Subscribes to real-time changes in the 'photos' table.
 * Calls onData with the mapped gallery photos whenever data changes or is initially loaded.
 * Returns an unsubscribe function.
 */
export function subscribeToGallery(
  onData: (photos: GalleryItem[]) => void
): () => void {
  let isSubscribed = true;

  const fetchPhotos = async () => {
    try {
      const { data, error } = await supabase
        .from('photos')
        .select('*')
        .order('id', { ascending: true });

      if (error) {
        console.error('Error fetching gallery photos from Supabase:', error);
        if (isSubscribed) onData([]);
        return;
      }

      if (data && isSubscribed) {
        const mapped: GalleryItem[] = (data as PhotoRecord[]).map((item) => ({
          id: item.id,
          src: item.url,
          alt: item.caption || 'CET BBC Club photo',
          caption: item.caption,
        }));
        onData(mapped);
      }
    } catch (err) {
      console.error('Unexpected error in gallery subscription:', err);
      if (isSubscribed) onData([]);
    }
  };

  // Initial fetch
  fetchPhotos();

  // Listen to realtime changes on 'photos' table
  const channel = supabase
    .channel('public:photos')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'photos' },
      () => {
        fetchPhotos();
      }
    )
    .subscribe();

  return () => {
    isSubscribed = false;
    supabase.removeChannel(channel);
  };
}

export async function fetchGallery(): Promise<GalleryItem[]> {
  const { data, error } = await supabase
    .from('photos')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Error fetching gallery:', error);
    return [];
  }

  return ((data as PhotoRecord[]) || []).map((item) => ({
    id: item.id,
    src: item.url,
    alt: item.caption || 'CET BBC Club photo',
    caption: item.caption,
  }));
}
