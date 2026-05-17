export default function StitchFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-container-max flex-col items-center justify-between gap-stack-lg border-t-2 border-on-surface bg-surface-container-low px-margin-mobile py-section-gap md:flex-row md:px-gutter">
      <div className="flex flex-col items-center md:items-start">
        <span className="font-headline-md text-headline-md mb-2 font-black text-primary">
          J
        </span>
        <p className="text-center font-body-md text-body-md text-on-surface-variant md:text-left">
          © 2024 Joanna — Crafted with joy and geometry.
        </p>
      </div>
      <ul className="flex items-center gap-6 font-body-md text-body-md text-on-surface-variant">
        <li>
          <a className="hover:text-secondary inline-block transition-colors duration-200 active:scale-95" href="#">
            GitHub
          </a>
        </li>
        <li>
          <a className="hover:text-secondary inline-block transition-colors duration-200 active:scale-95" href="#">
            WeChat
          </a>
        </li>
        <li>
          <a className="hover:text-secondary inline-block transition-colors duration-200 active:scale-95" href="#">
            Xiaohongshu
          </a>
        </li>
      </ul>
    </footer>
  )
}
