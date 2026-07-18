import React, { useEffect, useState } from "react";
import { Award, Eye, Pencil, Trash2, X, Upload } from "lucide-react";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_BASE_URL_ADMIN;

const ManageMilestones = () => {
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [editingId, setEditingId] = useState(null); // null = creating new
  const [viewer, setViewer] = useState(null);

  const fetchMilestones = async () => {
    try {
      const response = await fetch(`${BASE_URL}/upload/milestones`);
      const result = await response.json();
      if (response.ok && result.data) {
        setMilestones(result.data);
      }
    } catch (err) {
      console.error("Failed to load milestones:", err);
      toast.error("Failed to load milestones");
    }
  };

  useEffect(() => {
    fetchMilestones();
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected || !selected.type.startsWith("image/")) return;
    if (preview) URL.revokeObjectURL(preview);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const resetForm = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setEditingId(null);
  };

  const startEdit = (milestone) => {
    setEditingId(milestone._id);
    setFile(null);
    setPreview(milestone.url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("An image is required");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const token = localStorage.getItem("token");
      const url = editingId
        ? `${BASE_URL}/upload/milestones/${editingId}`
        : `${BASE_URL}/upload/milestones`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.message || "Save failed");

      toast.success(data?.message || "Milestone saved successfully!");
      resetForm();
      fetchMilestones();
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (milestone) => {
    if (!window.confirm("Are you sure you want to permanently delete this milestone?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${BASE_URL}/upload/milestones/${milestone._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to delete milestone.");

      setMilestones((prev) => prev.filter((m) => m._id !== milestone._id));
      toast.success("Milestone deleted successfully!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <>
      <div className="rounded-3xl border border-[#e4ddd2] bg-[#fcfbf8] p-4 shadow-sm sm:p-6">
        <div className="flex items-start gap-4 border-b border-[#ece5db] pb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50">
            <Award className="h-5 w-5 text-amber-700" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#1f352a] sm:text-xl">Manage Milestones</h2>
            <p className="mt-1 text-sm text-[#6c746d]">
              Add achievement milestone images.
            </p>
          </div>
        </div>

        {/* Create / Edit form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-[#6b746d]">
              Image
            </label>

            {preview ? (
              <div className="relative w-fit">
                <img src={preview} alt="Preview" className="h-32 w-48 rounded-xl object-cover border border-[#dcd4c8]" />
                <label className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-xl bg-black/0 text-white opacity-0 transition hover:bg-black/50 hover:opacity-100">
                  <Pencil className="h-5 w-5" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            ) : (
              <label className="flex h-28 w-full max-w-xs cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#cfc6b8] bg-[#f7f4ee] text-center transition hover:bg-[#f3efe7]">
                <Upload className="mb-1 h-5 w-5 text-[#457358]" />
                <p className="text-xs font-semibold text-[#1f352a]">Click to upload image</p>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </label>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center rounded-2xl bg-[#1f352a] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2a4738] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Saving..." : editingId ? "Update Milestone" : "Add Milestone"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center rounded-2xl border border-[#dcd4c8] px-5 py-2.5 text-xs font-semibold text-[#25372e] transition hover:bg-[#f7f3ed]"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        {/* List */}
        {milestones.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#eee7dc] bg-[#f9f6f1] px-4 py-10 text-center">
            <p className="text-sm font-medium text-[#1f352a]">No milestones added yet</p>
            <p className="mt-1 text-sm text-[#72776f]">Use the form above to add your first milestone.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#ece5db] pt-6 sm:grid-cols-2 xl:grid-cols-4">
            {milestones.map((m) => (
              <div key={m._id} className="overflow-hidden rounded-2xl border border-[#e7e0d5] bg-white shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f3efe7]">
                  <img src={m.url} alt="Milestone" className="h-full w-full object-cover" />
                </div>

                <div className="p-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setViewer(m.url)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#ddd5c9] bg-white px-3 py-2 text-xs font-medium text-[#25372e] transition hover:bg-[#f7f3ed]"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(m)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-sky-700"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(m)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-100"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {viewer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setViewer(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[85vh] overflow-auto bg-[#f6f3ee] p-4 sm:p-6">
              <img src={viewer} alt="Preview" className="mx-auto max-h-[75vh] w-auto rounded-2xl object-contain" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ManageMilestones;