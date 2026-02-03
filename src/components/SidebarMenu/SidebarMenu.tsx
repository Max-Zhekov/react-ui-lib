import { useMemo, useState } from "react";
import styles from "./SidebarMenu.module.css";

export type MenuItem = {
  id: string;
  label: string;
  children?: MenuItem[];
  onClick?: () => void;
};

export type SidebarMenuProps = {
  open: boolean;
  onClose: () => void;
  items: MenuItem[];
  title?: string;
  width?: number;
  defaultExpandedIds?: string[];
};

export function SidebarMenu({
  open,
  onClose,
  items,
  title = "Menu",
  width = 320,
  defaultExpandedIds = [],
}: SidebarMenuProps) {
  const initialSet = useMemo(
    () => new Set(defaultExpandedIds),
    [defaultExpandedIds],
  );
  const [expandedIds, setExpandedIds] = useState<Set<string>>(initialSet);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.children?.length) {
      toggleExpanded(item.id);
      return;
    }
    item.onClick?.();
  };

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        style={{ width }}
        aria-hidden={!open}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close sidebar">
            ×
          </button>
        </div>

        <nav className={styles.nav}>
          <ul className={styles.list}>
            {items.map((item) => {
              const hasChildren = !!item.children?.length;
              const expanded = expandedIds.has(item.id);

              return (
                <li key={item.id} className={styles.item}>
                  <button
                    type="button"
                    className={styles.itemButton}
                    onClick={() => handleItemClick(item)}>
                    <span>{item.label}</span>
                    {hasChildren ? (
                      <span className={styles.chevron}>
                        {expanded ? "▾" : "▸"}
                      </span>
                    ) : null}
                  </button>

                  {hasChildren && expanded ? (
                    <ul className={styles.subList}>
                      {item.children!.map((child) => (
                        <li key={child.id} className={styles.subItem}>
                          <button
                            type="button"
                            className={styles.subItemButton}
                            onClick={() => handleItemClick(child)}>
                            {child.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
