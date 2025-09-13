import { DebounceInput } from "react-debounce-input";
import "./App.css";
import Board from "./components/Board";
import { useState } from "react";

function App() {
  const [location, setLocation] = useState("");

  return (
    <>
      <DebounceInput
        debounceTimeout={1000}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="input location"
        style={{
          fontSize: "1.5rem",
          padding: "0.5rem 1rem",
        }}
      />
      <Board location={location} />
    </>
  );
}

export default App;
