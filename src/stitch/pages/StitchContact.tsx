import StitchFooter from '../StitchFooter.tsx'

const AVATAR_TILE =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMTgiIGZpbGw9IiNlOWRkZmYiIHN0cm9rZT0iIzExMWMyZCIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+'

export default function StitchContact() {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 overflow-x-hidden"
        aria-hidden
      >
        <div className="contact-blob bg-primary-fixed left-[-50px] top-[-100px] h-[300px] w-[300px] rounded-full" />
        <div className="contact-blob bg-secondary-fixed bottom-[10%] right-[-100px] h-[400px] w-[400px] rounded-full" />
        <div className="contact-blob bg-tertiary-fixed left-[20%] top-[40%] h-[250px] w-[250px] rounded-full" />
      </div>

      <main className="relative mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-container-max flex-col items-center justify-center px-margin-mobile pb-28 pt-32 md:px-gutter md:pb-section-gap">
        <div className="relative z-10 grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-12">
          <div className="col-span-1 mb-8 flex flex-col items-center md:col-span-12">
            <div
              className="contact-pop-shadow mb-6 flex h-32 w-32 items-center justify-center rounded-full border-4 border-on-surface bg-repeat"
              style={{
                backgroundImage: `url("${AVATAR_TILE}")`,
              }}
            >
              <span className="font-headline-xl text-headline-xl font-black text-on-surface">
                J
              </span>
            </div>
            <h1 className="font-headline-xl-mobile mb-4 text-center text-headline-xl-mobile md:font-headline-xl md:text-headline-xl">
              Let&apos;s build something wild.
            </h1>
            <p className="max-w-xl text-center font-body-lg text-body-lg text-on-surface-variant">
              Drop me a line or find me on the digital playground.
            </p>
          </div>

          <div className="contact-pop-shadow col-span-1 flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-on-surface bg-surface-container-lowest p-6 transition-colors hover:bg-surface-container md:col-span-4">
            <div className="contact-pop-shadow flex h-16 w-16 items-center justify-center rounded-full border-2 border-on-surface bg-secondary-container">
              <span className="material-symbols-outlined text-3xl text-on-secondary-container">
                forum
              </span>
            </div>
            <h3 className="text-center font-headline-sm text-headline-sm">WeChat</h3>
            <span className="rounded-full border border-outline-variant bg-surface-container-high px-3 py-1 font-label-md text-label-md text-on-surface-variant">
              @joanna_design
            </span>
          </div>

          <div className="contact-pop-shadow col-span-1 flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-on-surface bg-surface-container-lowest p-6 transition-colors hover:bg-surface-container md:col-span-4">
            <div className="contact-pop-shadow flex h-16 w-16 items-center justify-center rounded-full border-2 border-on-surface bg-primary-container">
              <span className="material-symbols-outlined text-3xl text-on-primary-container">
                code
              </span>
            </div>
            <h3 className="text-center font-headline-sm text-headline-sm">GitHub</h3>
            <span className="rounded-full border border-outline-variant bg-surface-container-high px-3 py-1 font-label-md text-label-md text-on-surface-variant">
              github.com/joanna
            </span>
          </div>

          <div className="contact-pop-shadow col-span-1 flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-on-surface bg-surface-container-lowest p-6 transition-colors hover:bg-surface-container md:col-span-4">
            <div className="contact-pop-shadow flex h-16 w-16 items-center justify-center rounded-full border-2 border-on-surface bg-tertiary-container">
              <span className="material-symbols-outlined text-3xl text-on-tertiary-container">
                auto_awesome
              </span>
            </div>
            <h3 className="text-center font-headline-sm text-headline-sm">
              Xiaohongshu
            </h3>
            <span className="rounded-full border border-outline-variant bg-surface-container-high px-3 py-1 font-label-md text-label-md text-on-surface-variant">
              ID: 8847291
            </span>
          </div>

          <div className="col-span-1 mt-8 flex justify-center md:col-span-12">
            <button
              type="button"
              className="contact-pop-shadow flex items-center gap-3 rounded-full border-2 border-on-surface bg-primary px-8 py-4 font-headline-sm text-headline-sm text-on-primary"
            >
              <span className="material-symbols-outlined">mail</span>
              hello@joanna.design
            </button>
          </div>
        </div>
      </main>
      <StitchFooter />
    </>
  )
}
