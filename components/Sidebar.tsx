export default function Sidebar({
  setSelectedCategory,
}: {
  setSelectedCategory: (category: string | null) => void;
}) {
  const categories = [
    {
      title: 'Frontend',
      color: 'bg-blue-500',
      items: [
        { name: 'CSS-Tricks', count: 3, color: 'bg-orange-500' },
        { name: 'Smashing Mag', count: 4, color: 'bg-red-500' },
        { name: 'Josh Comeau', count: 2, color: 'bg-purple-500' },
        { name: 'Kent C. Dodds', count: 2, color: 'bg-indigo-500' },
        { name: 'web.dev', count: 3, color: 'bg-teal-500' },
      ],
    },
    {
      title: 'Design',
      color: 'bg-pink-500',
      items: [
        { name: 'Sidebar.io', count: 5, color: 'bg-violet-500' },
        { name: 'NN Group', count: 2, color: 'bg-green-500' },
        { name: 'Figma Blog', count: 2, color: 'bg-pink-400' },
        { name: 'UX Collective', count: 2, color: 'bg-yellow-500' },
      ],
    },
    {
      title: 'Backend & DevOps',
      color: 'bg-green-600',
      items: [
        { name: 'Backend & DevOps', count: 8, color: 'bg-green-500' },
        { name: 'General Tech', count: 6, color: 'bg-gray-500' },
        { name: 'AI & ML', count: 8, color: 'bg-blue-400' },
      ],
    },
  ];

  return (
    <aside className="w-72 bg-white border-r border-gray-200 h-full py-4 px-3 overflow-y-auto text-sm">
      {/* TOP */}
      <div className="space-y-1">
        <button
          onClick={() => setSelectedCategory(null)}
          className="w-full flex justify-between items-center px-3 py-2 rounded-md bg-blue-50 text-blue-600 font-medium"
        >
          All Items
          <span className="text-xs">47</span>
        </button>

        <button className="w-full flex justify-between items-center px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100">
          Saved
          <span className="text-xs text-gray-400">12</span>
        </button>
      </div>

      {/* LABEL */}
      <div className="mt-6 mb-2 px-3 text-xs font-semibold text-gray-400 tracking-wide">
        CATEGORIES
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {categories.map((category, index) => (
          <div key={index}>
            {/* CATEGORY */}
            <button
              onClick={() => setSelectedCategory(category.title)}
              className="w-full flex items-center gap-2 px-3 mb-1 text-gray-600 hover:text-gray-900"
            >
              <span className={`w-2 h-2 rounded-full ${category.color}`}></span>
              <span className="text-sm font-medium">{category.title}</span>
            </button>

            {/* SUB ITEMS */}
            <div className="space-y-1 ml-4">
              {category.items.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCategory(item.name)}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-md text-gray-600 hover:bg-gray-100"
                >
                  <div className="flex items-center gap-2">
                    {/* COLORED ICON */}
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center text-[10px] text-white font-semibold ${item.color}`}
                    >
                      {item.name.charAt(0)}
                    </span>

                    <span>{item.name}</span>
                  </div>

                  <span className="text-xs text-gray-400">{item.count}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
