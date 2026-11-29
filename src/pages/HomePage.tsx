import { useAppState } from '../context/AppStateContext';

export function HomePage() {
  const { state } = useAppState();

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-[28px] font-semibold text-pine">
          Welcome home, {state.name}!
        </h1>
        <p className="mt-1 text-base text-cocoa">
          Your cozy room scene and Christmas countdown are on the way.
        </p>
      </div>
    </section>
  );
}
