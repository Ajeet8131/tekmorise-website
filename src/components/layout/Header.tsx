import { NavClient } from './NavClient'

/**
 * Global site header — Server Component shell.
 * All interactivity (scroll state, mega menu, mobile nav) lives in NavClient.
 */
export function Header() {
  return <NavClient />
}
