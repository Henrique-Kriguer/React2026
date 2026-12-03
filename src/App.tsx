import { TimerIcon } from "lucide-react";
import { Heading } from "./components/Heading";
import "./styles/global.css";
import "./styles/theme.css";

export function App() {
  return (
    <>
      <Heading>
        Hello world !
        <button>
          <TimerIcon />
        </button>
      </Heading>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
      </p>
    </>
  );
}
