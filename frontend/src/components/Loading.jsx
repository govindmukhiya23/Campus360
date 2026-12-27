import React from "react";
import { FiLoader } from "react-icons/fi";

const Loading = () => {
  return (
    <div className="w-full h-[36vh] flex justify-center items-center flex-col gap-3">
      <FiLoader className="animate-spin text-cobalt w-6 h-6" />
      <span className="text-sm text-ink-muted">Loading</span>
    </div>
  );
};

export default Loading;
