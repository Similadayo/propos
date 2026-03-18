import { useState } from 'react';
import Sidebar from './components/Sidebar';
import DraftingWizard from './components/DraftingWizard';

function App() {
  const [activeTab, setActiveTab] = useState('proposals');

  return (
    <div className="app-layout animate-fade-in">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <header className="flex-between w-full" style={{ marginBottom: '2.5rem' }}>
          <div>
            <h1 className="heading-xl">
              {activeTab === 'proposals' ? 'New Proposal Draft' : 
               activeTab === 'reports' ? 'New Client Report' : 
               activeTab === 'meeting_recaps' ? 'Meeting Recap' : 'Client Update'}
            </h1>
            <p className="text-sub">Accelerate your first draft with standard templates and past data.</p>
          </div>
          <button className="btn btn-outline" style={{ display: 'flex', gap: '8px' }}>
            <span>⚙️</span> Workflow Settings
          </button>
        </header>

        <DraftingWizard activeDocumentType={activeTab} />
      </main>
    </div>
  );
}

export default App;
