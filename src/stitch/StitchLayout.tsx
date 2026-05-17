import { Link, Outlet } from 'react-router-dom'
import SplashCursor from '../components/slash_cursor.tsx'
import CrtLoader from './CrtLoader.tsx'
import StitchNav from './StitchNav.tsx'

export default function StitchLayout() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-surface-bright font-body-md text-body-md text-on-background antialiased selection:bg-primary-container selection:text-on-primary-container">
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING
        RAINBOW_MODE={false}
        COLOR="#A855F7"
      />
      <CrtLoader />
      <Link
        to="/"
        aria-label="Joanna home"
        className="fixed left-6 top-6 z-[55] inline-block rounded-xl border-2 border-on-surface bg-surface-container-lowest px-3 py-1 font-headline-sm text-headline-sm font-black text-on-surface shadow-[4px_4px_0px_#111c2d] dark:border-outline-variant dark:text-inverse-on-surface"
      >
        J
      </Link>
      <StitchNav />
      <div className="relative z-[55] min-h-screen">
        <Outlet />
      </div>
    </div>
  )
}
