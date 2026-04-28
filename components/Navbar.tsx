import { Search } from 'lucide-react';

export default function Navbar({
  setSearchQuery,
}: {
  setSearchQuery: (query: string) => void;
}) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-md">FP</div>
          <span className="text-[17px] font-semibold text-gray-900">
            Frontpage
          </span>
        </div>
        <nav className="flex items-center gap-2 text-sm font-medium">
          <button className="px-4 py-2 rounded-lg bg-gray-100 text-gray-900">
            Feed
          </button>
          <button className="px-4 py-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition">
            Digest
          </button>
          <button className="px-4 py-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition">
            Discover
          </button>
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-80 h-11 border border-gray-200 rounded-xl flex items-center px-3 gap-2 bg-white">
          <Search size={17} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search articles..."
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 text-sm outline-none placeholder:text-gray-400"
          />
          <span className="px-2 py-0.5 text-xs border border-gray-200 rounded-md text-gray-400 bg-gray-50">
            /
          </span>
        </div>
        <button className="w-11 h-11 border border-gray-200 rounded-xl text-gray-600 text-xl hover:bg-gray-50">
          +
        </button>
        <button className="w-10 h-10 rounded-full bg-violet-500 text-white text-sm font-semibold">
          MS
        </button>
      </div>
    </header>
  );
}
