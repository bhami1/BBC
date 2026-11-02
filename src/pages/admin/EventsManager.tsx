import React, { useEffect, useState } from "react";
import {
  ClubEvent,
  subscribeToEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  uploadEventImage,
} from "../../firebase/eventsService";

const defaultCategories = [
  "Flagship Summit",
  "Workshop",
  "Group Discussion",
  "Orientation",
  "General Meeting",
  "Competition",
  "Other",
];

const monthsList = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

function formatOrdinalDate(day: number, month: number, year: number): string {
  const j = day % 10;
  const k = day % 100;
  let suffix = "th";
  if (j === 1 && k !== 11) suffix = "st";
  else if (j === 2 && k !== 12) suffix = "nd";
  else if (j === 3 && k !== 13) suffix = "rd";
  return `${day}${suffix} ${monthsList[month]} ${year}`;
}

const EventsManager: React.FC = () => {
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [rawDate, setRawDate] = useState(""); // YYYY-MM-DD
  const [category, setCategory] = useState("Flagship Summit");
  const [description, setDescription] = useState("");
  const [imageType, setImageType] = useState<"upload" | "url">("upload");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");

  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToEvents((items) => {
      setEvents(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const resetForm = () => {
    setTitle("");
    setRawDate("");
    setCategory("Flagship Summit");
    setDescription("");
    setImageType("upload");
    setImageUrl("");
    setImageFile(null);
    setImagePreview("");
    setEditingEventId(null);
    setShowModal(false);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const handleOpenEdit = (evt: ClubEvent) => {
    setEditingEventId(evt.id || null);
    setTitle(evt.title);
    setCategory(evt.category);
    setDescription(evt.description);

    // Format rawDate from day, month, year if present
    if (evt.year && typeof evt.month === "number" && evt.day) {
      const mm = String(evt.month + 1).padStart(2, "0");
      const dd = String(evt.day).padStart(2, "0");
      setRawDate(`${evt.year}-${mm}-${dd}`);
    } else {
      setRawDate("");
    }

    setImageType("url");
    setImageUrl(evt.image);
    setImagePreview(evt.image);
    setImageFile(null);
    setShowModal(true);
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
    if (!title.trim() || !rawDate) {
      setStatusMessage({ type: "error", text: "Please enter an event title and select a date." });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    try {
      // Parse the selected date
      const [yearStr, monthStr, dayStr] = rawDate.split("-");
      const year = parseInt(yearStr, 10);
      const month = parseInt(monthStr, 10) - 1; // 0-indexed
      const day = parseInt(dayStr, 10);
      const displayDate = formatOrdinalDate(day, month, year);
      const dateTimestamp = new Date(year, month, day).getTime();

      let finalImageUrl = imageUrl.trim();

      if (imageType === "upload" && imageFile) {
        finalImageUrl = await uploadEventImage(imageFile);
      } else if (!finalImageUrl) {
        finalImageUrl = "/images/unleash.png";
      }

      if (editingEventId) {
        await updateEvent(editingEventId, {
          title: title.trim(),
          date: displayDate,
          dateTimestamp,
          month,
          day,
          year,
          category,
          description: description.trim(),
          image: finalImageUrl,
        });
        setStatusMessage({ type: "success", text: "Event updated successfully!" });
      } else {
        await addEvent({
          title: title.trim(),
          date: displayDate,
          dateTimestamp,
          month,
          day,
          year,
          category,
          description: description.trim(),
          image: finalImageUrl,
        });
        setStatusMessage({ type: "success", text: "Event added to the calendar successfully!" });
      }

      resetForm();
    } catch (err: unknown) {
      const e = err as Error;
      setStatusMessage({ type: "error", text: e.message || "Failed to save event. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!window.confirm("Are you sure you want to delete this event from the calendar?")) {
      return;
    }

    try {
      await deleteEvent(id);
      setStatusMessage({ type: "success", text: "Event removed successfully." });
    } catch (err: unknown) {
      const e = err as Error;
      setStatusMessage({ type: "error", text: e.message || "Failed to delete event." });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Title & Add Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Event Calendar Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create, view, and update events displayed on the public website calendar.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors"
        >
          <svg className="w-5 h-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add New Event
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

      {/* Events Table / List */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500 text-sm">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-gray-900">No events found in the database</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
              Click &quot;Add New Event&quot; above to publish your first club event to the public calendar.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 font-semibold text-xs uppercase tracking-wider">
                <tr>
                  <th scope="col" className="px-6 py-3">Event</th>
                  <th scope="col" className="px-6 py-3">Date</th>
                  <th scope="col" className="px-6 py-3">Category</th>
                  <th scope="col" className="px-6 py-3">Description</th>
                  <th scope="col" className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {events.map((evt) => (
                  <tr key={evt.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <img
                          src={evt.image || "/images/unleash.png"}
                          alt={evt.title}
                          className="w-12 h-12 object-cover rounded-lg border border-gray-200 shrink-0"
                        />
                        <div className="font-semibold text-gray-900">{evt.title}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600 font-medium">
                      {evt.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                        {evt.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 max-w-xs truncate" title={evt.description}>
                      {evt.description || "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(evt)}
                        className="px-2.5 py-1 text-xs font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(evt.id)}
                        className="px-2.5 py-1 text-xs font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Event Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">
                {editingEventId ? "Edit Event" : "Create New Event"}
              </h3>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Unleash 4.0"
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={rawDate}
                    onChange={(e) => setRawDate(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {defaultCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short description of the event, workshop agenda, or venue..."
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none resize-none"
                ></textarea>
              </div>

              {/* Image Input Options */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Event Poster / Image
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
                    onChange={handleFileChange}
                    className="w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                ) : (
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImagePreview(e.target.value);
                    }}
                    placeholder="/images/unleash.png or https://..."
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                )}

                {imagePreview && (
                  <div className="mt-3">
                    <span className="text-xs text-gray-400 block mb-1">Image Preview:</span>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-24 h-24 object-cover rounded-xl border border-gray-200"
                    />
                  </div>
                )}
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
                  {saving ? "Saving..." : editingEventId ? "Save Changes" : "Create Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsManager;
