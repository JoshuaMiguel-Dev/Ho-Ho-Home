import { appName } from './config/app';

export function App() {
  return (
    <div className="min-h-dvh bg-cream text-cocoa flex flex-col">
      <header className="bg-pine text-cream border-b-[2.5px] border-cocoa px-4 py-3">
        <div className="mx-auto max-w-md flex items-center justify-between">
          <h1 className="text-[20px] font-semibold text-cream">{appName}</h1>
          <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold text-cocoa border-2 border-cocoa">
            MVP Setup
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-md flex-1 px-4 py-8">
        <section className="diorama-card bg-snow p-6">
          <h2 className="text-[28px] font-semibold text-pine">
            Ho ho, almost home!
          </h2>
          <p className="mt-3 text-base text-cocoa">
            Theme tokens, self-hosted fonts, and folder structure are ready on
            localhost. Next up: types, Zod storage, and date utilities.
          </p>
          <button
            type="button"
            className="diorama-btn mt-5 bg-cranberry px-5 py-2.5 text-base font-bold text-white cursor-pointer"
          >
            Warm &amp; Ready
          </button>
        </section>
      </main>
    </div>
  );
}
