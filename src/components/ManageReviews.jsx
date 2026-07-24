import { useEffect, useState } from 'react';
import { adminApi } from '../api/adminApi.js';

function RequiredMark() {
  return <span className="text-red-500 ml-0.5">*</span>;
}

// Simple 1-5 clickable star input, used in both the create form and card edit view.
function StarRatingInput({ value, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className="text-2xl leading-none"
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          <span className={n <= value ? 'text-amber-400' : 'text-gray-300'}>★</span>
        </button>
      ))}
    </div>
  );
}

// getReviews response shape isn't confirmed -- this handles either a bare
// array or a { reviews: [...] } wrapper.
function unwrapList(data, key) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data[key])) return data[key];
  return [];
}

const EMPTY_FORM = { serviceName: '', rating: 5, review: '' };

export default function ManageReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getReviews();
      setReviews(unwrapList(data, 'reviews'));
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.serviceName.trim() || !form.review.trim()) {
      setError('Service name and review text are required');
      return;
    }

    setCreating(true);
    setError('');
    try {
      const res = await adminApi.createReview(form);
      setReviews((prev) => [res.review, ...prev]);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.message || 'Failed to create review');
    } finally {
      setCreating(false);
    }
  };

  const handleFieldSave = async (id, fields) => {
    try {
      const res = await adminApi.updateReview(id, fields);
      setReviews((prev) => prev.map((r) => (r._id === id ? res.review : r)));
    } catch (err) {
      setError(err.message || 'Failed to update review');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await adminApi.deleteReview(id);
      setReviews((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete review');
    }
  };

  if (loading) {
    return <p className="text-sm text-gray-500">Loading reviews...</p>;
  }

  return (
    <div>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-2 mb-4">
          {error}
        </div>
      )}

      {/* Create form */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-gray-200 rounded-xl p-5 mb-6 shadow-sm"
      >
        <h3 className="text-sm font-semibold text-gray-800 mb-4">Add review</h3>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 mb-1">
            Service name<RequiredMark />
          </label>
          <input
            type="text"
            placeholder="e.g. Home Cleaning"
            value={form.serviceName}
            onChange={(e) => setForm((f) => ({ ...f, serviceName: e.target.value }))}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2"
          />
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 mb-1">
            Rating<RequiredMark />
          </label>
          <StarRatingInput value={form.rating} onChange={(rating) => setForm((f) => ({ ...f, rating }))} />
        </div>

        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-500 mb-1">
            Review<RequiredMark />
          </label>
          <textarea
            placeholder="Review text"
            value={form.review}
            onChange={(e) => setForm((f) => ({ ...f, review: e.target.value }))}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2"
            rows={3}
          />
        </div>

        <button
          type="submit"
          disabled={creating}
          className="w-full sm:w-auto text-xs font-semibold bg-orange-500 text-white px-5 py-2.5 rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
        >
          {creating ? 'Creating...' : '+ Add Review'}
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reviews.map((review) => (
          <ReviewCard
            key={review._id}
            review={review}
            onFieldSave={(fields) => handleFieldSave(review._id, fields)}
            onDelete={() => handleDelete(review._id)}
          />
        ))}
      </div>

      {reviews.length === 0 && (
        <p className="text-sm text-gray-400">No reviews yet. Add one above.</p>
      )}
    </div>
  );
}

function ReviewCard({ review, onFieldSave, onDelete }) {
  const [serviceName, setServiceName] = useState(review.serviceName);
  const [rating, setRating] = useState(review.rating);
  const [text, setText] = useState(review.review);

  useEffect(() => {
    setServiceName(review.serviceName);
    setRating(review.rating);
    setText(review.review);
  }, [review.serviceName, review.rating, review.review]);

  const dirty =
    serviceName !== review.serviceName || rating !== review.rating || text !== review.review;

  const commit = () => {
    if (!dirty) return;
    onFieldSave({ serviceName, rating, review: text });
  };

  return (
    <div className="bg-white border border-gray-200  p-5 shadow-sm ml-3">
      <input
        type="text"
        value={serviceName}
        onChange={(e) => setServiceName(e.target.value)}
        onBlur={commit}
        className="w-full text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg px-2 py-1.5 mb-3"
      />

      <div className="mb-3">
        <StarRatingInput value={rating} onChange={setRating} />
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={commit}
        rows={3}
        className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 mb-2"
      />

      {dirty && (
        <button onClick={commit} className="text-xs font-semibold text-orange-600 hover:text-orange-700 mb-2 block">
          Save changes
        </button>
      )}

      <div className="flex justify-end pt-1 border-t border-gray-100 mt-2">
        <button onClick={onDelete} className="text-xs text-red-500 hover:text-red-700">
          Delete
        </button>
      </div>
    </div>
  );
}