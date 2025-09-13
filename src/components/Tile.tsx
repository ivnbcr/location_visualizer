import { Box, Paper, styled } from "@mui/material";

interface ItemProps {
  icon?: React.ReactElement;
  direction?: "NORTH" | "SOUTH" | "EAST" | "WEST";
  size?: number;
}

const Item = styled(Paper, {
  shouldForwardProp: (prop) => prop !== "size",
})<ItemProps>(({ theme, size = 100 }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
  width: size,
  height: size,
  justifyContent: "center",
  display: "flex",
  alignItems: "center",
}));

const getRotation = (direction?: ItemProps["direction"]) => {
  switch (direction) {
    case "NORTH":
      return "rotate(0deg)";
    case "EAST":
      return "rotate(90deg)";
    case "SOUTH":
      return "rotate(180deg)";
    case "WEST":
      return "rotate(270deg)";
    default:
      return "rotate(0deg)";
  }
};

export default function Tile({ icon, direction, size = 100 }: ItemProps) {
  return (
    <Item size={size}>
      {icon ? (
        <Box
          component="div"
          style={{
            transform: getRotation(direction),
            transition: "transform 0.2s",
          }}
        >
          {icon}
        </Box>
      ) : null}
    </Item>
  );
}
