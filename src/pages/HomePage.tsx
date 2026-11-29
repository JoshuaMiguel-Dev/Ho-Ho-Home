import { CountdownBanner } from '../components/CountdownBanner';
import { CozyRoomBoard } from '../components/CozyRoomBoard';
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
          Arrange your collected keepsakes anywhere in the room—every change saves automatically.
        </p>
      </div>

      <CountdownBanner />
      <CozyRoomBoard />
    </section>
  );
}
