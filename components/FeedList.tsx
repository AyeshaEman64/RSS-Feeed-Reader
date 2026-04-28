import FeedCard from "./FeedCard";

export default function FeedList({ feeds=[], setFeeds }) {
  
  const markAsRead = (id) => {
    const updated = feeds.map(feed =>
      feed.id === id ? { ...feed, isRead: true } : feed
    );
    setFeeds(updated);
  };

  return (
    <div className="space-y-4">
      {feeds.map(feed => (
        <FeedCard key={feed.id} feed={feed} markAsRead={markAsRead} />
      ))}
    </div>
  );
}