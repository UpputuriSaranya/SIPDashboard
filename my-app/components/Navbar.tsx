"use client";

import React from "react";
import Link from "next/link";

const Navbar: React.FC = () => {
  return (
    <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
        <span>Main Section</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900">Current Page</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end mr-2">
          <span className="text-sm font-semibold text-slate-900">Admin User</span>
          <span className="text-xs text-slate-500 font-medium">admin@sip.com</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 font-bold">
          A
        </div>
        <Link 
          href="/login" 
          className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
        >
          Sign Out
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;