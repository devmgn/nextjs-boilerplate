import { expect } from "storybook/test";
import { Field } from "./field";
import preview from "../../../../.storybook/preview";
import { Input } from "../input";

const meta = preview.meta({
  component: Field,
  args: {
    render: (props) => <Input {...props} />,
    label: "フィールドラベル",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    const label = canvas.getByText("フィールドラベル");
    const input = canvas.getByRole("textbox");
    await expect(label).toHaveAttribute("for", input.id);
  },
});

export const WithErrorMessage = meta.story({
  args: {
    errorMessage: "この項目は必須です。",
  },
  play: async ({ canvas }) => {
    const error = canvas.getByText("この項目は必須です。");
    await expect(error).toBeInTheDocument();

    const input = canvas.getByRole("textbox");
    await expect(input).toHaveClass("text-destructive");
  },
});

export const WithDisabledInput = meta.story({
  args: {
    render: (props) => <Input {...props} disabled />,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    await expect(input).toBeDisabled();
  },
});

export const WithoutLabel = meta.story({
  // Case without a label.
  render: () => (
    <Field
      render={(props) => <Input {...props} aria-label="ラベルなし入力" />}
    />
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    await expect(input).not.toHaveAttribute("id");
  },
});
