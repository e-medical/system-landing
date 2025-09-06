// src/App.tsx
import './App.css';
import AppRoutes from './routes.tsx';
import useSplashScreen from "./Hooks/useSplashScreen.ts";
import SplashScreen from "./Components/SplashScreen.tsx";

function App() {
    const loading = useSplashScreen(2000); // 2 seconds

    return loading ? <SplashScreen /> : <AppRoutes />;
}

export default App;
