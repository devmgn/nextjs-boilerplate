import { FaceIcon } from "@radix-ui/react-icons";
import { expect, fn, userEvent } from "storybook/test";
import { SvgIcon } from "./svg-icon";
import preview from "../../../.storybook/preview";

const meta = preview.meta({
  component: SvgIcon,
  args: {
    icon: FaceIcon,
    label: "Face icon",
    size: "md",
    onClick: fn<React.MouseEventHandler<SVGSVGElement>>(),
  },
  argTypes: {
    size: {
      options: ["xs", "sm", "md", "lg", "xl"],
      control: { type: "inline-radio" },
    },
  },
});

export const Default = meta.story();

export const ExtraSmall = meta.story({
  args: { size: "xs" },
});

export const Small = meta.story({
  args: { size: "sm" },
});

export const Large = meta.story({
  args: { size: "lg" },
});

export const ExtraLarge = meta.story({
  args: { size: "xl" },
});

export const Decorative = meta.story({
  // Without a label, the icon is treated as decorative (aria-hidden).
  render: (args) => <SvgIcon icon={args.icon} size={args.size} />,
  play: async ({ canvasElement }) => {
    const icon = canvasElement.querySelector("svg");
    await expect(icon).toHaveAttribute("aria-hidden", "true");
  },
});

export const ClickTest = meta.story({
  play: async ({ args, canvas }) => {
    const icon = canvas.getByRole("img", { name: "Face icon" });
    await userEvent.click(icon);
    await expect(args.onClick).toHaveBeenCalled();
    await expect(icon).toHaveAttribute("aria-hidden", "false");
    await expect(icon).toHaveAttribute("focusable", "false");
  },
});
