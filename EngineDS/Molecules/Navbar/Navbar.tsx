"use client";

import { useId, useState } from "react";
import { Anchor, type AnchorProps } from "@/EngineDS/Atoms/Anchor/Anchor";
import "./navbar.css";

export interface NavbarProps {
  links: AnchorProps[];
}

export const Navbar = ({ links }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();

  return (
    <nav className="engine-navbar" aria-label="Main">
      <button
        type="button"
        className="engine-navbar__toggle"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
      >
        Menu
      </button>
      <ul id={listId} className="engine-navbar__list">
        {links.map((link) => (
          <li key={link.id}>
            <Anchor
              {...link}
              onClick={(event) => {
                link.onClick?.(event);
                setIsOpen(false);
              }}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};
