import { Card } from "./card";
import preview from "../../../.storybook/preview";

const meta = preview.meta({
  component: Card,
  args: {
    children: "カードコンテンツ",
    style: { padding: "1rem" },
  },
});

export const Default = meta.story();
