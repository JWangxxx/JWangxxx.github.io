import StitchFooter from '../StitchFooter.tsx'

export default function StitchPortfolio() {
  return (
    <>
      <main className="mx-auto min-h-screen max-w-container-max px-margin-mobile pb-28 pt-32 md:px-gutter md:pb-section-gap">
        <header className="mb-section-gap">
          <h1 className="font-headline-xl-mobile mb-stack-md text-headline-xl-mobile text-on-surface md:font-headline-xl md:text-headline-xl">
            Selected Works
          </h1>
          <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
            A collection of geometric explorations, digital interactions, and brutalist
            interfaces.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-stack-lg md:grid-cols-2 lg:grid-cols-3">
          <article className="pop-shadow-pink group flex cursor-pointer flex-col rounded-lg border-2 border-on-surface bg-surface-container-lowest p-stack-sm transition-all duration-300">
            <div className="relative mb-stack-md flex aspect-square items-center justify-center overflow-hidden rounded border-2 border-on-surface bg-surface-container-high">
              <div className="h-24 w-24 scale-100 transform rounded-full border-4 border-on-surface bg-primary transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute bottom-4 right-4 h-12 w-12 rotate-12 border-2 border-on-surface bg-secondary" />
            </div>
            <div className="flex flex-grow flex-col justify-between px-stack-sm pb-stack-sm">
              <div>
                <h3 className="font-headline-sm mb-1 text-headline-sm text-on-surface">
                  Orbit
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Generative UI System
                </p>
              </div>
              <div className="mt-stack-md flex gap-2">
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  Web
                </span>
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  Motion
                </span>
              </div>
            </div>
          </article>

          <article className="pop-shadow-amber group flex cursor-pointer flex-col rounded-lg border-2 border-on-surface bg-surface-container-lowest p-stack-sm transition-all duration-300 lg:translate-y-8">
            <div className="relative mb-stack-md flex aspect-square items-center justify-center overflow-hidden rounded border-2 border-on-surface bg-surface-container-high">
              <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-2 p-4">
                <div className="border-2 border-on-surface bg-tertiary-fixed" />
                <div className="bg-transparent" />
                <div className="border-2 border-on-surface bg-primary-fixed" />
                <div className="bg-transparent" />
                <div className="rotate-45 transform border-2 border-on-surface bg-secondary-fixed transition-transform duration-500 group-hover:rotate-90" />
                <div className="bg-transparent" />
                <div className="border-2 border-on-surface bg-surface-tint" />
                <div className="bg-transparent" />
                <div className="border-2 border-on-surface bg-error" />
              </div>
            </div>
            <div className="flex flex-grow flex-col justify-between px-stack-sm pb-stack-sm">
              <div>
                <h3 className="font-headline-sm mb-1 text-headline-sm text-on-surface">
                  Gridlock
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Brutalist Framework
                </p>
              </div>
              <div className="mt-stack-md flex gap-2">
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  UX
                </span>
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  System
                </span>
              </div>
            </div>
          </article>

          <article className="pop-shadow-emerald group flex cursor-pointer flex-col rounded-lg border-2 border-on-surface bg-surface-container-lowest p-stack-sm transition-all duration-300">
            <div className="relative mb-stack-md flex aspect-square items-center justify-center overflow-hidden rounded border-2 border-on-surface bg-surface-container-high bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-surface-variant to-surface-container-high">
              <span className="font-headline-xl text-headline-xl absolute left-4 top-4 opacity-20">
                03
              </span>
              <div className="flex h-16 w-32 items-center rounded-full bg-on-surface px-2 transition-all duration-500 group-hover:w-40">
                <div className="h-12 w-12 rounded-full bg-surface" />
              </div>
            </div>
            <div className="flex flex-grow flex-col justify-between px-stack-sm pb-stack-sm">
              <div>
                <h3 className="font-headline-sm mb-1 text-headline-sm text-on-surface">
                  Toggle
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Component Library
                </p>
              </div>
              <div className="mt-stack-md flex gap-2">
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  UI
                </span>
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  Code
                </span>
              </div>
            </div>
          </article>

          <article className="pop-shadow-amber group flex cursor-pointer flex-col rounded-lg border-2 border-on-surface bg-surface-container-lowest p-stack-sm transition-all duration-300 lg:col-span-2">
            <div className="relative mb-stack-md flex aspect-[2/1] items-center justify-center overflow-hidden rounded border-2 border-on-surface bg-surface-container-high">
              <div className="flex h-full w-full flex-col">
                <div className="h-1/2 origin-top scale-y-100 transform border-b-2 border-on-surface bg-primary transition-transform duration-500 group-hover:scale-y-110" />
                <div className="flex h-1/2">
                  <div className="w-1/3 border-r-2 border-on-surface bg-secondary" />
                  <div className="w-2/3 bg-tertiary-fixed" />
                </div>
              </div>
            </div>
            <div className="flex flex-grow flex-col justify-between px-stack-sm pb-stack-sm">
              <div>
                <h3 className="font-headline-sm mb-1 text-headline-sm text-on-surface">
                  Horizon
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Editorial Layouts
                </p>
              </div>
              <div className="mt-stack-md flex gap-2">
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  Print
                </span>
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  Digital
                </span>
              </div>
            </div>
          </article>

          <article className="pop-shadow-pink group flex cursor-pointer flex-col rounded-lg border-2 border-on-surface bg-surface-container-lowest p-stack-sm transition-all duration-300 lg:translate-y-8">
            <div className="relative mb-stack-md flex aspect-square items-center justify-center overflow-hidden rounded border-2 border-on-surface bg-surface-container-high p-8">
              <div className="flex h-full w-full animate-[spin_10s_linear_infinite] items-center justify-center rounded-full border-4 border-dashed border-on-surface group-hover:animate-[spin_2s_linear_infinite]">
                <div className="h-1/2 w-1/2 rounded-full bg-on-surface" />
              </div>
            </div>
            <div className="flex flex-grow flex-col justify-between px-stack-sm pb-stack-sm">
              <div>
                <h3 className="font-headline-sm mb-1 text-headline-sm text-on-surface">
                  Spin
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Interactive Logo
                </p>
              </div>
              <div className="mt-stack-md flex gap-2">
                <span className="rounded border-2 border-on-surface bg-surface-variant px-2 py-1 font-label-md text-[10px] uppercase text-on-surface">
                  Brand
                </span>
              </div>
            </div>
          </article>
        </div>
      </main>
      <StitchFooter />
    </>
  )
}
