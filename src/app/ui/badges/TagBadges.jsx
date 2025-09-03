"use client";

const TagBadge = ({ label }) => {
  return (
    <span className="bg-indigo-600 text-white text-xs font-medium px-2 py-0.5 rounded-lg shadow">
      {label}
    </span>
  );
};

export default TagBadge;
