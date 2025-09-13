import { Grid } from "@mui/material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import Tile from "./Tile";

function Board() {
  const gridSize = 5; // 5x5 grid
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
        {Array.from({ length: gridSize }).map((_, i) => (
          <Grid container key={i} direction="row" spacing={2}>
            {Array.from({ length: gridSize }).map((_, j) => {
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
    </>
  );
}

export default Board;
