import React from "react";
import { FiInbox } from "react-icons/fi";

const NoData = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 bg-card border border-[rgba(31,27,22,0.08)] rounded-xl my-6 text-center">
      <div className="w-10 h-10 rounded-lg bg-raised flex items-center justify-center mb-3">
        <FiInbox className="w-5 h-5 text-ink-muted" />
      </div>
      <p className="text-sm font-medium text-ink">
        {title || "No records found"}
      </p>
    </div>
  );
};

export default NoData;
