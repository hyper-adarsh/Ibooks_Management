import React from 'react'

 function Bookschild({ title, subtitle, authors, language, image }) {
  return (
    <div className="bg-+ shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition">
      <img src={image} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold">{title}</h2>
        {subtitle && <h3 className="text-md text-gray-600">{subtitle}</h3>}
        <p className="text-sm text-gray-700 mt-1">
          <strong>Author:</strong> {authors?.join(", ") || "Unknown"}
        </p>
        <p className="text-sm text-gray-700">
          <strong>Language:</strong> {language?.toUpperCase() || "N/A"}
        </p>
      </div>
    </div>
  );
}
export default Bookschild
