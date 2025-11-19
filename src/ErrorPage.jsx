import React from 'react';

const ErrorPage = () => {
    return (
       <div className="min-h-screen w-full bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center px-6">

      <div className="relative text-center max-w-xl">

        {/* Glowing Background Orb */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-orange-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>

        {/* Card */}
        <div className="relative backdrop-blur-xl bg-white/60 shadow-xl border border-white/30 rounded-3xl p-12 animate-fadeIn">

          <h1 className="text-[120px] md:text-[150px] font-extrabold text-gray-800 drop-shadow-lg leading-none animate-float ">
            404
          </h1>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-4">
            Oops! Page Not Found
          </h2>

          <p className="text-gray-600 mt-3 mb-8">
            The page you are looking for may have been removed, renamed, or is temporarily unavailable.
          </p>

          <button
            onClick={() => (window.location.href = "/")}
            className="bg-orange-500 text-white px-10 py-3 rounded-xl text-lg font-semibold shadow-md hover:bg-orange-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Go Back Home
          </button>
        </div>

        {/* Decorative Lines */}
        <div className="absolute bottom-[-40px] right-[-40px] w-24 h-24 border-4 border-orange-300 rounded-full animate-spin-slow opacity-50"></div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.2s ease-out forwards;
        }

        @keyframes spinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spinSlow 12s linear infinite;
        }
      `}</style>
    </div>

    );
};

export default ErrorPage;