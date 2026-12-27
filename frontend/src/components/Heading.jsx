import React from "react";

const Heading = ({ title, subtitle, action }) => {
  return (
    <div className="flex flex-wrap justify-between items-end gap-4 w-full pb-4 mb-6 border-b border-[rgba(31,27,22,0.08)]">
      <div className="border-l-2 border-cobalt pl-3">
        <h1 className="font-medium text-2xl leading-tight tracking-[-0.02em] text-ink">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-ink-secondary mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
};

export default Heading;
