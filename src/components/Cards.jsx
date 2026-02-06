import { Github } from "lucide-react"
import Border from "./Border"

const Cards = ({ img, title, description }) => {
  return (
    <div className="bg-gray-700 rounded-2xl p-6 flex flex-col items-center gap-5 text-white w-full max-w-sm">
      
      <div className="bg-white rounded-xl h-20 w-32 overflow-hidden">
        <img src={img} alt={title} className="h-full w-full object-cover" />
      </div>

      <Border>
        <h2 className="text-lg font-semibold">{title}</h2>
      </Border>

      <p className="text-sm text-center text-gray-200">
        {description}
      </p>

      <a
        href="#"
        className="bg-green-400 text-black px-4 py-2 rounded flex items-center gap-2 font-semibold"
      >
        <Github size={18} />
        View on GitHub
      </a>

    </div>
  )
}

export default Cards
