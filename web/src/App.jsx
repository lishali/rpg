import { useMemo, useRef, useState } from 'react';
import './App.css';
import step1Beginner from './assets/step1-beginner.png';
import step1Intermediate from './assets/step1-intermediate.png';
import step1Advanced from './assets/step1-advanced.png';
import step1Branching from './assets/step1-branching.png';
import step1MiniQuest from './assets/step1-miniquest.png';
import step1CardGame from './assets/step1-cardgame.png';
import step1Fantasy from './assets/step1-fantasy.png';
import step1Mystery from './assets/step1-mystery.png';
import step1Romance from './assets/step1-romance.png';
import step1Heroic from './assets/step1-heroic.png';
import step1Gritty from './assets/step1-gritty.png';
import step1Comedic from './assets/step1-comedic.png';
import step2Arcane from './assets/step2-arcane.png';
import step2Fractured from './assets/step2-fractured.png';
import step2Shadow from './assets/step2-shadow.png';
import step3Panel from './assets/step3-panel.png';
import step4Panel from './assets/step4-panel.png';
import step5Preview from './assets/step5-preview.jpg';

const steps = [
  'Choose Story Mode',
  'Choose Campaign Mode',
  'Choose Genre',
  'Choose Narrator Tone',
  'Select a World',
  'Customize Your World',
  'Design Character Mechanics',
  'Interactive Scene Creation',
  'Preview & Iterate',
];

const initialDecisions = [
  {
    id: 'decision-1',
    text: 'Leaving the tavern to the adventure...',
    options: ['Approach the barkeep', 'Observe the room', 'Head outside'],
  },
  {
    id: 'decision-2',
    text: 'You see a weird intervention in the courtyard...',
    options: ['Intervene', 'Pretend it is normal', 'Ask someone about it'],
  },
  {
    id: 'decision-3',
    text: 'You see a stranger in the corner booth...',
    options: ['Sit nearby', 'Ignore them', 'Send a messenger'],
  },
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

function OptionCard({ active, label, image, onClick }) {
  return (
    <button
      type="button"
      className={`option-card ${active ? 'is-active' : ''}`}
      onClick={onClick}
    >
      <span className="option-card__image" style={{ backgroundImage: `url(${image})` }} />
      <span className="option-card__label">{label}</span>
    </button>
  );
}

function OptionCardPlaceholder({ active, label, onClick }) {
  return (
    <button
      type="button"
      className={`option-card placeholder ${active ? 'is-active' : ''}`}
      onClick={onClick}
    >
      <span className="option-card__image" />
      <span className="option-card__label">{label}</span>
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
    factions: ['Azure Conclave'],
    geographies: ['Mage District'],
    class: 'Court Mage',
    statSystem: 'Power',
    xpRules: 'Standard',
    power: 10,
    cunning: 10,
    description: '',
    prologue: '',
    decisions: initialDecisions,
  });
  const decisionCounter = useRef(initialDecisions.length + 1);

  const canGoBack = stepIndex > 0;
  const canGoNext = stepIndex < steps.length - 1;

  const stepTitle = useMemo(() => steps[stepIndex], [stepIndex]);

  const storyModeImage = useMemo(() => {
    switch (selections.storyMode) {
      case 'Beginner (Short & Sweet)':
        return step1Beginner;
      case 'Intermediate (Character Customization...)':
        return step1Intermediate;
      case 'Advanced (Access to Personalization...)':
        return step1Advanced;
      default:
        return step1Beginner;
    }
  }, [selections.storyMode]);

  const campaignImage = useMemo(() => {
    switch (selections.campaignMode) {
      case 'Quest Mini-Game':
        return step1MiniQuest;
      case 'Card Game':
        return step1CardGame;
      default:
        return step1Branching;
    }
  }, [selections.campaignMode]);

  const genreImage = useMemo(() => {
    switch (selections.genre) {
      case 'Mystery/Thriller':
        return step1Mystery;
      case 'Romance':
        return step1Romance;
      default:
        return step1Fantasy;
    }
  }, [selections.genre]);

  const narratorImage = useMemo(() => {
    switch (selections.narrator) {
      case 'Gritty':
        return step1Gritty;
      case 'Comedic':
        return step1Comedic;
      default:
        return step1Heroic;
    }
  }, [selections.narrator]);

  const worldImage = useMemo(() => {
    switch (selections.world) {
      case 'Fractured City':
        return step2Fractured;
      case 'Shadow Market':
        return step2Shadow;
      default:
        return step2Arcane;
    }
  }, [selections.world]);

  const updateSelection = (key, value) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
  };

  const toggleListSelection = (key, value) => {
    setSelections((prev) => {
      const list = prev[key];
      const next = list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value];
      return { ...prev, [key]: next };
    });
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
      next[index] = { ...next[index], text: value };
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
      decisions: [
        ...prev.decisions,
        {
          id: `decision-${decisionCounter.current++}`,
          text: 'New decision point...',
          options: ['Option A', 'Option B'],
        },
      ],
    }));
  };

  const updateDecisionOption = (decisionIndex, optionIndex, value) => {
    setSelections((prev) => {
      const next = [...prev.decisions];
      const decision = next[decisionIndex];
      const options = [...decision.options];
      options[optionIndex] = value;
      next[decisionIndex] = { ...decision, options };
      return { ...prev, decisions: next };
    });
  };

  const addDecisionOption = (decisionIndex) => {
    setSelections((prev) => {
      const next = [...prev.decisions];
      const decision = next[decisionIndex];
      next[decisionIndex] = {
        ...decision,
        options: [...decision.options, 'New option...'],
      };
      return { ...prev, decisions: next };
    });
  };

  const removeDecisionOption = (decisionIndex, optionIndex) => {
    setSelections((prev) => {
      const next = [...prev.decisions];
      const decision = next[decisionIndex];
      next[decisionIndex] = {
        ...decision,
        options: decision.options.filter((_, i) => i !== optionIndex),
      };
      return { ...prev, decisions: next };
    });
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
              <div className="card-grid">
                <OptionCard
                  label="Beginner (Short & Sweet)"
                  image={step1Beginner}
                  active={selections.storyMode === 'Beginner (Short & Sweet)'}
                  onClick={() => updateSelection('storyMode', 'Beginner (Short & Sweet)')}
                />
                <OptionCard
                  label="Intermediate (Character Customization...)"
                  image={step1Intermediate}
                  active={selections.storyMode === 'Intermediate (Character Customization...)'}
                  onClick={() =>
                    updateSelection('storyMode', 'Intermediate (Character Customization...)')
                  }
                />
                <OptionCard
                  label="Advanced (Access to Personalization...)"
                  image={step1Advanced}
                  active={selections.storyMode === 'Advanced (Access to Personalization...)'}
                  onClick={() =>
                    updateSelection('storyMode', 'Advanced (Access to Personalization...)')
                  }
                />
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={storyModeImage} alt="Story mode artwork" />
                <span>Story mode</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 1 && (
          <section className="step-card">
            <div className="panel">
              <h2>Choose Campaign Mode</h2>
              <div className="card-grid">
                <OptionCard
                  label="Branching Story Campaign"
                  image={step1Branching}
                  active={selections.campaignMode === 'Branching Story Campaign'}
                  onClick={() => updateSelection('campaignMode', 'Branching Story Campaign')}
                />
                <OptionCard
                  label="Quest Mini-Game"
                  image={step1MiniQuest}
                  active={selections.campaignMode === 'Quest Mini-Game'}
                  onClick={() => updateSelection('campaignMode', 'Quest Mini-Game')}
                />
                <OptionCard
                  label="Card Game"
                  image={step1CardGame}
                  active={selections.campaignMode === 'Card Game'}
                  onClick={() => updateSelection('campaignMode', 'Card Game')}
                />
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={campaignImage} alt="Campaign mode artwork" />
                <span>Campaign mode</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 2 && (
          <section className="step-card">
            <div className="panel">
              <h2>Choose Genre</h2>
              <div className="card-grid">
                <OptionCard
                  label="Fantasy (LitRPG)"
                  image={step1Fantasy}
                  active={selections.genre === 'Fantasy (LitRPG)'}
                  onClick={() => updateSelection('genre', 'Fantasy (LitRPG)')}
                />
                <OptionCard
                  label="Mystery/Thriller"
                  image={step1Mystery}
                  active={selections.genre === 'Mystery/Thriller'}
                  onClick={() => updateSelection('genre', 'Mystery/Thriller')}
                />
                <OptionCard
                  label="Romance"
                  image={step1Romance}
                  active={selections.genre === 'Romance'}
                  onClick={() => updateSelection('genre', 'Romance')}
                />
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={genreImage} alt="Genre artwork" />
                <span>Genre</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 3 && (
          <section className="step-card">
            <div className="panel">
              <h2>Choose Narrator Tone</h2>
              <div className="card-grid">
                <OptionCard
                  label="Heroic"
                  image={step1Heroic}
                  active={selections.narrator === 'Heroic'}
                  onClick={() => updateSelection('narrator', 'Heroic')}
                />
                <OptionCard
                  label="Gritty"
                  image={step1Gritty}
                  active={selections.narrator === 'Gritty'}
                  onClick={() => updateSelection('narrator', 'Gritty')}
                />
                <OptionCard
                  label="Comedic"
                  image={step1Comedic}
                  active={selections.narrator === 'Comedic'}
                  onClick={() => updateSelection('narrator', 'Comedic')}
                />
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={narratorImage} alt="Narrator tone artwork" />
                <span>Narrator tone</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 4 && (
          <section className="step-card">
            <div className="panel">
              <h2>Select a World</h2>
              <div className="card-grid">
                <OptionCard
                  label="Arcane Empire"
                  image={step2Arcane}
                  active={selections.world === 'Arcane Empire'}
                  onClick={() => updateSelection('world', 'Arcane Empire')}
                />
                <OptionCard
                  label="Fractured City"
                  image={step2Fractured}
                  active={selections.world === 'Fractured City'}
                  onClick={() => updateSelection('world', 'Fractured City')}
                />
                <OptionCard
                  label="Shadow Market"
                  image={step2Shadow}
                  active={selections.world === 'Shadow Market'}
                  onClick={() => updateSelection('world', 'Shadow Market')}
                />
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={worldImage} alt="World selection artwork" />
                <span>{selections.world}</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 5 && (
          <section className="step-card">
            <div className="panel">
              <h2>Customize Your {selections.world}</h2>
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
                    active={selections.factions.includes(item)}
                    onClick={(value) => toggleListSelection('factions', value)}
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
                    active={selections.geographies.includes(item)}
                    onClick={(value) => toggleListSelection('geographies', value)}
                  />
                ))}
              </div>
            </div>

            <div className="art-panel">
              <div className="art-frame">
                <img src={worldImage} alt="World customization artwork" />
                <span>World modules</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 6 && (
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
                <img src={step3Panel} alt="Character mechanics mockup" />
                <span>Character mechanics</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 7 && (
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
                  <div className="decision-item" key={decision.id}>
                    <input
                      type="text"
                      value={decision.text}
                      onChange={(event) => updateDecision(index, event.target.value)}
                    />
                    <div className="decision-actions">
                      <button type="button" onClick={() => removeDecision(index)}>
                        Del
                      </button>
                    </div>
                    <div className="decision-options">
                      {decision.options.map((option, optionIndex) => (
                        <div className="decision-option" key={`${decision.id}-opt-${optionIndex}`}>
                          <input
                            type="text"
                            value={option}
                            onChange={(event) =>
                              updateDecisionOption(index, optionIndex, event.target.value)
                            }
                          />
                          <button
                            type="button"
                            onClick={() => removeDecisionOption(index, optionIndex)}
                          >
                            Del
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        className="ghost add-option"
                        onClick={() => addDecisionOption(index)}
                      >
                        + Add option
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
                <img src={step4Panel} alt="Interactive scene mockup" />
                <span>Interactive scene</span>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 8 && (
          <section className="step-card preview">
            <div className="panel preview-panel">
              <h2>Game Preview</h2>
              <img className="preview-image" src={step5Preview} alt="Game preview artwork" />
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
