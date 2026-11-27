import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabase/client';
import { v4 as uuidv4 } from 'uuid';

interface Photo {
  id: string;
  url: string;
  caption: string;
}

const GalleryManager: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [newFile, setNewFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string>('');
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCaptionValue, setEditCaptionValue] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const fetchPhotos = async () => {
    try {
      const { data, error } = await supabase.from('photos').select('*');
      if (error) {
        if (error.code === 'PGRST205') {
          setStatusMessage({
            type: 'warning',
            text: "Table 'photos' has not been created yet in your Supabase project. Please run the SQL setup script.",
          });
        } else {
          console.error(error);
          setStatusMessage({ type: 'error', text: error.message });
        }
      } else {
        setPhotos((data as Photo[]) || []);
      }
    } catch (err: unknown) {
      const e = err as Error;
      console.error(e);
      setStatusMessage({ type: 'error', text: e.message || 'Failed to fetch photos' });
    } finally {
      setInitialLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFile) {
      setStatusMessage({ type: 'error', text: 'Please select an image file to upload.' });
      return;
    }
    setLoading(true);
    setStatusMessage(null);

    try {
      const fileExt = newFile.name.split('.').pop();
      const fileName = `${uuidv4()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('gallery')
        .upload(fileName, newFile);

      if (uploadError) {
        if (uploadError.message?.toLowerCase().includes('bucket not found')) {
          throw new Error(
            "Storage bucket 'gallery' does not exist in your Supabase project. Please create the public bucket named 'gallery' in your Supabase dashboard."
          );
        }
        throw uploadError;
      }

      const { data: publicUrlData } = supabase.storage
        .from('gallery')
        .getPublicUrl(fileName);

      const url = publicUrlData?.publicUrl || '';
      const photoId = uuidv4();

      const { error: insertError } = await supabase.from('photos').insert({
        id: photoId,
        url,
        caption: caption.trim(),
      });

      if (insertError) {
        if (insertError.code === 'PGRST205') {
          throw new Error(
            "Image was uploaded, but table 'photos' does not exist yet. Please run the SQL setup script."
          );
        }
        throw insertError;
      }

      setNewFile(null);
      setFilePreview('');
      setCaption('');
      setStatusMessage({ type: 'success', text: 'Photo uploaded successfully!' });
      await fetchPhotos();
    } catch (err: unknown) {
      const e = err as Error;
      console.error(e);
      setStatusMessage({
        type: 'error',
        text: e.message || 'Failed to upload photo. Please check your Supabase configuration.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, url: string) => {
    if (!window.confirm('Are you sure you want to delete this photo from the gallery?')) {
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      const path = url.split('/').pop();
      if (path) {
        await supabase.storage.from('gallery').remove([path]);
      }
      const { error } = await supabase.from('photos').delete().eq('id', id);
      if (error) throw error;

      setStatusMessage({ type: 'success', text: 'Photo deleted successfully.' });
      await fetchPhotos();
    } catch (err: unknown) {
      const e = err as Error;
      console.error(e);
      setStatusMessage({ type: 'error', text: e.message || 'Failed to delete photo.' });
    } finally {
      setLoading(false);
    }
  };

  const handleStartEdit = (photo: Photo) => {
    setEditingId(photo.id);
    setEditCaptionValue(photo.caption || '');
  };

  const handleSaveCaption = async (id: string) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('photos')
        .update({ caption: editCaptionValue.trim() })
        .eq('id', id);

      if (error) throw error;
      setEditingId(null);
      setStatusMessage({ type: 'success', text: 'Caption updated successfully!' });
      await fetchPhotos();
    } catch (err: unknown) {
      const e = err as Error;
      setStatusMessage({ type: 'error', text: e.message || 'Failed to update caption.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Gallery Photo Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          Upload, caption, and manage photos displayed in the website's Past Events gallery.
        </p>
      </div>

      {/* Notifications */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-start justify-between ${
            statusMessage.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : statusMessage.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <div>
            <p className="font-semibold">
              {statusMessage.type === 'success'
                ? 'Success'
                : statusMessage.type === 'warning'
                ? 'Configuration Required'
                : 'Action Required'}
            </p>
            <p className="mt-0.5">{statusMessage.text}</p>
          </div>
          <button
            onClick={() => setStatusMessage(null)}
            className="text-gray-400 hover:text-gray-600 ml-4 font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Upload Form Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
        <h2 className="text-base font-bold text-gray-900 mb-4">Upload New Gallery Photo</h2>
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Select Photo File *
              </label>
              <input
                type="file"
                accept="image/*"
                required
                onChange={handleFileSelect}
                className="w-full text-xs text-gray-500 file:mr-3 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
              />
              {filePreview && (
                <div className="mt-3">
                  <span className="text-xs text-gray-400 block mb-1">Preview:</span>
                  <img
                    src={filePreview}
                    alt="Preview"
                    className="w-36 h-28 object-cover rounded-xl border border-gray-200 shadow-sm"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Photo Caption
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Club members gathering during the flagship session..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={loading || !newFile}
              className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm disabled:opacity-50 transition-colors"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Uploading...
                </>
              ) : (
                'Upload Photo'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
        <h2 className="text-base font-bold text-gray-900 mb-4">
          Published Gallery Photos ({photos.length})
        </h2>

        {initialLoading ? (
          <div className="p-8 text-center text-gray-500 text-sm">Loading gallery photos...</div>
        ) : photos.length === 0 ? (
          <div className="p-10 text-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-gray-900">No custom photos uploaded yet</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
              Upload your photos above. Newly uploaded photos appear right at the top of the website gallery, displayed cleanly alongside the existing club photos.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <img
                    src={photo.url}
                    alt={photo.caption || 'Gallery photo'}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  {editingId === photo.id ? (
                    <div className="space-y-2 mb-2">
                      <input
                        type="text"
                        value={editCaptionValue}
                        onChange={(e) => setEditCaptionValue(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-gray-300 rounded-md text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                        placeholder="Caption..."
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSaveCaption(photo.id)}
                          className="px-2.5 py-1 bg-blue-600 text-white rounded text-xs font-semibold hover:bg-blue-700"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1 border border-gray-300 text-gray-600 rounded text-xs font-semibold hover:bg-gray-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-700 font-medium mb-3 line-clamp-2" title={photo.caption}>
                      {photo.caption || <span className="text-gray-400 italic">No caption</span>}
                    </p>
                  )}

                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                    <button
                      onClick={() => handleStartEdit(photo)}
                      className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                      Edit Caption
                    </button>
                    <button
                      onClick={() => handleDelete(photo.id, photo.url)}
                      className="text-red-600 hover:text-red-800 font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryManager;
