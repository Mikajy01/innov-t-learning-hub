import React from 'react'

const Loading = () => {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="w-12 h-12 border-4 border-[var(--text-secondary-1)] border-t-transparent rounded-full animate-spin" />
    </div>
  );
};
export default Loading