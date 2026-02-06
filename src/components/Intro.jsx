import img from "../assets/react.svg"
import { MoveRight } from "lucide-react"

const Intro = () => {
  return (
    <section className="bg-linear-to-b from-gray-900 to-gray-600 min-h-[70vh] text-white px-6 py-10 flex flex-col gap-6">
      
      <img src={img} alt="React logo" className="h-14 w-14" />

      <h1 className="text-4xl font-bold">
        Hi, I am a React
        <span className="text-green-400 underline block italic">
          Developer
        </span>
      </h1>

      <h3 className="text-2xl font-light">My Name is Mayank</h3>

      <ol className="list-decimal ml-6 text-sm space-y-1">
        <li>I like Vite, Webpack not so much</li>
        <li>Lets make the web interactive</li>
        <li>Building cool UIs with React</li>
      </ol>

      <button className="bg-green-400 text-black w-fit px-4 py-2 rounded flex items-center gap-3 font-semibold">
        Hire Me
        <MoveRight size={18} />
      </button>

    </section>
  )
}

export default Intro
