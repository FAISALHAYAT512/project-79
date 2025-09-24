export default function ProgramsPage() {
  const programs = [
    { name: "Beginner Strength Program", duration: "4 weeks" },
    { name: "Advanced Muscle Building", duration: "8 weeks" },
    { name: "Yoga & Mindfulness", duration: "6 weeks" },
    { name: "Weight Loss Challenge", duration: "12 weeks" },
    { name: "Full Body HIIT", duration: "5 weeks" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-red-600 mb-6">🏃‍♂️ Our Programs</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {programs.map((program, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-2xl hover:shadow-xl transition">
            <h2 className="text-xl font-semibold">{program.name}</h2>
            <p className="mt-2 text-gray-700">Duration: {program.duration}</p>
            <button className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Join Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
