import React from 'react';

const Categories = () => {
  const categories = [
    { name: "Biscuits", emoji: "🍪", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Biscuits" },
    { name: "Namkeen", emoji: "🥨", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Namkeen" },
    { name: "Tea", emoji: "🍵", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Tea" },
    { name: "Oil", emoji: "🛢️", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Oil" },
    { name: "Detergent", emoji: "🧺", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Detergent" },
    { name: "Soap", emoji: "🧼", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Soap" },
    { name: "Shampoo", emoji: "🧴", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Shampoo" },
    { name: "Daily Use Products", emoji: "🏠", img: "https://via.placeholder.com/300x200/e5e7eb/166534?text=Daily+Use" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-gray-50">
      <div className="flex justify-between items-center mb-8 px-2">
        <h2 className="text-3xl font-bold text-gray-800">Our Product Categories</h2>
        <button className="text-green-600 font-semibold flex items-center gap-1 hover:text-green-700">
          View All →
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-2">
        {categories.map((cat, index) => (
          <div 
            key={index} 
            className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition-all duration-300 group cursor-pointer"
          >
            <div className="h-40 bg-gray-100 flex items-center justify-center relative">
              <img 
                src={cat.img} 
                alt={cat.name}
                className="h-28 w-28 object-contain group-hover:scale-110 transition-transform"
              />
            </div>
            <div className="p-4 text-center">
              <p className="font-semibold text-gray-800 text-lg">{cat.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;