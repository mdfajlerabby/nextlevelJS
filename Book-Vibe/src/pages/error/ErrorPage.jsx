import React from "react";

const ErrorPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden text-white flex items-center justify-center px-6">


      {/* Main Content */}
      <div className="relative z-10 max-w-2xl text-center">

        <p className="mb-3 text-lg font-semibold text-indigo-400">
          Oops! Page not found
        </p>

        <h1
          className="
            text-[100px]
            sm:text-[100px]
            md:text-[180px]
            font-black
            leading-none
            tracking-tighter
            bg-gradient-to-r
            from-indigo-400
            via-purple-400
            to-pink-400
            bg-clip-text
            text-transparent
          "
        >
          404
        </h1>

        <h2 className="mt-1 text-3xl sm:text-4xl font-bold">
          Something went wrong.
        </h2>

        <p className="mt-4 text-base sm:text-lg leading-7 text-slate-400">
          The page you are looking for doesn't exist or may have been moved
          to another location.
        </p>

        <button
          onClick={() => (window.location.href = "/")}
          className="
            mt-8
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-gradient-to-r
            from-indigo-600
            to-purple-600
            px-7
            py-3.5
            text-base
            font-semibold
            text-white
            shadow-lg
            shadow-indigo-500/30
            transition
            duration-300
            hover:-translate-y-1
            hover:shadow-xl
            hover:shadow-indigo-500/40
            active:translate-y-0
          "
        >
          <span>←</span>
          Back to Home
        </button>

      </div>
    </div>
  );
};

export default ErrorPage;