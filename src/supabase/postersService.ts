import { supabase } from './client';
import { v4 as uuidv4 } from 'uuid';

export interface EventPoster {
  id: string;
  title: string;
  imageUrl: string;
  dateText?: string;
  description?: string;
  created_at?: string;
}

export const defaultPosters: EventPoster[] = [
  {
    id: 'default-poster-1',
    title: 'Unleash 4.0 - Annual Flagship Summit',
    imageUrl: '/images/unleash.jpg',
    dateText: '25th November 2026',
    description: 'The annual communication, leadership, and public speaking summit of CET BBC Club.',
  },
  {
    id: 'default-poster-2',
    title: 'Avalanche - Campus Debate & Speaking Arena',
    imageUrl: '/images/avalanche.jpg',
    dateText: 'Coming Soon',
    description: 'High-energy collegiate debate championship and stage presentation battles.',
  },
  {
    id: 'default-poster-3',
    title: 'BBC Farewell Gathering',
    imageUrl: '/images/farewell.jpg',
    dateText: 'Annual Celebration',
    description: 'Honoring departing executive leaders and celebrating club achievements.',
  },
];

const LOCAL_STORAGE_KEY = 'bbc_upcoming_posters';

function getLocalPosters(): EventPoster[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading posters from localStorage', err);
  }
  return [];
}

function saveLocalPosters(posters: EventPoster[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posters));
  } catch (err) {
    console.error('Error saving posters to localStorage', err);
  }
}

/**
 * Fetch all upcoming event posters (from Supabase + local custom posters + defaults)
 */
export async function fetchPosters(): Promise<EventPoster[]> {
  const localList = getLocalPosters();

  try {
    const { data, error } = await supabase
      .from('posters')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      const dbPosters: EventPoster[] = data.map((item: any) => ({
        id: item.id,
        title: item.title,
        imageUrl: item.image_url || item.imageUrl || item.url,
        dateText: item.date_text || item.dateText,
        description: item.description,
        created_at: item.created_at,
      }));

      // Merge db + local + defaults without duplicates
      const all = [...dbPosters, ...localList];
      const unique = all.filter(
        (p, idx, self) => idx === self.findIndex((x) => x.id === p.id || x.imageUrl === p.imageUrl)
      );

      return [...unique, ...defaultPosters.filter((d) => !unique.some((u) => u.imageUrl === d.imageUrl))];
    }
  } catch (err) {
    console.error('Error fetching posters from Supabase, using local fallback:', err);
  }

  // Fallback to local custom posters + default posters
  const combined = [...localList];
  return [...combined, ...defaultPosters.filter((d) => !combined.some((c) => c.imageUrl === d.imageUrl))];
}

/**
 * Subscribes to changes in posters, merging Supabase and local storage
 */
export function subscribeToPosters(onData: (posters: EventPoster[]) => void): () => void {
  let isSubscribed = true;

  const load = async () => {
    const posters = await fetchPosters();
    if (isSubscribed) {
      onData(posters);
    }
  };

  load();

  // Listen to Supabase realtime if table exists
  const channel = supabase
    .channel('public:posters')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'posters' }, () => {
      load();
    })
    .subscribe();

  // Also listen to local window storage events for same-page updates
  const handleStorage = () => {
    load();
  };
  window.addEventListener('bbc_posters_updated', handleStorage);

  return () => {
    isSubscribed = false;
    supabase.removeChannel(channel);
    window.removeEventListener('bbc_posters_updated', handleStorage);
  };
}

/**
 * Add a new upcoming event poster (uploads image to Supabase storage if file provided)
 */
export async function addPoster(
  title: string,
  dateText: string,
  description: string,
  imageFile?: File | null,
  imageUrlInput?: string
): Promise<EventPoster> {
  let finalImageUrl = imageUrlInput || '';

  if (imageFile) {
    try {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `poster_${uuidv4()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('gallery')
        .upload(fileName, imageFile);

      if (!uploadError) {
        const { data: publicUrlData } = supabase.storage
          .from('gallery')
          .getPublicUrl(fileName);
        if (publicUrlData?.publicUrl) {
          finalImageUrl = publicUrlData.publicUrl;
        }
      }
    } catch (err) {
      console.warn('Supabase storage upload failed, falling back to data URL', err);
    }

    if (!finalImageUrl) {
      finalImageUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(imageFile);
      });
    }
  }

  const newPoster: EventPoster = {
    id: uuidv4(),
    title: title.trim(),
    dateText: dateText.trim(),
    description: description.trim(),
    imageUrl: finalImageUrl,
    created_at: new Date().toISOString(),
  };

  // Attempt insert into Supabase
  try {
    await supabase.from('posters').insert({
      id: newPoster.id,
      title: newPoster.title,
      date_text: newPoster.dateText,
      description: newPoster.description,
      image_url: newPoster.imageUrl,
    });
  } catch (err) {
    console.warn('Could not insert into Supabase posters table:', err);
  }

  // Also store in localStorage
  const current = getLocalPosters();
  saveLocalPosters([newPoster, ...current]);

  // Dispatch custom event for real-time local sync
  window.dispatchEvent(new Event('bbc_posters_updated'));

  return newPoster;
}

/**
 * Delete a poster by id
 */
export async function deletePoster(id: string, imageUrl?: string): Promise<void> {
  // Try Supabase delete
  try {
    await supabase.from('posters').delete().eq('id', id);
    if (imageUrl && imageUrl.includes('/gallery/')) {
      const path = imageUrl.split('/').pop();
      if (path) {
        await supabase.storage.from('gallery').remove([path]);
      }
    }
  } catch (err) {
    console.warn('Could not delete from Supabase posters:', err);
  }

  // Delete from localStorage
  const current = getLocalPosters();
  const updated = current.filter((p) => p.id !== id);
  saveLocalPosters(updated);

  window.dispatchEvent(new Event('bbc_posters_updated'));
}
