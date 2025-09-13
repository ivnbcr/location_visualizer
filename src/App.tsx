import TextField from "@mui/material/TextField";
import "./App.css";
import Board from "./components/Board";
import { useState } from "react";

function App() {
  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Enter") {
      console.log("Enter pressed:", locationInput);
      setLocation(locationInput.trim());
    }
  }

  const [locationInput, setLocationInput] = useState("");
  const [location, setLocation] = useState("");

  return (
    <>
      <TextField
        id="location"
        label="input location"
        variant="standard"
        sx={{ mb: 3 }}
        onKeyDown={onKeyDown}
        onChange={(e) => setLocationInput(e.target.value)}
      />
      <Board location={location} />
    </>
  );
}

export default App;
