export type Direction = "NORTH" | "SOUTH" | "EAST" | "WEST";

export interface Position {
  x: number;
  y: number;
  direction: Direction;
}

export function handleLocationInput(input: string, gridSize: number): Position {
  if (!input.trim()) {
    throw new Error("Input cannot be empty.");
  }

  const trimmedInput = input.trim();

  // Regex (case-sensitive, uppercase only)
  const regex = /^([0-9]+),([0-9]+)\s+(NORTH|SOUTH|EAST|WEST)$/;

  const match = trimmedInput.match(regex);

  if (!match) {
    throw new Error(
      "Invalid format. Please use 'X,Y DIRECTION' (e.g., '1,2 NORTH'). Ensure the direction is in uppercase."
    );
  }

  const x = parseInt(match[1], 10);
  const y = parseInt(match[2], 10);
  const direction = match[3];

  if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) {
    throw new Error(
      `Coordinates out of bounds. X and Y must be between 0 and ${
        gridSize - 1
      }.`
    );
  }

  return { x, y, direction: direction as Direction };
}
