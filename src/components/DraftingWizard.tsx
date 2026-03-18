import { useState, useEffect } from 'react';

type Step = 'input' | 'processing' | 'editor' | 'approval' | 'done';

export default function DraftingWizard({ activeDocumentType }: { activeDocumentType: string }) {
  const [step, setStep] = useState<Step>('input');
  
  // Form State
  const [clientName, setClientName] = useState('');
  const [projectGoals, setProjectGoals] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  
  // Editor State
  const [draftContent, setDraftContent] = useState('');

  // Reset wizard when document type changes
  useEffect(() => {
    setStep('input');
    setClientName('');
    setProjectGoals('');
    setDraftContent('');
  }, [activeDocumentType]);

  const handleGenerate = () => {
    if (!clientName || !projectGoals) return;
    setStep('processing');
    
    // Simulate API delay
    setTimeout(() => {
      setDraftContent(`# ${activeDocumentType === 'proposals' ? 'Service Proposal' : 'Document Draft'} for ${clientName}\n\n## Executive Summary\nBased on our discussions, we understand your primary goals are to: ${projectGoals.split('\n')[0] || 'improve current operations'}.\n\nThis structured workflow will accelerate our collaboration.\n\n## Proposed Solution\nWe recommend implementing a modern, tailored approach leveraging our proven templates and strategic methodology. By adhering to the \`${selectedTemplate}\` framework, we can ensure consistent delivery and rapid iteration.\n\n## Timeline & Next Steps\n1. Initial review of this draft (Current Step)\n2. Revisions based on your feedback\n3. Final approval and onboarding`);
      setStep('editor');
    }, 3500);
  };

  const handleApprove = () => {
    setStep('approval');
    setTimeout(() => {
      setStep('done');
    }, 1500);
  };

  return (
    <div className="glass-panel" style={{ minHeight: '600px', display: 'flex', flexDirection: 'column' }}>
      
      {/* Progress Header */}
      <div style={{ borderBottom: '1px solid var(--border-color)', padding: '1.5rem 2rem' }} className="flex-between">
         <div className="flex-row gap-lg">
            <StepIndicator current={step} stepName="input" number={1} label="Input Notes" />
            <div style={{ width: '30px', height: '1px', background: 'var(--border-color)' }} />
            <StepIndicator current={step} stepName="processing" number={2} label="Drafting" />
            <div style={{ width: '30px', height: '1px', background: 'var(--border-color)' }} />
            <StepIndicator current={step} stepName="editor" number={3} label="Review & Edit" />
            <div style={{ width: '30px', height: '1px', background: 'var(--border-color)' }} />
            <StepIndicator current={step} stepName="approval" number={4} label="Human Approval" />
         </div>
      </div>

      {/* Main Content Area */}
      <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {step === 'input' && (
          <div className="animate-fade-in" style={{ maxWidth: '700px' }}>
            <h2 className="heading-md">Provide Raw Context</h2>
            <p className="text-sub" style={{ marginBottom: '2rem' }}>
              Paste rough notes, meeting transcripts, or client goals. The assistant will structure them into a polished first draft.
            </p>

            <div className="flex-col gap-md">
              <div>
                <label className="label-base">Client / Project Name</label>
                <input 
                  type="text" 
                  className="input-base" 
                  placeholder="e.g. Acme Corp Rebranding" 
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>

              <div>
                <label className="label-base">Choose Base Template / Voice</label>
                <select 
                  className="input-base" 
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  style={{ appearance: 'none', cursor: 'pointer' }}
                >
                  <option value="standard">Standard Agency Proposal</option>
                  <option value="enterprise">Enterprise Consulting Report</option>
                  <option value="friendly">Friendly Client Update</option>
                  <option value="direct">Direct Action Plan</option>
                </select>
              </div>

              <div>
                <label className="label-base">Raw Notes & Details</label>
                <textarea 
                  className="input-base" 
                  rows={8} 
                  placeholder="- client needs a new website&#10;- focus on conversion&#10;- timeline: 3 months&#10;- budget is around 50k"
                  value={projectGoals}
                  onChange={(e) => setProjectGoals(e.target.value)}
                />
              </div>

              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button 
                  className="btn btn-primary" 
                  onClick={handleGenerate}
                  disabled={!clientName || !projectGoals}
                >
                  Generate First Draft ⚡️
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="animate-fade-in flex-col" style={{ alignItems: 'center', justifyContent: 'center', flex: 1, height: '100%' }}>
            <div style={{ 
              width: '64px', height: '64px', 
              borderRadius: '50%', border: '3px solid var(--border-color)', 
              borderTopColor: 'var(--accent-primary)',
              animation: 'spin 1s linear infinite',
              marginBottom: '2rem'
            }}></div>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            
            <h2 className="heading-md animate-pulse">Synthesizing Notes...</h2>
            <p className="text-sub">Matching intent with previous successful `{selectedTemplate}` documents.</p>
            
            {/* Fake progress items */}
            <div className="flex-col gap-sm" style={{ marginTop: '2rem', width: '300px' }}>
               <div className="flex-between text-small"><span style={{ color: 'var(--success)' }}>✓ Analyzed raw inputs</span></div>
               <div className="flex-between text-small"><span style={{ color: 'var(--success)' }}>✓ Identified core value props</span></div>
               <div className="flex-between text-small"><span className="animate-pulse" style={{ color: 'var(--text-secondary)' }}>• Formatting markdown structure</span></div>
            </div>
          </div>
        )}

        {step === 'editor' && (
          <div className="animate-fade-in flex-col gap-md h-full" style={{ flex: 1 }}>
            <div className="flex-between">
              <div>
                <h2 className="heading-md" style={{ margin: 0 }}>Review First Draft</h2>
                <p className="text-sub">Please review and edit before sending to the approval queue.</p>
              </div>
              <div className="flex-row gap-sm">
                <button className="btn btn-outline" onClick={() => setStep('input')}>Cancel</button>
                <button className="btn btn-primary" onClick={handleApprove}>Submit for Human Approval</button>
              </div>
            </div>

            <textarea 
              className="editor-content w-full" 
              style={{ flex: 1, resize: 'none', color: 'var(--text-primary)', outline: 'none' }}
              value={draftContent}
              onChange={(e) => setDraftContent(e.target.value)}
            />
          </div>
        )}

        {step === 'approval' && (
          <div className="animate-fade-in flex-col" style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛡️</div>
            <h2 className="heading-md">Routing to Approval Queue</h2>
            <p className="text-sub text-center" style={{ maxWidth: '400px' }}>
              We've saved this draft and flagged it for final manager review. Preserving the human-in-the-loop step ensures maximum quality.
            </p>
          </div>
        )}

        {step === 'done' && (
          <div className="animate-fade-in flex-col" style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--success)' }}>✓</div>
            <h2 className="heading-lg">Workflow Complete</h2>
            <p className="text-sub text-center" style={{ maxWidth: '400px', marginBottom: '2rem' }}>
              Your draft has been securely stored and marked ready for the final client-facing review.
            </p>
            <button className="btn btn-primary" onClick={() => { setStep('input'); setClientName(''); setProjectGoals(''); }}>
              Start Another Draft
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

// Helper component for Wizard header
function StepIndicator({ current, stepName, number, label }: { current: Step, stepName: Step, number: number, label: string }) {
  const isPast = ['done', 'approval', 'editor', 'processing', 'input'].indexOf(current) > ['done', 'approval', 'editor', 'processing', 'input'].indexOf(stepName);
  const isActive = current === stepName;
  const isPending = !isPast && !isActive;

  let bgColor = 'var(--bg-surface-hover)';
  let borderColor = 'var(--border-color)';
  let textColor = 'var(--text-secondary)';

  if (isActive) {
    bgColor = 'var(--accent-primary)';
    borderColor = 'var(--accent-primary)';
    textColor = '#fff';
  } else if (isPast) {
    bgColor = 'rgba(16, 185, 129, 0.2)';
    borderColor = 'var(--success)';
    textColor = 'var(--success)';
  }

  return (
    <div className="flex-row gap-sm" style={{ opacity: isPending ? 0.5 : 1 }}>
      <div style={{ 
        width: '24px', height: '24px', 
        borderRadius: '50%', 
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: bgColor, border: `1px solid ${borderColor}`,
        fontSize: '0.8rem', fontWeight: 'bold', color: textColor
      }}>
        {isPast ? '✓' : number}
      </div>
      <span style={{ fontWeight: isActive ? 600 : 400, color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '0.9rem' }}>
        {label}
      </span>
    </div>
  );
}
