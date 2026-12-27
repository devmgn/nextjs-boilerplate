import { expect, fn, userEvent } from "storybook/test";
import { Input } from "./input";
import preview from "../../../../.storybook/preview";

const meta = preview.meta({
  component: Input,
  args: {
    placeholder: "テキストを入力",
  },
});

export const Default = meta.story();

export const WithValue = meta.story({
  args: { defaultValue: "サンプルテキスト" },
});

export const ErrorState = meta.story({
  args: { isError: true, defaultValue: "エラー状態" },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "無効な入力" },
});

export const TypeTest = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    await userEvent.type(input, "テスト入力");
    await expect(input).toHaveValue("テスト入力");
  },
});

export const FocusTest = meta.story({
  args: {
    onFocus: fn<React.FocusEventHandler<HTMLInputElement>>(),
    onBlur: fn<React.FocusEventHandler<HTMLInputElement>>(),
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await expect(args.onFocus).toHaveBeenCalled();
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenCalled();
  },
});
