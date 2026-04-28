'use client';

import { useState } from 'react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import FeedList from '../components/FeedList';

import { feeds as initialFeeds } from '../data/feeds';

export default function Home() {
  const [feeds, setFeeds] = useState(initialFeeds);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mark read logic
  const markAllRead = () => {
    const updated = feeds.map((feed) => ({
      ...feed,
      isRead: true,
    }));
    setFeeds(updated);
  };

  //  FILTER LOGIC
  const filteredFeeds = feeds.filter((feed) => {
    const matchesCategory =
      !selectedCategory ||
      feed.category === selectedCategory ||
      feed.source === selectedCategory;
    const matchesSearch =
      feed.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feed.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  //Refresh feeds
  const refreshFeeds = () => {
    // simulate "new data fetch"
    const refreshed = [...initialFeeds].map((feed) => ({
      ...feed,
      time: 'Just now', // simulate update
    }));

    setFeeds(refreshed);
  };

  return (
    <main className="h-screen flex flex-col bg-gray-100">
      <Navbar setSearchQuery={setSearchQuery} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar setSelectedCategory={setSelectedCategory} />

        <section className="flex-1 flex flex-col bg-gray-50 px-6 py-4 overflow-y-auto">
          <TopBar markAllRead={markAllRead} refreshFeeds={refreshFeeds} />
          {/* USE FILTERED FEEDS */}
          <FeedList feeds={filteredFeeds} setFeeds={setFeeds} />
        </section>
      </div>
    </main>
  );
}
