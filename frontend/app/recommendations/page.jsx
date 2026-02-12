export default function RecommendationsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Personalized Recommendations</h1>
      <p className="text-gray-700 mb-6 text-center">
        Take our quiz to find the best travel experiences tailored to you.
      </p>
      <button className="bg-amber-500 text-white px-6 py-3 rounded-full hover:bg-amber-600">
        Start Quiz
      </button>
    </div>
  );
}