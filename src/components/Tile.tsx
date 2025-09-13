import { Box, Paper, styled } from "@mui/material";

interface ItemProps {
  icon?: React.ReactElement;
}

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
  width: 100,
  height: 100,
  justifyContent: "center",
  display: "flex",
  alignItems: "center",
}));

export default function Tile({ icon }: ItemProps) {
  return <Item>{icon ? <Box component="div">{icon}</Box> : null}</Item>;
}
