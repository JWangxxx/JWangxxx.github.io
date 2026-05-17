import StitchFooter from '../StitchFooter.tsx'

export default function StitchAbout() {
  return (
    <>
      <main className="mx-auto max-w-container-max overflow-hidden px-margin-mobile pb-28 pt-32 md:px-gutter md:pb-section-gap">
        <section className="relative mb-section-gap flex flex-col items-center gap-stack-lg md:flex-row">
          <div className="relative z-10 w-full md:w-1/2">
            <h1 className="font-headline-xl mb-6 leading-tight text-headline-xl">
              Shaping <br />
              <span className="relative inline-block text-primary">
                Ideas
                <span className="absolute bottom-1 left-0 -z-10 h-[8px] w-full bg-secondary-fixed" />
              </span>{' '}
              <br />
              Into Form.
            </h1>
            <p className="max-w-md font-body-lg text-body-lg text-on-surface-variant">
              I am Joanna. A designer obsessed with the intersection of stable grids
              and wild, geometric joy. This is my journey in shapes and systems.
            </p>
          </div>
          <div className="pattern-dots pop-shadow-solid relative flex h-[500px] w-full items-center justify-center rounded-xl border-2 border-on-surface bg-surface-container-highest md:w-1/2">
            <div className="absolute h-64 w-64 -translate-x-12 translate-y-12 animate-pulse rounded-full border-2 border-on-surface bg-primary opacity-90 mix-blend-multiply" />
            <div className="absolute h-56 w-56 translate-x-12 -translate-y-12 rotate-12 rounded-lg border-2 border-on-surface bg-secondary opacity-90 mix-blend-multiply shadow-[4px_4px_0px_#111c2d] transition-transform duration-500 hover:rotate-45" />
            <div className="pop-shadow-solid z-20 flex h-32 w-32 items-center justify-center rounded-full border-4 border-on-surface bg-tertiary-fixed">
              <span className="font-headline-lg text-headline-lg font-black text-on-surface">
                J
              </span>
            </div>
          </div>
        </section>

        <section className="mb-section-gap grid grid-cols-1 gap-stack-lg md:grid-cols-12">
          <div className="pattern-stripes pop-shadow-solid group relative overflow-hidden rounded-xl border-2 border-on-surface bg-surface-container-lowest p-8 md:col-span-8">
            <div className="absolute inset-0 bg-surface-container-lowest/80 transition-opacity group-hover:opacity-60" />
            <div className="relative z-10">
              <div className="pop-shadow-solid mb-6 flex h-12 w-12 items-center justify-center rounded-lg border-2 border-on-surface bg-tertiary">
                <span
                  className="material-symbols-outlined text-on-tertiary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  architecture
                </span>
              </div>
              <h2 className="font-headline-lg mb-4 text-headline-lg">Philosophy</h2>
              <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
                Design is not just making things look pretty. It&apos;s about
                structuring chaos. I believe in a &quot;stable grid, wild decoration&quot;
                approach. Strong foundational architecture allows for expressive,
                tactile, and unapologetically bold moments that resonate with users on a
                visceral level.
              </p>
            </div>
          </div>

          <div className="pop-shadow-solid flex flex-col justify-between rounded-xl border-2 border-on-surface bg-primary p-8 text-on-primary transition-transform duration-300 hover:-translate-y-2 md:col-span-4">
            <div>
              <h3 className="font-headline-md mb-2 text-headline-md">Focus</h3>
              <ul className="mt-6 space-y-4">
                <li className="flex items-center gap-3 border-b-2 border-on-primary/20 pb-2 font-body-md text-body-md">
                  <span className="material-symbols-outlined">category</span> Design
                  Systems
                </li>
                <li className="flex items-center gap-3 border-b-2 border-on-primary/20 pb-2 font-body-md text-body-md">
                  <span className="material-symbols-outlined">touch_app</span>{' '}
                  Micro-Interactions
                </li>
                <li className="flex items-center gap-3 font-body-md text-body-md">
                  <span className="material-symbols-outlined">brush</span> Visual
                  Identity
                </li>
              </ul>
            </div>
            <div className="pop-shadow-solid mt-8 flex h-16 w-16 items-center justify-center self-end rounded-full border-2 border-on-surface bg-on-primary">
              <span className="material-symbols-outlined text-primary">star</span>
            </div>
          </div>

          <div className="pop-shadow-solid rounded-xl border-2 border-on-surface bg-secondary-fixed p-8 md:col-span-12">
            <h2 className="font-headline-lg mb-8 text-headline-lg text-on-surface">
              The Trajectory
            </h2>
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="absolute left-0 top-6 hidden h-1 w-full bg-on-surface md:block" />
              <div className="relative z-10 pt-4 md:pt-0">
                <div className="absolute -left-2 top-1.5 h-4 w-4 rounded-full border-2 border-on-surface bg-primary md:left-auto md:top-5 md:mx-auto" />
                <div className="pl-6 md:mt-12 md:pl-0">
                  <span className="font-label-md mb-1 block uppercase tracking-wider text-label-md text-secondary">
                    2018 - The Spark
                  </span>
                  <h4 className="font-headline-sm mb-2 text-headline-sm">
                    Architecture Degree
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Learning how spaces flow and structures stand. The foundation of
                    grid thinking.
                  </p>
                </div>
              </div>
              <div className="relative z-10 pt-4 md:pt-0">
                <div className="absolute -left-2 top-1.5 h-4 w-4 rounded-full border-2 border-on-surface bg-tertiary md:left-auto md:top-5 md:mx-auto" />
                <div className="pl-6 md:mt-12 md:pl-0">
                  <span className="font-label-md mb-1 block uppercase tracking-wider text-label-md text-secondary">
                    2021 - The Pivot
                  </span>
                  <h4 className="font-headline-sm mb-2 text-headline-sm">
                    Digital Transition
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Moving from physical bricks to digital pixels. Applying structural
                    logic to UI.
                  </p>
                </div>
              </div>
              <div className="relative z-10 pt-4 md:pt-0">
                <div className="absolute -left-2 top-1.5 h-4 w-4 rounded-full border-2 border-on-surface bg-secondary md:left-auto md:top-5 md:mx-auto" />
                <div className="pl-6 md:mt-12 md:pl-0">
                  <span className="font-label-md mb-1 block uppercase tracking-wider text-label-md text-secondary">
                    Present - The Sandbox
                  </span>
                  <h4 className="font-headline-sm mb-2 text-headline-sm">
                    Independent Designer
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Crafting bold, geometric identities for startups that want to stand
                    out.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <StitchFooter />
    </>
  )
}
