import Hero from '@/components/Hero';
import WeeklySchedule from '@/components/WeeklySchedule';
import AutomatedReports from '@/components/AutomatedReports';
import HighComplexityAutomation from '@/components/HighComplexityAutomation';
import CurrentProject from '@/components/CurrentProject';
import FurtherGoals from '@/components/FurtherGoals';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <WeeklySchedule />
      <AutomatedReports />
      <HighComplexityAutomation />
      <CurrentProject />
      <FurtherGoals />
    </main>
  );
}
