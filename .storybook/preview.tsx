import { faker } from "@faker-js/faker/locale/ja";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";
import locale from "axe-core/locales/ja.json";
import addonMsw from "msw-storybook-addon";
import { SbProvider } from "./sb-provider";

export default definePreview({
  tags: ["autodocs"],
  parameters: {
    controls: {
      matchers: {
        color: /(?:background|color)$/iu,
        date: /Date$/iu,
      },
    },
    a11y: {
      config: {
        // @ts-expect-error axe-core's types wrongly require `fail` in every check message
        locale,
      },
      // @see https://storybook.js.org/docs/writing-tests/accessibility-testing#configure-accessibility-tests-with-the-test-addon
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
  beforeEach() {
    faker.seed(1);
  },
  decorators: [
    (Story) => (
      <SbProvider>
        <Story />
      </SbProvider>
    ),
  ],
  addons: [addonA11y(), addonDocs(), addonMsw()],
});
