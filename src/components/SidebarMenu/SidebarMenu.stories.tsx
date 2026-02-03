import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { SidebarMenu, type MenuItem } from "./SidebarMenu";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    title: "Menu",
    width: 320,
  },
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

const oneLevelItems: MenuItem[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "settings", label: "Settings" },
];

const twoLevelItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    children: [
      { id: "overview", label: "Overview" },
      { id: "reports", label: "Reports" },
    ],
  },
  {
    id: "account",
    label: "Account",
    children: [
      { id: "profile", label: "Profile" },
      { id: "security", label: "Security" },
    ],
  },
  { id: "help", label: "Help" },
];

export const Closed: Story = {
  args: {
    open: false,
    items: oneLevelItems,
    onClose: () => {},
  },
};

export const OpenOneLevel: Story = {
  args: {
    open: true,
    items: oneLevelItems,
    onClose: () => {},
  },
};

export const OpenTwoLevels: Story = {
  args: {
    open: true,
    items: twoLevelItems,
    onClose: () => {},
    defaultExpandedIds: ["dashboard"],
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <div style={{ padding: 24 }}>
        <button type="button" onClick={() => setOpen(true)}>
          Open sidebar
        </button>

        <SidebarMenu
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          items={twoLevelItems}
          defaultExpandedIds={["dashboard"]}
        />
      </div>
    );
  },
};
