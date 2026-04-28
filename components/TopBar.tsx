export default function FeedHeader({ markAllRead, refreshFeeds }) {
  return (
    <div className="border-b pb-3 mb-4 flex justify-between items-center">

      <h1 className="text-lg text-gray-900 font-semibold">
        All Items <span className="text-gray-400 text-sm ml-2">47 unread</span>
      </h1>

      <div className="flex items-center gap-2">

        <button className="px-3 py-1 text-sm border rounded hover:bg-gray-100 text-gray-600 border-gray-200">
          Newest
        </button>

        {/* 🔥 REFRESH BUTTON */}
        <button
          onClick={refreshFeeds}
          className="px-3 py-1 text-sm border rounded hover:bg-gray-100 text-gray-600 border-gray-200"
        >
          Refresh
        </button>

        <button
          onClick={markAllRead}
          className="px-3 py-1 text-sm border rounded hover:bg-gray-100 text-gray-600 border-gray-200"
        >
          Mark all read
        </button>

      </div>
    </div>
  );
}