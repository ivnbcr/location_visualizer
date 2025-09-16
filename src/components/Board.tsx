import { Alert, Grid, Snackbar } from "@mui/material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import Tile from "./Tile";
import { useEffect, useState } from "react";
import { handleLocationInput, type Position } from "../utils/locationUtils";

type Props = {
  location: string;
};

function Board({ location }: Props) {
  const GRID_SIZE = 5; // 5x5 grid

  const [position, setPosition] = useState<Position>(
    translatePosition({ x: 0, y: 0, direction: "NORTH" })
  );

  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function translatePosition(position: Position): Position {
    // since origin (0,0) is at bottom-left, we need to translate the y-coordinate
    // to match the grid display where (0,0) is at top-left
    return {
      x: GRID_SIZE - 1 - position.x,
      y: position.y,
      direction: position.direction,
    };
  }

  useEffect(() => {
    if (!location) return;
    try {
      const inputPosition = handleLocationInput(location, GRID_SIZE);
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
          maxWidth: 1280,
          margin: "0 auto",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        {Array.from({ length: GRID_SIZE }).map((_, x) => (
          <Grid container key={x} direction="row" spacing={2}>
            {Array.from({ length: GRID_SIZE }).map((_, y) => {
              const isHere = x === position.x && y === position.y;
              return (
                <Tile
                  key={`${x}-${y}`}
                  icon={
                    isHere ? (
                      <DirectionsRunIcon sx={{ fontSize: 48 }} />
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
