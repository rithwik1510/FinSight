import Dashboard from './components/Dashboard';
import CommandBar from './components/CommandBar';
import { FinanceProvider } from './context/FinanceContext';
import InteractiveBackground from './components/InteractiveBackground';

function App() {
  return (
    <FinanceProvider>
      <InteractiveBackground />
      <Dashboard />
      <CommandBar />
    </FinanceProvider>
  );
}

export default App;
