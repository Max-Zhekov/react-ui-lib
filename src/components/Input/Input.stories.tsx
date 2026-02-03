import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Input, type InputProps } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Label",
    placeholder: "Type something...",
    clearable: true,
    disabled: false,
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

function ControlledTemplate(args: Omit<InputProps, "value" | "onChange">) {
  const [value, setValue] = useState("");
  return (
    <div style={{ width: 360 }}>
      <Input {...args} value={value} onChange={setValue} />
    </div>
  );
}

export const Text: Story = {
  render: (args) => <ControlledTemplate {...args} type="text" />,
};

export const Number: Story = {
  render: (args) => <ControlledTemplate {...args} type="number" />,
  args: {
    placeholder: "123",
  },
};

export const PasswordWithToggle: Story = {
  render: (args) => <ControlledTemplate {...args} type="password" />,
  args: {
    placeholder: "Enter password",
    clearable: true,
  },
};

export const NotClearable: Story = {
  render: (args) => <ControlledTemplate {...args} type="text" />,
  args: {
    clearable: false,
  },
};

export const WithError: Story = {
  render: (args) => <ControlledTemplate {...args} type="text" />,
  args: {
    error: "This field is required",
  },
};

export const Disabled: Story = {
  render: (args) => <ControlledTemplate {...args} type="text" />,
  args: {
    disabled: true,
    placeholder: "Disabled input",
  },
};
