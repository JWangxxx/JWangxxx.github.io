import { Link } from 'react-router-dom'

export default function StitchHome() {
  return (
    <main className="mx-auto flex min-h-screen max-w-container-max flex-col px-margin-mobile pb-28 pt-section-gap md:px-gutter md:pb-section-gap md:pt-section-gap">
      <section className="relative mt-12 grid flex-1 grid-cols-1 items-center gap-stack-lg md:mt-24 md:grid-cols-2">
        <div className="relative z-10 flex flex-col items-start gap-stack-md">
          <h1 className="max-w-lg font-headline-xl-mobile text-headline-xl-mobile leading-tight text-on-surface md:font-headline-xl md:text-headline-xl">
            I am Joanna.
            <br />
            <span className="relative inline-block text-primary">
              Welcome to my world!
              <span className="absolute bottom-0 left-0 -z-10 h-4 w-full -rotate-2 bg-tertiary-fixed-dim" />
            </span>
          </h1>
          <p className="mt-4 max-w-md border-l-4 border-secondary pl-4 font-body-lg text-body-lg text-on-surface-variant">
            Crafting digital experiences with a stable grid and wild decoration.
          </p>
          <Link
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-on-surface bg-secondary px-8 py-4 font-label-md text-label-md font-bold text-on-secondary shadow-[4px_4px_0px_#111c2d] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-105 hover:shadow-[6px_6px_0px_#111c2d] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#111c2d]"
            to="/contact"
          >
            Contact Me
            <span
              className="material-symbols-outlined text-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="perspective-1000 relative -ml-4 mt-12 flex h-[400px] w-full items-center justify-center md:ml-0 md:mt-0 md:h-[600px]">
          <div className="dot-grid absolute inset-0 right-10 top-10 h-3/4 w-3/4 rotate-3 rounded-xl border-2 border-on-surface bg-surface-container-lowest shadow-[6px_6px_0px_#111c2d]" />
          <div className="absolute right-0 top-20 h-48 w-48 rounded-full border-2 border-on-surface bg-primary shadow-[4px_4px_0px_#111c2d] mix-blend-multiply transition-all duration-500 hover:-translate-y-2 hover:shadow-[8px_8px_0px_#111c2d] md:h-64 md:w-64" />
          <div className="blob-shape animate-morph absolute bottom-20 left-10 h-40 w-40 border-2 border-on-surface bg-secondary opacity-90 shadow-[4px_4px_0px_#111c2d] mix-blend-multiply md:h-56 md:w-56" />
          <div className="absolute bottom-10 right-20 flex h-40 w-32 -rotate-12 transform items-center justify-center border-2 border-on-surface bg-tertiary-fixed-dim shadow-[4px_4px_0px_#111c2d] transition-transform duration-300 hover:rotate-0">
            <div className="relative mx-4 my-2 h-4 w-full rotate-45 transform bg-on-surface" />
            <div className="absolute mx-4 my-2 h-4 w-full -rotate-45 transform bg-on-surface" />
          </div>
          <div className="absolute left-1/4 top-10 h-12 w-24 -rotate-6 transform rounded-full border-2 border-on-surface bg-inverse-primary shadow-[4px_4px_0px_#111c2d]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transform">
            <svg
              className="h-full w-full text-on-surface drop-shadow-[2px_2px_0px_#111c2d]"
              fill="none"
              height="200"
              viewBox="0 0 200 200"
              width="200"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden={true}
            >
              <path
                d="M20 100 C 50 20, 80 180, 110 100 C 140 20, 170 180, 200 100"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="8"
              />
            </svg>
          </div>
        </div>
      </section>
    </main>
  )
}
