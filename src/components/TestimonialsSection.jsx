export default function TestimonialsSection() {
  return (
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Thousands of stories of growth
          </h2>
          <p className="text-gray-600">
            Find out how our Learners transformed their careers after learning
            with us.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-2xl shadow-md">
          <p className="text-5xl text-blue-600 mb-4">“</p>
          <p className="text-gray-700 mb-4">
            “As a senior engineer I have specially reviewed the System Design
            content and live classes and found it more on the implementation
            side instead of theoretical concepts, which helps to work in a
            real-time environment.”
          </p>
          <div className="flex items-center space-x-4">
            <img
              src="https://via.placeholder.com/60"
              alt="Prem Kumar"
              className="w-14 h-14 rounded-full"
            />
            <div>
              <h4 className="font-semibold text-gray-800">Prem Kumar</h4>
              <p className="text-gray-500 text-sm">Software Engineer</p>
              <a
                href="#"
                className="text-blue-600 text-sm hover:underline mt-1 inline-block"
              >
                View Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
