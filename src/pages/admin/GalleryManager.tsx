import React, { useEffect, useState } from "react";
import {
  GalleryPhotoItem,
  subscribeToGallery,
  addGalleryPhoto,
  deleteGalleryPhoto,
  uploadGalleryImage,
} from "../../firebase/galleryService";

const GalleryManager: React.FC = () => {
  const [photos, setPhotos] = useState<GalleryPhotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [imageType, setImageType] = useState<"upload" | "url">("upload");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [alt, setAlt] = useState("");

  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToGallery((items) => {
      setPhotos(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const resetForm = () => {
    setImageType("upload");
    setImageUrl("");
    setImageFile(null);
    setImagePreview("");
    setAlt("");
    setShowModal(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (imageType === "upload" && !imageFile) {
      setStatusMessage({ type: "error", text: "Please select an image file to upload." });
      return;
    }

    if (imageType === "url" && !imageUrl.trim()) {
      setStatusMessage({ type: "error", text: "Please provide an image path or URL." });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    try {
      let finalSrc = imageUrl.trim();

      if (imageType === "upload" && imageFile) {
        finalSrc = await uploadGalleryImage(imageFile);
      }

      await addGalleryPhoto({
        src: finalSrc,
        alt: alt.trim() || "CET BBC Club photo",
      });

      setStatusMessage({ type: "success", text: "Photo added to the gallery successfully!" });
      resetForm();
    } catch (err: unknown) {
      const e = err as Error;
      setStatusMessage({ type: "error", text: e.message || "Failed to add photo to gallery." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!window.confirm("Are you sure you want to remove this photo from the gallery?")) {
      return;
    }

    try {
      await deleteGalleryPhoto(id);
      setStatusMessage({ type: "success", text: "Photo removed from gallery." });
    } catch (err: unknown) {
      const e = err as Error;
      setStatusMessage({ type: "error", text: e.message || "Failed to remove photo." });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gallery Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            Upload new event photographs and manage photos displayed in the website gallery.
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors"
        >
          <svg className="w-5 h-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add New Photo
        </button>
      </div>

      {/* Notifications */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-center justify-between ${
            statusMessage.type === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <span>{statusMessage.text}</span>
          <button
            onClick={() => setStatusMessage(null)}
            className="text-gray-500 hover:text-gray-700 ml-4 font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Gallery Grid View */}
      {loading ? (
        <div className="p-12 text-center text-gray-500 text-sm">Loading gallery photos...</div>
      ) : photos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-gray-900">No custom photos added yet</h3>
          <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
            The website is currently showcasing the curated club event photos. Upload your first custom photo to expand the gallery!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex flex-col justify-between flex-1">
                <p className="text-sm text-gray-700 font-medium line-clamp-2">
                  {photo.alt || "CET BBC Club photo"}
                </p>
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                  <button
                    onClick={() => handleDelete(photo.id)}
                    className="px-3 py-1 text-xs font-semibold text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                  >
                    Remove Photo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Photo Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">Add Photo to Gallery</h3>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Select Image Source *
                </label>
                <div className="flex gap-4 mb-2 text-xs">
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="imageType"
                      checked={imageType === "upload"}
                      onChange={() => setImageType("upload")}
                      className="text-blue-600"
                    />
                    <span className="ml-1.5 font-medium text-gray-700">Upload Image File</span>
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="imageType"
                      checked={imageType === "url"}
                      onChange={() => setImageType("url")}
                      className="text-blue-600"
                    />
                    <span className="ml-1.5 font-medium text-gray-700">Image Path / URL</span>
                  </label>
                </div>

                {imageType === "upload" ? (
                  <input
                    type="file"
                    accept="image/*"
                    required={imageType === "upload"}
                    onChange={handleFileChange}
                    className="w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                ) : (
                  <input
                    type="text"
                    required={imageType === "url"}
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImagePreview(e.target.value);
                    }}
                    placeholder="/images/p1.jpg or https://..."
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                )}

                {imagePreview && (
                  <div className="mt-3">
                    <span className="text-xs text-gray-400 block mb-1">Image Preview:</span>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-32 h-24 object-cover rounded-xl border border-gray-200"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Caption / Descriptive Text
                </label>
                <input
                  type="text"
                  value={alt}
                  onChange={(e) => setAlt(e.target.value)}
                  placeholder="e.g. Unleash 4.0 workshop group photo"
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Modal Buttons */}
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm disabled:opacity-50 transition-colors"
                >
                  {saving ? "Uploading..." : "Add to Gallery"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryManager;
