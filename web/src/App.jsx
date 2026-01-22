import { useMemo, useState } from 'react';
import './App.css';
import step1Hero from './assets/step1-hero.jpg';
import step2World from './assets/step2-world.jpg';
import step3Hero from './assets/step3-hero.jpg';
import step4Scene from './assets/step4-scene.jpg';

const steps = [
  'Choose Your Path',
  'Build Your World',
  'Design Character Mechanics',
  'Interactive Scene Creation',
  'Preview & Iterate',
];

const initialDecisions = [
  'Leaving the tavern to the adventure...',
  'You see a weird intervention in the courtyard...',
  'You see a stranger in the corner booth...',
];

function OptionButton({ active, label, onClick }) {
  return (
    <button
      type="button"
      className={`option-pill ${active ? 'is-active' : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function RadioRow({ label, value, active, onClick }) {
  return (
    <button
      type="button"
      className={`radio-row ${active ? 'is-active' : ''}`}
      onClick={() => onClick(value)}
    >
      <span className="radio-dot" aria-hidden="true" />
      {label}
    </button>
  );
}

function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selections, setSelections] = useState({
    storyMode: 'Beginner (Short & Sweet)',
    campaignMode: 'Branching Story Campaign',
    genre: 'Fantasy (LitRPG)',
    narrator: 'Heroic',
    world: 'Arcane Empire',
    magic: 'Regulated',
    faction: 'Azure Conclave',
    geography: 'Mage District',
    class: 'Court Mage',
    statSystem: 'Power',
    xpRules: 'Standard',
    power: 10,
    cunning: 10,
    description: '',
    prologue: '',
    decisions: initialDecisions,
  });

  const canGoBack = stepIndex > 0;
  const canGoNext = stepIndex < steps.length - 1;

  const stepTitle = useMemo(() => steps[stepIndex], [stepIndex]);

  const updateSelection = (key, value) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
  };

  const updateStat = (key, delta) => {
    setSelections((prev) => ({
      ...prev,
      [key]: Math.max(1, Math.min(20, prev[key] + delta)),
    }));
  };

  const updateDecision = (index, value) => {
    setSelections((prev) => {
      const next = [...prev.decisions];
      next[index] = value;
      return { ...prev, decisions: next };
    });
  };

  const removeDecision = (index) => {
    setSelections((prev) => {
      const next = prev.decisions.filter((_, i) => i !== index);
      return { ...prev, decisions: next };
    });
  };

  const addDecision = () => {
    setSelections((prev) => ({
      ...prev,
      decisions: [...prev.decisions, 'New decision point...'],
    }));
  };

  return (
    <div className="app">
      <header className="brand-bar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <div>
            <div className="brand-title">Rosebud AI | LitRealms</div>
            <div className="brand-subtitle">In partnership with Simon &amp; Schuster</div>
          </div>
        </div>
        <div className="step-indicator">
          {steps.map((label, index) => (
            <div
              key={label}
              className={`step-chip ${index === stepIndex ? 'is-active' : ''}`}
            >
              <span className="step-number">{index + 1}</span>
              <span className="step-label">{label}</span>
            </div>
          ))}
        </div>
      </header>

      <main className="wizard">
        <div className="wizard-header">
          <div>
            <p className="eyebrow">Step {stepIndex + 1}</p>
            <h1>{stepTitle}</h1>
          </div>
          <div className="wizard-actions">
            <button
              type="button"
              className="ghost"
              disabled={!canGoBack}
              onClick={() => setStepIndex((prev) => prev - 1)}
            >
              Back
            </button>
            <button
              type="button"
              className="primary"
              disabled={!canGoNext}
              onClick={() => setStepIndex((prev) => prev + 1)}
            >
              {canGoNext ? 'Next Step' : 'Complete'}
            </button>
          </div>
        </div>

        {stepIndex === 0 && (
          <section className="step-card">
            <div className="panel">
              <h2>Choose Story Mode</h2>
              <div className="pill-grid">
                {[
                  'Beginner (Short & Sweet)',
                  'Intermediate (Character Customization...)',
                  'Advanced (Access to Personalization...)',
                ].map((item) => (
                  <OptionButton
                    key={item}
                    label={item}
                    active={selections.storyMode === item}
                    onClick={() => updateSelection('storyMode', item)}
                  />
                ))}
              </div>

              <h2>Choose Campaign Mode</h2>
              <div className="pill-grid">
                {['Branching Story Campaign', 'Quest Mini-Game', 'Card Game'].map((item) => (
                  <OptionButton
                    key={item}
                    label={item}
                    active={selections.campaignMode === item}
                    onClick={() => updateSelection('campaignMode', item)}
                  />
                ))}
              </div>

              <h2>Choose Genre</h2>
              <div className="pill-grid">
                {['Fantasy (LitRPG)', 'Mystery/Thriller', 'Romance'].map((item) => (
                  <OptionButton
                    key={item}
                    label={item}
                    active={selections.genre === item}
                    onClick={() => updateSelection('genre', item)}
                  />
                ))}
              </div>

              <h2>Choose Narrator Tone</h2>
              <div className="pill-grid">
                {['Heroic', 'Gritty', 'Comedic'].map((item) => (
                  <OptionButton
                    key={item}
                    label={item}
                    active={selections.narrator === item}
                    onClick={() => updateSelection('narrator', item)}
                  />
                ))}
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={step1Hero} alt="Hero portrait concept art" />
                <span>Hero portrait</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 1 && (
          <section className="step-card">
            <div className="panel">
              <h2>Select a World</h2>
              <div className="pill-grid">
                {['Arcane Empire', 'Fractured City', 'Shadow Market'].map((item) => (
                  <OptionButton
                    key={item}
                    label={item}
                    active={selections.world === item}
                    onClick={() => updateSelection('world', item)}
                  />
                ))}
              </div>

              <h2>Customize Your Arcane Empire</h2>
              <div className="radio-group">
                <p>Magic System</p>
                {['Regulated', 'Innate', 'Forbidden'].map((item) => (
                  <RadioRow
                    key={item}
                    label={item}
                    value={item}
                    active={selections.magic === item}
                    onClick={(value) => updateSelection('magic', value)}
                  />
                ))}
              </div>

              <div className="radio-group">
                <p>Factions</p>
                {['Azure Conclave', 'House Virell', 'The Unbound'].map((item) => (
                  <RadioRow
                    key={item}
                    label={item}
                    value={item}
                    active={selections.faction === item}
                    onClick={(value) => updateSelection('faction', value)}
                  />
                ))}
              </div>

              <div className="radio-group">
                <p>Geography</p>
                {['Mage District', 'Outer Provinces', 'Hidden Sanctum'].map((item) => (
                  <RadioRow
                    key={item}
                    label={item}
                    value={item}
                    active={selections.geography === item}
                    onClick={(value) => updateSelection('geography', value)}
                  />
                ))}
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={step2World} alt="Arcane world skyline concept art" />
                <span>Arcane Empire</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 2 && (
          <section className="step-card">
            <div className="panel">
              <h2>Customize Your Protagonist</h2>
              <div className="radio-group">
                <p>Class</p>
                {['Court Mage', 'Rogue Adept', 'Political Operator'].map((item) => (
                  <RadioRow
                    key={item}
                    label={item}
                    value={item}
                    active={selections.class === item}
                    onClick={(value) => updateSelection('class', value)}
                  />
                ))}
              </div>

              <div className="radio-group">
                <p>Stat System</p>
                {['Power', 'Cunning', 'Presence'].map((item) => (
                  <RadioRow
                    key={item}
                    label={item}
                    value={item}
                    active={selections.statSystem === item}
                    onClick={(value) => updateSelection('statSystem', value)}
                  />
                ))}
              </div>

              <div className="select-row">
                <label htmlFor="xp">XP Rules</label>
                <select
                  id="xp"
                  value={selections.xpRules}
                  onChange={(event) => updateSelection('xpRules', event.target.value)}
                >
                  <option>Standard</option>
                  <option>Accelerated</option>
                  <option>Slow Burn</option>
                </select>
              </div>

              <div className="stat-block">
                <h2>Customize Your Stats</h2>
                <div className="stat-row">
                  <span>Power</span>
                  <div className="stat-controls">
                    <button type="button" onClick={() => updateStat('power', -1)}>
                      -
                    </button>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={selections.power}
                      onChange={(event) => updateSelection('power', Number(event.target.value))}
                    />
                    <button type="button" onClick={() => updateStat('power', 1)}>
                      +
                    </button>
                    <span className="stat-value">{selections.power}</span>
                  </div>
                </div>
                <div className="stat-row">
                  <span>Cunning</span>
                  <div className="stat-controls">
                    <button type="button" onClick={() => updateStat('cunning', -1)}>
                      -
                    </button>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={selections.cunning}
                      onChange={(event) => updateSelection('cunning', Number(event.target.value))}
                    />
                    <button type="button" onClick={() => updateStat('cunning', 1)}>
                      +
                    </button>
                    <span className="stat-value">{selections.cunning}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={step3Hero} alt="Character concept art" />
                <span>Protagonist concept</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 3 && (
          <section className="step-card">
            <div className="panel">
              <h2>Tell us about your Story</h2>
              <div className="field">
                <label htmlFor="short">Short Description</label>
                <input
                  id="short"
                  type="text"
                  placeholder="Short description..."
                  value={selections.description}
                  onChange={(event) => updateSelection('description', event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="prologue">Prologue</label>
                <textarea
                  id="prologue"
                  rows="5"
                  placeholder="Write your opening scene..."
                  value={selections.prologue}
                  onChange={(event) => updateSelection('prologue', event.target.value)}
                />
              </div>

              <h2>Edit your Key Decisions</h2>
              <div className="decision-list">
                {selections.decisions.map((decision, index) => (
                  <div className="decision-item" key={`${decision}-${index}`}>
                    <input
                      type="text"
                      value={decision}
                      onChange={(event) => updateDecision(index, event.target.value)}
                    />
                    <div className="decision-actions">
                      <button type="button">Edit</button>
                      <button type="button" onClick={() => removeDecision(index)}>
                        Del
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="ghost add" onClick={addDecision}>
                + Add
              </button>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={step4Scene} alt="Tavern scene concept art" />
                <span>Scene preview</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 4 && (
          <section className="step-card preview">
            <div className="panel preview-panel">
              <h2>Game Preview</h2>
              <div className="parchment">
                <p>
                  The tavern&apos;s warmth is a stark contrast to the biting cold outside. You, a Court
                  Mage of the Arcane Empire, sit in a shadowy corner, nursing an ale.
                </p>
                <p>
                  The barkeep, a burly man with a scarred face, eyes you suspiciously. You know your
                  contact is here somewhere, but the air is thick with tension.
                </p>
                <div className="choice-stack">
                  {['Approach the Barkeep', 'Observe the Room', 'Cast a Subtle Detection Spell'].map(
                    (item) => (
                      <button type="button" key={item}>
                        {item}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="panel chat-panel">
              <div className="chat-header">
                <h2>AI Chat</h2>
                <button type="button" className="ghost">
                  Hide
                </button>
              </div>
              <div className="chat-body">
                <div className="chat-bubble user">
                  Make the description of the barkeep more intimidating.
                </div>
                <div className="chat-bubble ai">
                  Okay, how about this? "The barkeep, a mountain of a man with a face like a
                  roadmap of old battles, glares at you with eyes like flint."
                </div>
              </div>
              <div className="chat-input">
                <input type="text" placeholder="Type your message..." />
                <button type="button" className="primary">
                  Send
                </button>
              </div>
              <button type="button" className="primary publish">
                Publish
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
