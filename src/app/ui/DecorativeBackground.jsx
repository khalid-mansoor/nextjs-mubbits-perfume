"use client";

const DecorativeBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-32 left-20 w-40 h-40 bg-rose-200/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-40 right-32 w-48 h-48 bg-pink-200/10 rounded-full blur-2xl"></div>
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-purple-200/10 rounded-full blur-2xl"></div>
    </div>
  );
};

export default DecorativeBackground;
