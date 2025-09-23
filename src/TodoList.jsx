import { Trash2, Circle, CircleDot } from "lucide-react"

export default function TodoList({ tasks, onToggle, onDelete }) {
    return (
        <ul className="px-6 space-y-4 mt-4">
            {tasks.map(item => (
              <li key={item.id} className="flex items-center justify-between">
                <button className="flex items-center gap-3 group"
                  onClick={() => onToggle(item.id)}
                >
                  {item.done ? (
                    <CircleDot className="h-3.5 w-3.5 text-[#9F4FEA] transition group-hover:opacity-90" />
                  ) : (
                    <Circle className="h-3.5 w-3.5 text-[#9F9FB3] transition group-hover:text-[#7C86A2]" />
                  )}

                  <span
                  className={[
                    "text-lg",
                    item.done
                      ? "line-through text-[#9AA3B2]"
                      : "text-[#6B7280] group-hover:text-[#4B5563]"
                  ].join(" ")}>
                    {item.text}
                  </span>
                </button>

                <button className="p-1.5 rounded-md hover:bg-gray-100"
                  onClick={() => onDelete(item.id)}
                ><Trash2 className="h-4 w-4 opacity-70 hover:opacity-100" /></button>
              </li>
            ))}
        </ul>
    )
}