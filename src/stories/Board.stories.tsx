import type { Meta, StoryFn } from "@storybook/react-vite";
import Board from "../components/Board";

export default {
  title: "Components/Board",
  component: Board,
  argTypes: {
    location: { control: "text" },
    gridSize: { control: { type: "number" } },
  },
} as Meta<typeof Board>;

const Template: StoryFn<typeof Board> = (args) => <Board {...args} />;

export const Default = Template.bind({});
Default.args = {
  location: "2,2 NORTH",
};

export const AtInitialPostion = Template.bind({});
AtInitialPostion.args = {
  location: "0,0 NORTH",
};

export const DirectionTest = Template.bind({});
DirectionTest.args = {
  location: "4,4 WEST",
};

export const XInputOutOfBounds = Template.bind({});
XInputOutOfBounds.args = {
  location: "5,0 NORTH",
};

export const YInputOutOfBounds = Template.bind({});
YInputOutOfBounds.args = {
  location: "0,5 NORTH",
};

export const InvalidDirectionInput = Template.bind({});
InvalidDirectionInput.args = {
  location: "0,0 North",
};

export const InvalidInput = Template.bind({});
InvalidInput.args = {
  location: "Invalid Input",
};
