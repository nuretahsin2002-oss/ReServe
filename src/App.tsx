import { useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { useRouter } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SubscribePage } from './pages/SubscribePage';
import { RecyclePage } from './pages/RecyclePage';
import { ReliefPage } from './pages/ReliefPage';
import { FlavorId, PlanId } from './data/catalog';

function AppShell() {
  const { route, navigate } = useRouter();
  const [preselectedPlanId, setPreselectedPlanId] = useState<PlanId>('weekly-veg');
  const [preselectedFlavor, setPreselectedFlavor] = useState<FlavorId | undefined>(
    undefined
  );

  const handleSelectPlanAndGo = (planId: PlanId, focusFlavor?: FlavorId) => {
    setPreselectedPlanId(planId);
    setPreselectedFlavor(focusFlavor);
    navigate('/subscribe');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#171A17]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            onNavigate={navigate}
            onSelectPlanAndGo={handleSelectPlanAndGo}
          />
        )}
        {route === '/subscribe' && (
          <SubscribePage
            key={`${preselectedPlanId}-${preselectedFlavor ?? 'default'}`}
            initialPlanId={preselectedPlanId}
            initialFocusFlavor={preselectedFlavor}
          />
        )}
        {route === '/recycle' && <RecyclePage onNavigate={navigate} />}
        {route === '/relief' && <ReliefPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
