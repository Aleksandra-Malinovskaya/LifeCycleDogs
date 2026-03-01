import { useState } from "react";
import "./App.css";
import { Galery } from "./components/Galery";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Galery />
    </>
  );
}

export default App;
