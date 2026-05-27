import { FaHeart } from "react-icons/fa";

export default function TemplateCard({template}) {
  return (
    <div className="
      bg-slate-900
      rounded-2xl
      overflow-hidden
      hover:scale-105
      transition
      duration-300">

      <img
        src={template.image}
        alt=""
        className="h-60 w-full object-cover"
      />

      <div className="p-4">

        <h3 className="font-bold text-lg">
          {template.movie}
        </h3>

        <p className="text-slate-400">
          {template.dialogue}
        </p>

        <div className="flex justify-between mt-3">

          <span>{template.actor}</span>

          <FaHeart />

        </div>

      </div>
    </div>
  );
}
