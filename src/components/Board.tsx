import { Alert, Grid, Snackbar } from "@mui/material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import Tile from "./Tile";
import { useEffect, useState } from "react";
import { handleLocationInput } from "../utils/locationUtils";

type prop = {
  location: string;
};

function Board({ location }: prop) {
  const GRID_SIZE = 5; // 5x5 grid

  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    try {
      handleLocationInput(location, GRID_SIZE);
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
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <Grid container key={i} direction="row" spacing={2}>
            {Array.from({ length: GRID_SIZE }).map((_, j) => {
              return (
                <Tile
                  key={`${i}-${j}`}
                  icon={i === 2 && j === 2 ? <DirectionsRunIcon /> : undefined}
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
