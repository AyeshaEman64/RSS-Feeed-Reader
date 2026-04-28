type Feed = {
  isRead: boolean;
  domain: string;
  source: string;
  time: string;
  title: string;
  description: string;
  category: string;
};

type FeedCardProps = {
  feed: Feed;
  markAsRead?: () => void;
};

export default function FeedCard({ feed, markAsRead }: FeedCardProps) {
  const getCategoryStyle = (category: string): string => {
    switch (category) {
      case 'Design':
        return 'bg-purple-100 text-purple-600';
      case 'Backend & DevOps':
        return 'bg-green-100 text-green-600';
      case 'Frontend':
        return 'bg-blue-100 text-blue-600';
      case 'AI':
        return 'bg-pink-100 text-pink-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="py-4 border-b border-gray-200 relative">
      {/* unread dot */}
      {!feed.isRead && (
        <span className="absolute left-0 top-6 w-2 h-2 bg-blue-500 rounded-full"></span>
      )}

      <div className="ml-4">
        {/* source + time */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
          {/* favicon */}
          <img
            src={`https://www.google.com/s2/favicons?domain=${feed.domain}&sz=32`}
            alt="icon"
            className="w-4 h-4 rounded-sm"
          />

          <span>
            {feed.source} • {feed.time}
          </span>
        </div>

        {/* title */}
        <h2 className="text-sm font-semibold text-gray-900 mb-1">
          {feed.title}
        </h2>

        {/* description */}
        <p className="text-xs text-gray-600 line-clamp-2">{feed.description}</p>

        {/* bottom row */}
        <div className="flex justify-between items-center mt-2">
          <span
            className={`text-xs px-2 py-0.5 rounded ${getCategoryStyle(
              feed.category,
            )}`}
          >
            {feed.category}
          </span>
        </div>
      </div>
    </div>
  );
}
