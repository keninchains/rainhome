import { useState } from "react";

import { generate } from "./lib/generate";

import { ClockIcon } from "./components/heroicons/ClockIcon";
import { Clock } from "./components/Clock";

import { Task } from "./components/Task";
import { Plus } from "./components/heroicons/Plus";

export type Task = {
  checked: boolean;
  description: string;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  return (
    <div className="min-h-screen bg-black pb-56 text-white">
      <div className="mx-auto w-4xl">
        <h1 className="py-4 text-4xl font-semibold">rh</h1>
        <div className="flex items-center justify-between py-2 text-2xl">
          <div>{generate()}</div>
          <div className="flex items-center gap-2 text-gray-600">
            <ClockIcon />
            <div>
              <Clock />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 py-4 text-2xl text-gray-600">
          <h2>atividades</h2>
          <button className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-600 px-2 py-1 transition hover:border-gray-400 hover:text-gray-400">
            <Plus />
            <p>adicionar</p>
          </button>
        </div>
        <ul className="flex flex-col gap-2">
          {tasks.map((task, index) => (
            <li key={index}>
              <Task task={task} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
