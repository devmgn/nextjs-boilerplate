import { Spinner } from "./spinner";
import preview from "../../../.storybook/preview";

const meta = preview.meta({
  component: Spinner,
  args: {
    showTrack: true,
  },
});

export const PresetSizes = meta.story({
  args: {
    size: "md",
  },
  argTypes: {
    size: {
      control: { type: "inline-radio" },
      options: ["sm", "md", "lg", "xl"],
    },
  },
});

export const CustomSize = meta.story({
  args: {
    size: 36,
  },
  argTypes: {
    size: {
      control: { type: "number", min: 12, max: 128, step: 4 },
    },
  },
});
