import React, { useSyncExternalStore } from "react"
import styled from "styled-components"

/**
 * Cinematic mode: whether `grow` figures (ScrollExpand) grow to fill the
 * window and hold the page as the reader scrolls to them. Off, each one sits
 * in the text with its own Expand button, as on a narrow screen. The choice
 * is the reader's, kept in localStorage so it holds across pages and visits;
 * narrow screens and reduced motion still keep it off whatever it says.
 *
 * Off by default, so a reader skimming (or a judge coming back to check
 * something) is never held by the page; the tour is one switch away.
 */
const DEFAULT_ON = false
const STORAGE_KEY = "wiki-cinematic-mode"

const listeners = new Set()
let current = null

const read = () => {
  if (current !== null) return current
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    current = saved === null ? DEFAULT_ON : saved === "on"
  } catch {
    current = DEFAULT_ON
  }
  return current
}

export const setCinematicMode = on => {
  current = on
  try {
    window.localStorage.setItem(STORAGE_KEY, on ? "on" : "off")
  } catch {
    // Private mode or storage off: it holds for this page view only.
  }
  for (const listener of listeners) listener()
}

const subscribe = listener => {
  listeners.add(listener)
  // Another tab changing it.
  const onStorage = e => {
    if (e.key !== STORAGE_KEY) return
    current = null
    listener()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

export const useCinematicMode = () => useSyncExternalStore(subscribe, read, () => DEFAULT_ON)

/**
 * The switch, for the top of a page with `grow` figures. Hidden where the
 * figures never grow anyway (narrow screens, reduced motion).
 */
export const CinematicToggle = () => {
  const on = useCinematicMode()
  return (
    <Row>
      <Switch type="button" role="switch" aria-checked={on} onClick={() => setCinematicMode(!on)}>
        <Track $on={on} aria-hidden="true" />
        <span>Cinematic mode</span>
      </Switch>
      <Hint>Figures expand and pause the page as you scroll.</Hint>
    </Row>
  )
}

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem 0.75rem;
  margin: 0 0 1rem;
  font-family: var(--font-body);
  font-size: 0.85rem;

  @media (max-width: 860px), (prefers-reduced-motion: reduce) {
    display: none;
  }
`

const Switch = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.1rem;
  border: 0;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  font-weight: 600;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 3px;
    border-radius: 4px;
  }
`

const Track = styled.span`
  position: relative;
  flex: none;
  width: 2.1rem;
  height: 1.2rem;
  border: 1px solid var(--color-text);
  border-radius: 999px;
  background: ${({ $on }) => ($on ? "var(--color-accent)" : "transparent")};
  transition: background 0.15s;

  &::after {
    content: "";
    position: absolute;
    top: 50%;
    left: ${({ $on }) => ($on ? "calc(100% - 0.95rem)" : "0.15rem")};
    width: 0.8rem;
    height: 0.8rem;
    border-radius: 50%;
    background: var(--color-text);
    transform: translateY(-50%);
    transition: left 0.15s;
  }
`

const Hint = styled.span`
  opacity: 0.7;
`
