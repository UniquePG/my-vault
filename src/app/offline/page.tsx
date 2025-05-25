'use client'
export default function Offline() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">You&apos;re Offline</h1>
        <p className="text-gray-400 mb-8">
          Please check your internet connection and try again
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded-lg transition-colors"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
