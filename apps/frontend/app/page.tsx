export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">Polypulse Market</h1>
        <p className="text-xl mb-8">
          Prediction market for verified reviewers and testers
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Get Started
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition">
            Learn More
          </button>
        </div>
      </div>
    </main>
  );
}
