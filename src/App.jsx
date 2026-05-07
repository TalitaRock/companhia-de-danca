import React, { useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard/Dashboard'
import Students from './pages/Students/Students'
import Financial from './pages/Financial/Financial'
import Agenda from './pages/Agenda/Agenda'
import './App.css'

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderContent = () => {
    switch(currentTab) {
      case 'dashboard': return <Dashboard />;
      case 'students': return <Students />;
      case 'financial': return <Financial />;
      case 'agenda': return <Agenda />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <main className="main-content" style={{marginLeft: '280px'}}>
        {renderContent()}
      </main>
    </div>
  )
}

export default App
