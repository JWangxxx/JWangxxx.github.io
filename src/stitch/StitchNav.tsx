import { Link, NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'

const bounce =
  'transition-all duration-300 cubic-bezier(0.34, 1.56, 0.64, 1)'

function DesktopNavLink({
  to,
  end,
  children,
}: {
  to: string
  end?: boolean
  children: ReactNode
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'font-headline-sm text-headline-sm font-bold',
          bounce,
          isActive
            ? 'text-secondary underline decoration-[4px] underline-offset-4 dark:text-secondary-fixed'
            : 'text-on-surface hover:text-secondary hover:-translate-y-0.5 dark:text-inverse-on-surface dark:hover:text-secondary-fixed',
        ].join(' ')
      }
    >
      {children}
    </NavLink>
  )
}

function MobileNavLink({
  to,
  end,
  icon,
  label,
}: {
  to: string
  end?: boolean
  icon: string
  label: string
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'font-bold flex flex-col items-center',
          isActive ? 'text-secondary' : 'text-on-surface',
        ].join(' ')
      }
    >
      <span className="material-symbols-outlined mb-1">{icon}</span>
      {label}
    </NavLink>
  )
}

export default function StitchNav() {
  return (
    <>
      <nav className="fixed top-6 right-6 z-[55] hidden max-w-fit items-center gap-stack-md rounded-full border-2 border-on-surface bg-surface-container-lowest px-6 py-2 shadow-[4px_4px_0px_#111c2d] dark:border-outline-variant dark:bg-inverse-surface md:flex">
        <ul className="flex items-center gap-6">
          <li>
            <DesktopNavLink to="/" end>
              Home
            </DesktopNavLink>
          </li>
          <li>
            <DesktopNavLink to="/about">About</DesktopNavLink>
          </li>
          <li>
            <DesktopNavLink to="/portfolio">Portfolio</DesktopNavLink>
          </li>
          <li>
            <DesktopNavLink to="/contact">Contact</DesktopNavLink>
          </li>
        </ul>
        <Link
          className={`ml-4 rounded-full border-2 border-on-surface bg-primary px-6 py-3 font-label-md text-label-md font-bold text-on-primary shadow-[4px_4px_0px_#111c2d] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#111c2d] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#111c2d]`}
          to="/contact"
        >
          Let&apos;s Talk
        </Link>
      </nav>

      <div className="fixed bottom-0 z-[55] flex w-full justify-around border-t-2 border-on-surface bg-surface-container-lowest p-4 shadow-[0_-4px_0px_#111c2d] md:hidden">
        <MobileNavLink to="/" end icon="home" label="Home" />
        <MobileNavLink to="/about" icon="person" label="About" />
        <MobileNavLink to="/portfolio" icon="work" label="Portfolio" />
        <MobileNavLink to="/contact" icon="mail" label="Contact" />
      </div>
    </>
  )
}
