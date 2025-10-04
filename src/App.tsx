import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthContext, useAuthProvider } from './hooks/useAuth';
import AppShell from './components/Layout/AppShell';
import Dashboard from './pages/Dashboard';
import Documents from './pages/Documents';
import Banking from './pages/Banking';
import Neighborhoods from './pages/Neighborhoods';
import Culture from './pages/Culture';
import Chat from './pages/Chat';

function App() {
  const auth = useAuthProvider();

  return (
    <AuthContext.Provider value={auth}>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="documents" element={<Documents />} />
            <Route path="banking" element={<Banking />} />
            <Route path="neighborhoods" element={<Neighborhoods />} />
            <Route path="culture" element={<Culture />} />
            <Route path="chat" element={<Chat />} />
          </Route>
        </Routes>
      </div>
    </AuthContext.Provider>
  );
}

export default App;