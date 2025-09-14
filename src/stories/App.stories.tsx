import React from "react";
import App from "../App";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof App> = {
  title: "Login/App",
  component: App,
  tags: ["autodocs"],
};

export default meta;

export const Default: StoryObj<typeof App> = {
  args: {},
};
