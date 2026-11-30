import { CountdownBanner } from '../components/CountdownBanner';
import { CozyRoomBoard } from '../components/CozyRoomBoard';
import { StreakLightsBar } from '../components/StreakLightsBar';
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
          Furnish your rooms and garden, dress up {state.cat.name}, and light a bulb every day.
        </p>
      </div>

      <CountdownBanner />
      <StreakLightsBar />
      <CozyRoomBoard />
    </section>
  );
}
