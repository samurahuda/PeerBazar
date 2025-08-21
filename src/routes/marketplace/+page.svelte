<div class="min-h-screen bg-gradient-to-br from-pink-50 via-pink-100 to-pink-200 flex flex-col items-center justify-center p-8">
    <div class="text-center">
        <h1 class="text-8xl font-extrabold text-pink-600 tracking-wider shadow-lg animate-pulse">
            PeerBazar
        </h1>
        <p class="text-pink-500 text-xl mt-4 mb-12">
            Your one-stop marketplace.
        </p>

        <div class="flex justify-center gap-8">
            <a href="/marketplace/buyer/browse" class="px-10 py-4 bg-pink-500 text-white font-semibold rounded-full shadow-md hover:bg-pink-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-opacity-75">
                Enter as a Buyer
            </a>
            <a href="/marketplace/seller" class="px-10 py-4 bg-white text-pink-600 font-semibold rounded-full shadow-md hover:bg-pink-50 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-opacity-75">
                Enter as a Seller
            </a>
        </div>
    </div>
</div>

<style>
    @keyframes pulse {
        0%, 100% {
            opacity: 1;
            text-shadow: 0 0 10px rgba(219, 39, 119, 0.3);
        }
        50% {
            opacity: 0.9;
            text-shadow: 0 0 20px rgba(219, 39, 119, 0.6);
        }
    }
    .animate-pulse {
        animation: pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
</style>