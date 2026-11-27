import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../../supabase/client';
import { ClubUpdate } from '../../supabase/updatesService';

interface UpdateFormProps {
  initialUpdate: ClubUpdate | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const UpdateForm: React.FC<UpdateFormProps> = ({ initialUpdate, onClose, onSaved }) => {
  const [title, setTitle] = useState(initialUpdate?.title || '');
  const [description, setDescription] = useState(initialUpdate?.description || '');
  const [date, setDate] = useState(initialUpdate?.date || today());
  const [imageUrl, setImageUrl] = useState(initialUpdate?.image_url || '');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(initialUpdate?.image_url || '');
  const [isPublished, setIsPublished] = useState(initialUpdate?.is_published || false);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    return () => {
      if (imageFile && imagePreview.startsWith('blob:')) URL.revokeObjectURL(imagePreview);
    };
  }, [imageFile, imagePreview]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Choose an image file to upload.');
      return;
    }
    setImageFile(file);
    setImageUrl('');
    setImagePreview(URL.createObjectURL(file));
    setErrorMessage('');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setErrorMessage('');

    try {
      let finalImageUrl = imageUrl || null;
      if (imageFile) {
        const extension = imageFile.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '') || 'image';
        const fileName = `updates/${uuidv4()}.${extension}`;
        const { error: uploadError } = await supabase.storage
          .from('gallery')
          .upload(fileName, imageFile, { contentType: imageFile.type, upsert: false });
        if (uploadError) {
          if (uploadError.message.toLowerCase().includes('bucket not found')) {
            throw new Error("Storage bucket 'gallery' was not found. Create it in Supabase Storage before uploading images.");
          }
          throw uploadError;
        }
        finalImageUrl = supabase.storage.from('gallery').getPublicUrl(fileName).data.publicUrl;
      }

      const values = {
        title: title.trim(),
        description: description.trim(),
        date,
        image_url: finalImageUrl,
        is_published: isPublished,
      };

      const result = initialUpdate
        ? await supabase.from('latest_updates').update(values).eq('id', initialUpdate.id)
        : await supabase.from('latest_updates').insert({ id: uuidv4(), ...values });
      if (result.error) throw result.error;
      onSaved(initialUpdate ? 'Update saved.' : 'Update created.');
    } catch (error) {
      console.error('Error saving latest update:', error);
      setErrorMessage(error instanceof Error ? error.message : 'Unable to save the update.');
    } finally {
      setSaving(false);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImageUrl('');
    setImagePreview('');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-labelledby="update-form-title" className="my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Website content</p>
            <h2 id="update-form-title" className="mt-1 text-xl font-bold text-slate-900">{initialUpdate ? 'Edit update' : 'Create an update'}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close form" className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {errorMessage && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{errorMessage}</p>}
          <div>
            <label htmlFor="update-title" className="mb-1.5 block text-sm font-semibold text-slate-700">Title</label>
            <input id="update-title" required maxLength={140} value={title} onChange={(event) => setTitle(event.target.value)} className="admin-input" placeholder="Give your update a clear title" />
          </div>
          <div>
            <label htmlFor="update-description" className="mb-1.5 block text-sm font-semibold text-slate-700">Description</label>
            <textarea id="update-description" required rows={5} value={description} onChange={(event) => setDescription(event.target.value)} className="admin-input resize-y" placeholder="Share the details with your community" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="update-date" className="mb-1.5 block text-sm font-semibold text-slate-700">Date</label>
              <input id="update-date" type="date" required value={date} onChange={(event) => setDate(event.target.value)} className="admin-input" />
            </div>
            <label className="flex cursor-pointer items-center gap-3 self-end rounded-xl border border-slate-200 p-3.5">
              <input type="checkbox" checked={isPublished} onChange={(event) => setIsPublished(event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600" />
              <span>
                <span className="block text-sm font-semibold text-slate-800">Publish on website</span>
                <span className="block text-xs text-slate-500">Unpublished updates stay in admin.</span>
              </span>
            </label>
          </div>
          <div>
            <label htmlFor="update-image" className="mb-1.5 block text-sm font-semibold text-slate-700">Image <span className="font-normal text-slate-400">(optional)</span></label>
            <input id="update-image" type="file" accept="image/*" onChange={handleImageChange} className="block w-full text-sm text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2.5 file:font-semibold file:text-blue-800 hover:file:bg-blue-100" />
            {imagePreview && (
              <div className="mt-3 flex items-center gap-3">
                <img src={imagePreview} alt="Selected update" className="h-20 w-28 rounded-xl border border-slate-200 object-cover" />
                <button type="button" onClick={removeImage} className="text-sm font-semibold text-red-600 hover:text-red-800">Remove image</button>
              </div>
            )}
          </div>
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" disabled={saving} className="rounded-xl bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60">
              {saving ? 'Saving…' : initialUpdate ? 'Save changes' : 'Create update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const LatestUpdatesManager: React.FC = () => {
  const [updates, setUpdates] = useState<ClubUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingUpdate, setEditingUpdate] = useState<ClubUpdate | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchUpdates = async () => {
    const { data, error } = await supabase
      .from('latest_updates')
      .select('*')
      .order('date', { ascending: false })
      .order('created_at', { ascending: false });
    if (error) {
      console.error('Error fetching latest updates:', error);
      setStatusMessage({
        type: 'error',
        text: error.code === 'PGRST205'
          ? "The 'latest_updates' table is missing. Run the Supabase setup script described in README."
          : error.message,
      });
    } else {
      setUpdates((data || []) as ClubUpdate[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    void fetchUpdates();
  }, []);

  const handleSaved = async (message: string) => {
    setFormOpen(false);
    setEditingUpdate(null);
    setStatusMessage({ type: 'success', text: message });
    setLoading(true);
    await fetchUpdates();
  };

  const handleEdit = (update: ClubUpdate) => {
    setEditingUpdate(update);
    setFormOpen(true);
  };

  const handleDelete = async (update: ClubUpdate) => {
    if (!window.confirm(`Delete "${update.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('latest_updates').delete().eq('id', update.id);
    if (error) {
      console.error('Error deleting latest update:', error);
      setStatusMessage({ type: 'error', text: error.message });
      return;
    }
    setStatusMessage({ type: 'success', text: 'Update deleted.' });
    setLoading(true);
    await fetchUpdates();
  };

  const handleTogglePublished = async (update: ClubUpdate) => {
    const { error } = await supabase
      .from('latest_updates')
      .update({ is_published: !update.is_published })
      .eq('id', update.id);
    if (error) {
      console.error('Error changing update publication status:', error);
      setStatusMessage({ type: 'error', text: error.message });
      return;
    }
    setStatusMessage({ type: 'success', text: update.is_published ? 'Update unpublished.' : 'Update published.' });
    setLoading(true);
    await fetchUpdates();
  };

  const openNewForm = () => {
    setEditingUpdate(null);
    setFormOpen(true);
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Website content</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Latest updates</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Share announcements, notices and achievements. Published updates appear on the homepage automatically.</p>
        </div>
        <button onClick={openNewForm} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900">
          <span aria-hidden="true" className="text-lg leading-none">+</span> New update
        </button>
      </div>

      {statusMessage && (
        <div role="status" className={`flex items-start justify-between gap-4 rounded-xl border p-4 text-sm ${statusMessage.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-red-200 bg-red-50 text-red-900'}`}>
          <span>{statusMessage.text}</span>
          <button onClick={() => setStatusMessage(null)} aria-label="Dismiss message" className="font-bold opacity-60 hover:opacity-100">✕</button>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading updates…</div>
      ) : updates.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl text-blue-800">✦</div>
          <h2 className="mt-4 font-semibold text-slate-900">No updates yet</h2>
          <p className="mt-1 text-sm text-slate-500">Create an update to share your first announcement with visitors.</p>
          <button onClick={openNewForm} className="mt-5 rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900">Create an update</button>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {updates.map((update) => (
            <article key={update.id} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:p-5">
              {update.image_url && <img src={update.image_url} alt="" className="h-36 w-full shrink-0 rounded-xl bg-slate-100 object-cover sm:h-28 sm:w-36" />}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <time className="text-xs font-medium text-slate-500" dateTime={update.date}>{update.date}</time>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${update.is_published ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                    {update.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <h2 className="mt-2 truncate font-bold text-slate-900">{update.title}</h2>
                <p className="mt-1 line-clamp-2 whitespace-pre-line text-sm leading-5 text-slate-600">{update.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => handleEdit(update)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Edit</button>
                  <button onClick={() => void handleTogglePublished(update)} className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100">{update.is_published ? 'Unpublish' : 'Publish'}</button>
                  <button onClick={() => void handleDelete(update)} className="rounded-lg border border-red-100 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50">Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {formOpen && <UpdateForm initialUpdate={editingUpdate} onClose={() => setFormOpen(false)} onSaved={(message) => void handleSaved(message)} />}
    </div>
  );
};

export default LatestUpdatesManager;
