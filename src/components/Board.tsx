import { Alert, Grid, Snackbar } from "@mui/material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import Tile from "./Tile";
import { useEffect, useState } from "react";
import { handleLocationInput, type Position } from "../utils/locationUtils";

type prop = {
  gridSize?: number;
  location: string;
};

function Board({ location, gridSize = 5 }: prop) {
  const [position, setPosition] = useState<Position>(
    translatePosition({ x: 0, y: 0, direction: "NORTH" })
  );

  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function translatePosition(position: Position): Position {
    return {
      x: gridSize - 1 - position.x,
      y: position.y,
      direction: position.direction,
    };
  }

  const tileSize = 600 / gridSize;
  console.log("TILE SIZE:", tileSize);

  useEffect(() => {
    if (!location) return;
    try {
      const inputPosition = handleLocationInput(location, gridSize);
      setPosition(translatePosition(inputPosition));
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      }
      setOpen(true);
    }
  }, [location]);

  return (
    <>
      <Grid
        container
        spacing={2}
        justifyContent="center"
        sx={{
          maxWidth: 1300,
          margin: "0 auto",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        {Array.from({ length: gridSize }).map((_, x) => (
          <Grid container key={x} direction="row" spacing={2}>
            {Array.from({ length: gridSize }).map((_, y) => {
              const isHere = x === position.x && y === position.y;
              return (
                <Tile
                  key={`${x}-${y}`}
                  size={tileSize}
                  icon={
                    isHere ? (
                      <DirectionsRunIcon sx={{ fontSize: tileSize * 0.9 }} />
                    ) : undefined
                  }
                  direction={isHere ? position.direction : undefined}
                />
              );
            })}
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={open}
        onClose={() => setOpen(false)}
        autoHideDuration={2000}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="error" sx={{ width: "100%" }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </>
  );
}

export default Board;
