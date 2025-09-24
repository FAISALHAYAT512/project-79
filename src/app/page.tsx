export default function HomePage() {
  return (
    <div className="text-center space-y-8">
      <section>
        <h1 className="text-4xl font-bold text-red-600">Welcome to Faisal Fitness 🏋️‍♂️</h1>
        <p className="mt-3 text-lg text-gray-700">
          Your journey to a healthier and stronger life starts here. Explore fitness programs, tips, and nutrition advice.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Strength Training</h3>
          <p className="mt-2 text-gray-600">Build muscle, increase endurance, and stay fit.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Yoga & Flexibility</h3>
          <p className="mt-2 text-gray-600">Improve flexibility, reduce stress, and enhance wellbeing.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-red-500">Nutrition Plans</h3>
          <p className="mt-2 text-gray-600">Personalized diet plans to complement your fitness journey.</p>
        </div>
      </section>
    </div>
  );
}
