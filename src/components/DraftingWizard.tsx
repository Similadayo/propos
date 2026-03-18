import { useState, useEffect } from 'react';

type Step = 'input' | 'processing' | 'editor' | 'review' | 'done';

interface DraftSections {
  executiveSummary: string;
  scope: string;
  deliverables: string;
  timeline: string;
  pricingNotes: string;
  nextSteps: string;
}

export default function DraftingWizard({ activeDocumentType }: { activeDocumentType: string }) {
  const [step, setStep] = useState<Step>('input');
  
  // Form State
  const [clientName, setClientName] = useState('');
  const [outputStyle, setOutputStyle] = useState('persuasive');
  const [projectGoals, setProjectGoals] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  
  // Editor State
  const [draftSections, setDraftSections] = useState<DraftSections>({
    executiveSummary: '',
    scope: '',
    deliverables: '',
    timeline: '',
    pricingNotes: '',
    nextSteps: ''
  });

  // Review State
  const [reviewer, setReviewer] = useState('Alex Manager');
  const [reviewNotes, setReviewNotes] = useState('');

  // Reset wizard when document type changes
  useEffect(() => {
    setStep('input');
    setClientName('');
    setProjectGoals('');
    // reset draft sections
  }, [activeDocumentType]);

  const handleAutoFill = () => {
    setClientName('Atlas Health Systems');
    setOutputStyle('executive');
    setSelectedTemplate('strategy');
    setProjectGoals('- Redesign core patient portal interface for modern web\n- Strict WCAG accessibility compliance required\n- Budget ceiling: $150,000\n- Primary objective: decrease support call volume by 25%\n- Timeline: Must launch before Q4 open enrollment');
  };

  const handleGenerate = () => {
    if (!clientName || !projectGoals) return;
    setStep('processing');
    
    // Simulate API delay
    setTimeout(() => {
      setDraftSections({
        executiveSummary: `This ${activeDocumentType === 'proposals' ? 'proposal' : 'document'} outlines our recommended approach for ${clientName}. Given your primary goals, we have structured an approach optimized for speed and quality.`,
        scope: `We will implement a complete, end-to-end solution focusing primarily on the specific pain points mentioned in the initial consultation: ${projectGoals.split('\n')[0] || 'core operational limits'}.`,
        deliverables: `- Comprehensive Audit Report\n- Strategic Implementation Plan\n- Bi-weekly Progress Syncs`,
        timeline: `The engagement will span approximately 8 weeks, with major milestones delivered every 14 days.`,
        pricingNotes: `Standard engagement retainer applies based on the selected rate card. Estimated 150 project hours.`,
        nextSteps: `1. Review and sign this document\n2. Formal project kickoff\n3. Initial stakeholder discovery`
      });
      setStep('editor');
    }, 3500);
  };

  const handleUpdateSection = (key: keyof DraftSections, value: string) => {
    setDraftSections(prev => ({ ...prev, [key]: value }));
  };

  const submitForApproval = () => {
    setStep('review');
  };

  const handleFinalApprove = () => {
    setStep('done');
  };

  return (
    <div className="glass-panel" style={{ minHeight: '650px', display: 'flex', flexDirection: 'column' }}>
      
      {/* Progress Header */}
      <div style={{ borderBottom: '1px solid var(--border-color)', padding: '1.5rem 2rem' }} className="flex-between">
         <div className="flex-row gap-lg" style={{ overflowX: 'auto', paddingBottom: '0.25rem' }}>
            <StepIndicator current={step} stepName="input" number={1} label="Context & Rules" />
            <div style={{ minWidth: '30px', height: '1px', background: 'var(--border-color)' }} />
            <StepIndicator current={step} stepName="processing" number={2} label="Drafting" />
            <div style={{ minWidth: '30px', height: '1px', background: 'var(--border-color)' }} />
            <StepIndicator current={step} stepName="editor" number={3} label="Structure & Edit" />
            <div style={{ minWidth: '30px', height: '1px', background: 'var(--border-color)' }} />
            <StepIndicator current={step} stepName="review" number={4} label="Approval Flow" />
         </div>
      </div>

      {/* Main Content Area */}
      <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {step === 'input' && (
          <div className="animate-fade-in flex-row gap-lg" style={{ alignItems: 'flex-start' }}>
            {/* Form Left Side */}
            <div className="flex-col gap-md" style={{ flex: 2 }}>
              <h2 className="heading-md">Provide Generation Context</h2>
              <p className="text-sub" style={{ marginBottom: '1rem' }}>
                Define the client details and output style. The system will map these to standard business templates.
              </p>

              <div className="flex-row gap-md">
                <div style={{ flex: 1 }}>
                  <label className="label-base">Client / Account Name</label>
                  <input 
                    type="text" 
                    className="input-base" 
                    placeholder="e.g. Acme Corp" 
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label className="label-base">Output Style / Voice</label>
                  <select 
                    className="input-base" 
                    value={outputStyle}
                    onChange={(e) => setOutputStyle(e.target.value)}
                    style={{ appearance: 'none', cursor: 'pointer' }}
                  >
                    <option value="persuasive">Persuasive & Value-Driven</option>
                    <option value="concise">Concise & Direct</option>
                    <option value="formal">Formal & Technical</option>
                    <option value="executive">Executive Summary (High-Level)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="label-base">Template Foundation</label>
                <select 
                  className="input-base" 
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  style={{ appearance: 'none', cursor: 'pointer', maxWidth: '300px' }}
                >
                  <option value="standard">Standard Agency Proposal</option>
                  <option value="strategy">Strategic Deep Dive</option>
                  <option value="brief">Quick Retainer Scope</option>
                </select>
              </div>

              <div>
                <label className="label-base">Raw Meeting Notes or Client Goals</label>
                <textarea 
                  className="input-base" 
                  rows={6} 
                  placeholder="- client needs a new website&#10;- focus on conversion&#10;- timeline: 3 months&#10;- budget is around 50k"
                  value={projectGoals}
                  onChange={(e) => setProjectGoals(e.target.value)}
                />
              </div>

              <div className="flex-row gap-sm" style={{ marginTop: '1rem' }}>
                <button 
                  className="btn btn-outline" 
                  onClick={handleAutoFill}
                >
                  ✨ Auto-Fill Demo Data
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleGenerate}
                  disabled={!clientName || !projectGoals}
                >
                  Generate Structured Draft ⚡️
                </button>
              </div>
            </div>

            {/* Reference Context Right Side */}
            <div style={{ flex: 1, borderLeft: '1px solid var(--border-color)', paddingLeft: '2rem' }}>
              <h3 className="heading-md" style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Automated Sourcing Context</h3>
              <p className="text-small" style={{ marginBottom: '1.5rem' }}>
                The assistant is grounding the draft in the following approved agency resources:
              </p>
              
              <div className="flex-col gap-sm">
                <ReferenceItem icon="🔗" title="Previous Winning Proposal" detail={`Acme-like Q3 Pitch (${selectedTemplate})`} />
                <ReferenceItem icon="🎨" title="Brand Tone Guidelines" detail={`Current Voice: ${outputStyle}`} />
                <ReferenceItem icon="🧱" title="Standard Service Blocks" detail="Web Dev, Strategy, Management" />
                <ReferenceItem icon="🗄️" title="Current Rate Card" detail="Q1 2026 Enterprise Tier" />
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
            
            <h2 className="heading-md animate-pulse">Structuring Draft Sections...</h2>
            <p className="text-sub">Retrieving standard service blocks and shaping for a "{outputStyle}" tone.</p>
            
            {/* Fake progress items */}
            <div className="flex-col gap-sm" style={{ marginTop: '2rem', width: '300px' }}>
               <div className="flex-between text-small"><span style={{ color: 'var(--success)' }}>✓ Applied "{selectedTemplate}" template</span></div>
               <div className="flex-between text-small"><span style={{ color: 'var(--success)' }}>✓ Formatted tone to "{outputStyle}"</span></div>
               <div className="flex-between text-small"><span className="animate-pulse" style={{ color: 'var(--text-secondary)' }}>• Rendering distinct content sections</span></div>
            </div>
          </div>
        )}

        {step === 'editor' && (
          <div className="animate-fade-in flex-col h-full" style={{ flex: 1 }}>
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
              <div>
                <h2 className="heading-md" style={{ margin: 0 }}>Review Structured Draft</h2>
                <div className="flex-row gap-sm" style={{ marginTop: '0.4rem' }}>
                  <span className="text-small" style={{ background: 'var(--bg-surface-hover)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                     Client: {clientName}
                  </span>
                  <span className="text-small" style={{ background: 'var(--accent-subtle)', color: 'var(--accent-primary)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                     Tone: {outputStyle}
                  </span>
                </div>
              </div>
              <div className="flex-row gap-sm">
                <button className="btn btn-outline" onClick={() => setStep('input')}>Back</button>
                <button className="btn btn-primary" onClick={submitForApproval}>Submit for Review</button>
              </div>
            </div>

            <div className="editor-grid" style={{ 
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
              gap: '1.5rem', overflowY: 'auto', paddingRight: '0.5rem', flex: 1 
            }}>
              
              <SectionEditor title="Executive Summary" value={draftSections.executiveSummary} onChange={(val) => handleUpdateSection('executiveSummary', val)} />
              <SectionEditor title="Scope" value={draftSections.scope} onChange={(val) => handleUpdateSection('scope', val)} />
              <SectionEditor title="Deliverables" value={draftSections.deliverables} onChange={(val) => handleUpdateSection('deliverables', val)} rows={4} />
              <SectionEditor title="Timeline" value={draftSections.timeline} onChange={(val) => handleUpdateSection('timeline', val)} rows={3} />
              <SectionEditor title="Pricing Notes" value={draftSections.pricingNotes} onChange={(val) => handleUpdateSection('pricingNotes', val)} rows={3} />
              <SectionEditor title="Next Steps" value={draftSections.nextSteps} onChange={(val) => handleUpdateSection('nextSteps', val)} rows={3} />

            </div>
          </div>
        )}

        {step === 'review' && (
          <div className="animate-fade-in flex-col h-full" style={{ flex: 1, maxWidth: '600px', margin: '0 auto', width: '100%', justifyContent: 'center' }}>
            
            <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid var(--warning)' }}>
              <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <h2 className="heading-md" style={{ margin: 0 }}>Approval Workspace</h2>
                <span style={{ 
                  background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', 
                  padding: '0.3rem 0.8rem', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 
                }}>
                  Pending Review
                </span>
              </div>

              <div className="flex-col gap-md" style={{ marginBottom: '2rem' }}>
                
                <div className="flex-row gap-md">
                  <span className="text-sub" style={{ width: '120px' }}>Version</span>
                  <strong style={{ fontSize: '0.9rem' }}>v1.0.0 (Initial Draft)</strong>
                </div>
                
                <div className="flex-row gap-md" style={{ alignItems: 'center' }}>
                  <span className="text-sub" style={{ width: '120px' }}>Reviewer</span>
                  <select 
                    className="input-base" 
                    value={reviewer}
                    onChange={(e) => setReviewer(e.target.value)}
                    style={{ flex: 1, padding: '0.5rem', appearance: 'none', cursor: 'pointer' }}
                  >
                    <option value="Alex Manager">Alex (Strategy Director)</option>
                    <option value="Sam Partner">Sam (Managing Partner)</option>
                    <option value="Client Team">Client Success Team</option>
                  </select>
                </div>

                <div className="flex-row gap-md" style={{ alignItems: 'flex-start' }}>
                  <span className="text-sub" style={{ width: '120px', marginTop: '0.5rem' }}>Internal Notes</span>
                  <textarea 
                    className="input-base"
                    rows={3}
                    placeholder="Optional: Flag any sections that need specific manager input before client delivery."
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    style={{ flex: 1 }}
                  />
                </div>

              </div>
              
              <div className="flex-row gap-md" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', justifyContent: 'flex-end' }}>
                 <button className="btn btn-ghost" onClick={() => setStep('editor')} style={{ color: 'var(--text-primary)' }}>Request Edits</button>
                 <button className="btn btn-primary" style={{ background: 'var(--success)', minWidth: '140px' }} onClick={handleFinalApprove}>Approve & Finalize</button>
              </div>
            </div>

          </div>
        )}

        {step === 'done' && (
          <div className="animate-fade-in flex-col" style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--success)' }}>✓</div>
            <h2 className="heading-lg">Draft Approved</h2>
            <p className="text-sub text-center" style={{ maxWidth: '400px', marginBottom: '2rem' }}>
              The document has been securely stored and marked ready for client delivery. Tracking version is updated to v1.0.1 (Final).
            </p>
            <button className="btn btn-outline" onClick={() => { setStep('input'); setClientName(''); setProjectGoals(''); setReviewNotes(''); }}>
              Start Another Workflow
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

// Subcomponent for the reference context items
function ReferenceItem({ icon, title, detail }: { icon: string, title: string, detail: string }) {
  return (
    <div className="flex-row gap-sm" style={{ 
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', 
      padding: '0.8rem 1rem', borderRadius: 'var(--radius-sm)' 
    }}>
      <div style={{ fontSize: '1.2rem', opacity: 0.8 }}>{icon}</div>
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{detail}</div>
      </div>
    </div>
  );
}

// Subcomponent for Structural Section Editor
function SectionEditor({ title, value, onChange, rows = 5 }: { title: string, value: string, onChange: (val: string) => void, rows?: number }) {
  return (
    <div className="flex-col gap-xs">
      <label className="label-base" style={{ color: 'var(--accent-primary)' }}>{title}</label>
      <textarea 
        className="input-base" 
        style={{ resize: 'vertical', lineHeight: '1.6', fontSize: '0.9rem' }}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

// Helper component for Wizard header
function StepIndicator({ current, stepName, number, label }: { current: Step, stepName: Step, number: number, label: string }) {
  const stepsList = ['input', 'processing', 'editor', 'review', 'done'];
  const isPast = stepsList.indexOf(current) > stepsList.indexOf(stepName);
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
    <div className="flex-row gap-sm" style={{ opacity: isPending ? 0.5 : 1, whiteSpace: 'nowrap' }}>
      <div style={{ 
        width: '24px', height: '24px', 
        borderRadius: '50%', 
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: bgColor, border: `1px solid ${borderColor}`,
        fontSize: '0.8rem', fontWeight: 'bold', color: textColor,
        flexShrink: 0
      }}>
        {isPast ? '✓' : number}
      </div>
      <span style={{ fontWeight: isActive ? 600 : 400, color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '0.9rem' }}>
        {label}
      </span>
    </div>
  );
}
