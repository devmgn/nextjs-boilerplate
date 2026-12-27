import { expect, fn, userEvent } from "storybook/test";
import { Button } from "./button";
import preview from "../../../.storybook/preview";

const meta = preview.meta({
  component: Button,
  args: {
    children: "Button",
    onClick: fn<React.MouseEventHandler<HTMLButtonElement>>(),
  },
  argTypes: {
    variant: {
      options: [
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
      ],
      control: { type: "inline-radio" },
    },
    size: {
      options: ["default", "sm", "lg", "icon"],
      control: { type: "inline-radio" },
    },
  },
});

export const Default = meta.story();

export const Destructive = meta.story({
  args: { variant: "destructive" },
});

export const Outline = meta.story({
  args: { variant: "outline" },
});

export const Secondary = meta.story({
  args: { variant: "secondary" },
});

export const Ghost = meta.story({
  args: { variant: "ghost" },
});

export const Link = meta.story({
  args: { variant: "link" },
});

export const SmallSize = meta.story({
  args: { size: "sm" },
});

export const LargeSize = meta.story({
  args: { size: "lg" },
});

export const IconSize = meta.story({
  args: { size: "icon", children: "✕" },
});

export const Disabled = meta.story({
  args: { disabled: true },
});

export const ClickTest = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole("button"));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const DisabledClickTest = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button");
    await expect(button).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});
