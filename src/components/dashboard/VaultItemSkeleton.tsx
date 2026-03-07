'use client';

import { Shimmer } from "../ui/shimmer";

export default function VaultItemSkeleton() {
  return (
    <div className="relative bg-gray-800/40 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/50 flex flex-col">
      <Shimmer />
      
      {/* Header Section */}
      <div className="p-4 border-b border-gray-700/50">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0 space-y-2">
            <div className="h-6 w-2/3 bg-gray-700/50 rounded-md" />
            <div className="h-4 w-1/3 bg-gray-700/50 rounded-md" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 space-y-4 flex-1">
        {/* Username Field */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="h-4 w-16 bg-gray-700/50 rounded-md" />
          </div>
          <div className="h-8 bg-gray-700/50 rounded-lg" />
        </div>

        {/* Password Field */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="h-4 w-16 bg-gray-700/50 rounded-md" />
          </div>
          <div className="h-8 bg-gray-700/50 rounded-lg" />
        </div>

        {/* Notes Field */}
        <div>
          <div className="h-4 w-12 bg-gray-700/50 rounded-md mb-1.5" />
          <div className="h-20 bg-gray-700/50 rounded-lg" />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto px-4 py-3 bg-gray-700/20">
        <div className="h-3 w-24 bg-gray-700/50 rounded-md" />
      </div>
    </div>
  );
}
