import React from "react";

export default function CreditBadge({credits=0}){
  return (
    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white px-3 py-1 rounded-full font-medium">
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 1v22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
      <span>{credits}</span>
    </div>
  );
}
