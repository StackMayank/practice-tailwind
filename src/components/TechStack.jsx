const TechStack = ({ logos }) => {
  return (
    <section className="bg-black py-16 px-6">
      
      {/* Heading */}
      <div className="bg-gray-200 max-w-4xl mx-auto text-center p-10 rounded-xl mb-10 flex flex-col gap-5">
        <h1 className="text-3xl font-medium text-black">
          Here is my tech stack
        </h1>
        <p className="text-xl font-medium text-black mt-2">
          I build high-quality projects of all shapes and sizes
        </p>
        <div className="max-w-5xl mx-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6 place-items-center">
        {logos.map((logo) => (
          <div
            key={logo.id}
            className="bg-white p-4 rounded-xl shadow hover:scale-105 transition"
          >
            <img
              src={logo.img}
              alt="tech logo"
              className="h-15 w-15 object-contain"
            />
          </div>
        ))}
      </div>
      </div>
    </section>
  )
}

export default TechStack
