import { useState, type FormEvent } from 'react';
import { AppLogoSvg } from '../art/AppLogoSvg';
import { appName } from '../config/app';
import { useAppState } from '../context/AppStateContext';
import { MAX_NAME_LENGTH } from '../schemas/storage';

export function WelcomePage() {
  const { setName } = useAppState();
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = setName(inputValue);
    if (!result.ok) {
      setError(result.error ?? 'Please enter a valid name.');
      return;
    }
    setError(null);
  }

  return (
    <div className="h-dvh overflow-y-auto overscroll-contain bg-cream px-4 py-6 flex items-center justify-center">
      <main className="w-full max-w-md">
        <div className="diorama-card bg-snow p-6 sm:p-8">
          <div className="flex flex-col items-center text-center">
            <AppLogoSvg
              className="h-28 w-28"
              label={`${appName} Santa cat emblem`}
            />
            <p className="mt-3 rounded-full bg-pine px-3.5 py-1 text-sm font-bold text-gold border-2 border-cocoa">
              {appName}
            </p>
            <h1 className="mt-4 text-[32px] font-semibold text-pine">
              Ho ho, come on in!
            </h1>
            <p className="mt-2 text-base text-cocoa max-w-[34ch]">
              Open one advent door each day from December 1 to 24 and decorate
              your own cozy Christmas room.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="welcome-name"
                className="block text-sm font-bold text-pine"
              >
                What should we call you?
              </label>
              <input
                id="welcome-name"
                name="name"
                type="text"
                autoComplete="given-name"
                maxLength={MAX_NAME_LENGTH}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Sam"
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? 'welcome-name-error' : 'welcome-name-hint'}
                className="mt-1.5 w-full min-h-[48px] rounded-xl border-[2.5px] border-cocoa bg-cream px-4 py-2.5 text-base text-cocoa placeholder:text-cocoa/55"
              />
              <div className="mt-1.5 flex items-center justify-between text-sm">
                {error ? (
                  <p id="welcome-name-error" role="alert" className="font-bold text-cranberry">
                    {error}
                  </p>
                ) : (
                  <p id="welcome-name-hint" className="text-cocoa/80">
                    1–{MAX_NAME_LENGTH} characters, saved only on this device.
                  </p>
                )}
                <span className="text-xs font-bold text-cocoa/75">
                  {inputValue.trim().length}/{MAX_NAME_LENGTH}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="diorama-btn w-full bg-cranberry px-6 py-3 text-base font-bold text-white cursor-pointer"
            >
              Step Inside
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
