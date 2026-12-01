import { Heading } from "./components/Heading";
import "./styles/global.css";
import "./styles/theme.css";

export function App() {
  console.log("Oi");

  return (
    <>
      <Heading> Hello World 1! </Heading>
      <Heading> Hello World 2! </Heading>
      <Heading> Hello World 3! </Heading>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
      </p>
    </>
  );
}
