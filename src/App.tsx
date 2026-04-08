import { generate } from "./lib/generate";

import { ClockIcon } from "./components/heroicons/ClockIcon";
import { Clock } from "./components/Clock";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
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
      </div>
    </div>
  );
}
