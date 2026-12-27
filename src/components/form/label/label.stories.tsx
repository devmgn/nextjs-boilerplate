import { Label } from "./label";
import preview from "../../../../.storybook/preview";

const meta = preview.meta({
  component: Label,
  args: {
    children: "ラベルテキスト",
  },
});

export const Default = meta.story();
