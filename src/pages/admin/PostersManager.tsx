import React, { useEffect, useState } from 'react';
import { fetchPosters, addPoster, deletePoster, EventPoster } from '../../supabase/postersService';

const PostersManager: React.FC = () => {
  const [posters, setPosters] = useState<EventPoster[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [dateText, setDateText] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [imageUrl, setImageUrl] = useState('');
  const [inputMode, setInputMode] = useState<'upload' | 'url'>('upload');

  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const loadPosters = async () => {
    try {
      const data = await fetchPosters();
      setPosters(data);
    } catch (err) {
      console.error(err);
      setStatusMessage({ type: 'error', text: 'Failed to load event posters.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosters();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAddPoster = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setStatusMessage({ type: 'error', text: 'Please enter the event poster title.' });
      return;
    }
    if (inputMode === 'upload' && !imageFile) {
      setStatusMessage({ type: 'error', text: 'Please select an image file for the poster.' });
      return;
    }
    if (inputMode === 'url' && !imageUrl.trim()) {
      setStatusMessage({ type: 'error', text: 'Please provide a valid image URL.' });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    try {
      await addPoster(
        title,
        dateText || 'Coming Soon',
        description,
        inputMode === 'upload' ? imageFile : null,
        inputMode === 'url' ? imageUrl : undefined
      );

      setTitle('');
      setDateText('');
      setDescription('');
      setImageFile(null);
      setImagePreview('');
      setImageUrl('');

      setStatusMessage({ type: 'success', text: 'Upcoming event poster added successfully!' });
      await loadPosters();
    } catch (err) {
      console.error(err);
      setStatusMessage({ type: 'error', text: 'Failed to save event poster.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (poster: EventPoster) => {
    if (!window.confirm(`Are you sure you want to delete the poster "${poster.title}"?`)) {
      return;
    }

    try {
      await deletePoster(poster.id, poster.imageUrl);
      setStatusMessage({ type: 'success', text: 'Poster deleted successfully.' });
      await loadPosters();
    } catch (err) {
      console.error(err);
      setStatusMessage({ type: 'error', text: 'Failed to delete poster.' });
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="pb-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Upcoming Event Posters</h1>
        <p className="text-sm text-gray-500 mt-1">
          Add posters of upcoming events to display on the calendar section when visitors explore dates.
        </p>
      </div>

      {/* Status Notifications */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-start justify-between ${
            statusMessage.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <div>
            <p className="font-semibold">
              {statusMessage.type === 'success' ? 'Success' : 'Notice'}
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

      {/* Upload New Poster Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
        <h2 className="text-base font-bold text-gray-900 mb-4">Add Poster of Upcoming Events</h2>

        <form onSubmit={handleAddPoster} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Left Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Unleash 4.0 - Flagship Speaking Summit"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Event Date / Schedule Tag
                </label>
                <input
                  type="text"
                  placeholder="e.g. 25th Nov 2026 or Coming This December"
                  value={dateText}
                  onChange={(e) => setDateText(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Short Description
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Open to all students. Exciting keynote speakers, workshop sessions, and leadership debates."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                />
              </div>
            </div>

            {/* Right: Poster Image Upload */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Poster Image Source:
                </span>
                <div className="flex items-center gap-3 text-xs font-medium">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="radio"
                      name="inputMode"
                      checked={inputMode === 'upload'}
                      onChange={() => setInputMode('upload')}
                    />
                    Upload File
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="radio"
                      name="inputMode"
                      checked={inputMode === 'url'}
                      onChange={() => setInputMode('url')}
                    />
                    Direct Image URL
                  </label>
                </div>
              </div>

              {inputMode === 'upload' ? (
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full text-xs text-gray-500 file:mr-3 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                  />
                  {imagePreview && (
                    <div className="mt-3">
                      <span className="text-xs text-gray-400 block mb-1">Preview:</span>
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-48 h-56 object-cover rounded-xl border border-gray-200 shadow-sm"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <input
                    type="url"
                    placeholder="https://example.com/poster.jpg"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImagePreview(e.target.value);
                    }}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                  {imageUrl && (
                    <div className="mt-3">
                      <span className="text-xs text-gray-400 block mb-1">Preview:</span>
                      <img
                        src={imageUrl}
                        alt="Preview"
                        className="w-48 h-56 object-cover rounded-xl border border-gray-200 shadow-sm"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm disabled:opacity-50 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving Poster...
                </>
              ) : (
                'Add Poster of Upcoming Event'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Published Posters List */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
        <h2 className="text-base font-bold text-gray-900 mb-4">
          Upcoming Event Posters ({posters.length})
        </h2>

        {loading ? (
          <div className="p-8 text-center text-gray-500 text-sm">Loading posters...</div>
        ) : posters.length === 0 ? (
          <div className="p-10 text-center text-gray-400 text-sm">
            No upcoming posters added yet. Add your first poster above!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posters.map((poster) => (
              <div
                key={poster.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="relative h-60 bg-gray-100 overflow-hidden">
                  <img
                    src={poster.imageUrl}
                    alt={poster.title}
                    className="w-full h-full object-cover"
                  />
                  {poster.dateText && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-blue-600/90 backdrop-blur-sm text-white text-[11px] font-bold shadow">
                      {poster.dateText}
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm line-clamp-1" title={poster.title}>
                      {poster.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2" title={poster.description}>
                      {poster.description || 'No description provided.'}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">
                      CET BBC Event
                    </span>
                    <button
                      onClick={() => handleDelete(poster)}
                      className="px-3 py-1 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Delete Poster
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

export default PostersManager;
