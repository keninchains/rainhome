import type { Task } from "../App";

export function Task({ task }: { task: Task }) {
  return (
    <div
      className={`flex items-center gap-6 rounded-2xl border p-6 text-xl ${task.checked ? "border-stone-950 bg-stone-950" : "border-stone-900 bg-stone-900 transition hover:border-stone-700"}`}
    >
      <div className="debug size-8 shrink-0 cursor-pointer rounded-full"></div>
      <p className={`${task.checked ? "text-stone-700 line-through" : ""}`}>
        {task.description}
      </p>
    </div>
  );
}
