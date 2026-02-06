import Intro from "./components/Intro"
import Cards from "./components/Cards"
import { projects } from "./data/Data"
import TechStack from "./components/TechStack"
import { TechLogo } from "./data/Data"

const App = () => {
  return (
    <>
    {/* section 1 */}
      <Intro />

      {/* section 2 */}
      <section className="bg-gray-800 py-12 px-6">
        <h1 className="text-3xl font-medium text-white text-center">
          These are my <span className="text-green-400 underline italic">projects</span>
        </h1>

        <p className="text-xl text-white text-center mt-2">
          I build high-quality projects of all shapes and sizes
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {projects.map(project => (
            <Cards key={project.id} {...project} />
          ))}
        </div>
      </section>

      {/* section 3 */} 
       <TechStack logos={TechLogo} />
    </>
  )
}

export default App
