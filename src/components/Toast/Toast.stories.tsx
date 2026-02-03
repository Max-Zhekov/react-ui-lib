import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Toast, type ToastProps, type ToastType } from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    type: {
      control: "select",
      options: ["success", "info", "warning", "error"] satisfies ToastType[],
    },
    duration: { control: "number" },
    closable: { control: "boolean" },
  },
  args: {
    type: "info",
    title: "Notification",
    message: "This is a toast message",
    duration: 0,
    closable: true,
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Info: Story = {};

export const Success: Story = {
  args: {
    type: "success",
    title: "Success",
    message: "Your changes have been saved",
  },
};

export const Warning: Story = {
  args: {
    type: "warning",
    title: "Warning",
    message: "Please double-check the entered values",
  },
};

export const Error: Story = {
  args: {
    type: "error",
    title: "Error",
    message: "Something went wrong. Try again later",
  },
};

export const DifferentDurations: Story = {
  render: () => {
    const [t1, setT1] = useState(true);
    const [t2, setT2] = useState(true);
    const [t3, setT3] = useState(true);

    return (
      <>
        {t1 ? (
          <Toast
            type="info"
            title="1s"
            message="Closes in 1 second"
            duration={1000}
            closable
            onClose={() => setT1(false)}
          />
        ) : null}

        {t2 ? (
          <Toast
            type="success"
            title="3s"
            message="Closes in 3 seconds"
            duration={3000}
            closable
            onClose={() => setT2(false)}
          />
        ) : null}

        {t3 ? (
          <Toast
            type="warning"
            title="6s"
            message="Closes in 6 seconds"
            duration={6000}
            closable
            onClose={() => setT3(false)}
          />
        ) : null}
      </>
    );
  },
};

export const PlaygroundInteractive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    const show = () => setOpen(true);
    const close = () => setOpen(false);

    return (
      <div style={{ padding: 24 }}>
        <button type="button" onClick={show}>
          Show toast
        </button>

        {open ? <Toast {...(args as ToastProps)} onClose={close} /> : null}
      </div>
    );
  },
};
