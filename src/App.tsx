import { useState } from 'react'
import './App.css'

type CategoryId = 'road-signs' | 'road-rules' | 'safety' | 'motorways'
type Screen = 'home' | 'quiz' | 'results'

type Question = {
  category: CategoryId
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

const categories: { id: CategoryId; title: string; description: string; icon: string }[] = [
  { id: 'road-signs', title: 'Road signs', description: 'Know what the signs are telling you.', icon: '↗' },
  { id: 'road-rules', title: 'Rules of the road', description: 'Refresh your everyday road knowledge.', icon: '⇄' },
  { id: 'safety', title: 'Safety & awareness', description: 'Make safer choices behind the wheel.', icon: '◉' },
  { id: 'motorways', title: 'Motorway driving', description: 'Feel more confident on faster roads.', icon: '➜' },
]

const questions: Question[] = [
  {
    category: 'road-signs',
    prompt: 'What does a red triangle road sign usually warn you about?',
    options: ['A service area ahead', 'A hazard or danger ahead', 'A compulsory instruction'],
    answer: 1,
    explanation: 'Triangular signs with a red border warn drivers about hazards ahead.',
  },
  {
    category: 'road-signs',
    prompt: 'What does a circular sign with a red border generally mean?',
    options: ['An order or restriction', 'A tourist attraction nearby', 'A recommended route'],
    answer: 0,
    explanation: 'Red-bordered circular signs give instructions, such as a speed limit or a restriction.',
  },
  {
    category: 'road-rules',
    prompt: 'At a zebra crossing, when must you give way to a pedestrian?',
    options: [
      'Only when they are already on your side of the road',
      'When they are waiting to cross, as well as when they are crossing',
      'Only when a school crossing patrol is present',
    ],
    answer: 1,
    explanation: 'You should give way to pedestrians waiting to cross and those already on the crossing.',
  },
  {
    category: 'road-rules',
    prompt: 'What should you do when an emergency vehicle approaches with flashing blue lights?',
    options: [
      'Brake sharply wherever you are',
      'Move out of its way when it is safe to do so',
      'Follow it closely through traffic',
    ],
    answer: 1,
    explanation: 'Stay calm, check around you and make room when it is safe and legal.',
  },
  {
    category: 'road-rules',
    prompt: 'In normal dry conditions, what is the general minimum following gap?',
    options: ['At least a two-second gap', 'One car length', 'Half a second'],
    answer: 0,
    explanation: 'The two-second rule helps you keep a safe stopping distance in dry conditions. Allow more in rain.',
  },
  {
    category: 'safety',
    prompt: 'You are feeling tired on a long journey. What is the safest choice?',
    options: [
      'Open a window and keep driving',
      'Stop somewhere safe and take a proper break',
      'Drive faster to arrive sooner',
    ],
    answer: 1,
    explanation: 'A proper break in a safe place is the best way to deal with tiredness.',
  },
  {
    category: 'safety',
    prompt: 'When should you check your blind spots?',
    options: [
      'Before moving off or changing direction',
      'Only when driving on a motorway',
      'After you have started turning',
    ],
    answer: 0,
    explanation: 'Check mirrors and blind spots before moving off, turning or changing lanes.',
  },
  {
    category: 'safety',
    prompt: 'What should you do if heavy rain makes it difficult to see?',
    options: [
      'Increase your speed to get through it',
      'Slow down and increase the gap to the vehicle ahead',
      'Use hazard lights while continuing at normal speed',
    ],
    answer: 1,
    explanation: 'Slow down, leave a bigger stopping distance and use lights when visibility is seriously reduced.',
  },
  {
    category: 'motorways',
    prompt: 'When may you use the hard shoulder on a motorway?',
    options: [
      'Whenever traffic is moving slowly',
      'Only in an emergency, unless signs say otherwise',
      'To make a phone call',
    ],
    answer: 1,
    explanation: 'The hard shoulder is for emergencies unless signs specifically open it to traffic.',
  },
  {
    category: 'motorways',
    prompt: 'You miss your motorway exit. What should you do?',
    options: [
      'Reverse carefully on the hard shoulder',
      'Continue to the next exit',
      'Stop and wait for a gap to cross the central reservation',
    ],
    answer: 1,
    explanation: 'Never reverse or turn around on a motorway. Continue to the next exit.',
  },
]

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [activeQuestions, setActiveQuestions] = useState<Question[]>(questions)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  const startPractice = (category?: CategoryId) => {
    setActiveQuestions(category ? questions.filter((question) => question.category === category) : questions)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setScreen('quiz')
  }

  const finishAnswer = () => {
    if (selectedAnswer === null) return

    const nextScore = score + Number(selectedAnswer === activeQuestions[questionIndex].answer)
    setScore(nextScore)
    if (questionIndex === activeQuestions.length - 1) {
      setScreen('results')
      return
    }

    setQuestionIndex(questionIndex + 1)
    setSelectedAnswer(null)
  }

  const currentQuestion = activeQuestions[questionIndex]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" onClick={() => setScreen('home')}>
          <span className="brand-mark" aria-hidden="true">L</span>
          <span>learner<span className="brand-dot">.</span><small>YOUR THEORY TEST SIDEKICK</small></span>
        </a>
        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <button className={screen === 'home' ? 'nav-item active' : 'nav-item'} onClick={() => setScreen('home')}>
            <span aria-hidden="true">⌂</span> Overview
          </button>
          <button className={screen === 'quiz' ? 'nav-item active' : 'nav-item'} onClick={() => startPractice()}>
            <span aria-hidden="true">▤</span> Practice questions
          </button>
        </nav>
        <div className="sidebar-note">
          <span className="note-sparkle" aria-hidden="true">✳</span>
          <p>Little by little, a little becomes a lot.</p>
          <span>One question at a time.</span>
        </div>
        <div className="sidebar-footer">
          <span className="online-dot" /> Made for your next big adventure
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span className="breadcrumb">Your learning space <span>/</span> {screen === 'home' ? 'Overview' : screen === 'quiz' ? 'Practice' : 'Your results'}</span>
          <span className="topbar-pill"><span aria-hidden="true">✦</span> UK THEORY TEST PRACTICE</span>
        </header>

        {screen === 'home' && (
          <div className="dashboard">
            <section className="welcome-row">
              <div>
                <p className="eyebrow">A FRESH START, EVERY DAY</p>
                <h1>Ready when <span>you are.</span></h1>
                <p className="welcome-copy">Build your road knowledge with bite-sized practice. No pressure, just progress.</p>
              </div>
              <div className="streak-card">
                <span className="streak-icon" aria-hidden="true">✦</span>
                <div><strong>Your journey</strong><span>Starts with one question</span></div>
                <span className="journey-arrow" aria-hidden="true">↗</span>
              </div>
            </section>

            <section className="hero-card">
              <div className="hero-copy">
                <span className="hero-tag"><span /> YOUR NEXT STEP</span>
                <h2>Small practice.<br />Big confidence.</h2>
                <p>Try a quick warm-up across the topics every learner driver should know.</p>
                <button className="button button-light" onClick={() => startPractice()}>
                  Start a quick practice <span aria-hidden="true">→</span>
                </button>
                <span className="hero-meta">10 questions <span>·</span> About 5 minutes</span>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="sun" />
                <div className="hill hill-back" />
                <div className="hill hill-front" />
                <div className="road">
                  <span className="road-line" />
                  <span className="road-line" />
                  <span className="road-line" />
                </div>
                <div className="signpost"><span>LEARN</span><i /></div>
                <div className="car"><span /><i /></div>
              </div>
            </section>

            <section className="topic-section">
              <div className="section-heading">
                <div><p className="eyebrow">PICK UP WHERE YOU LIKE</p><h2>Explore a topic</h2></div>
                <span className="topic-count">4 TOPICS TO EXPLORE</span>
              </div>
              <div className="topic-grid">
                {categories.map((category, index) => (
                  <button className="topic-card" key={category.id} onClick={() => startPractice(category.id)}>
                    <span className={`topic-icon topic-icon-${index}`} aria-hidden="true">{category.icon}</span>
                    <span className="topic-title">{category.title}</span>
                    <span className="topic-description">{category.description}</span>
                    <span className="topic-footer">{questions.filter((question) => question.category === category.id).length} questions <span aria-hidden="true">↗</span></span>
                  </button>
                ))}
              </div>
            </section>
            <p className="disclaimer">Practice questions are for learning and are not official DVSA test questions.</p>
          </div>
        )}

        {screen === 'quiz' && currentQuestion && (
          <section className="quiz-wrap">
            <button className="back-link" onClick={() => setScreen('home')}><span aria-hidden="true">←</span> Back to overview</button>
            <div className="quiz-card">
              <div className="quiz-topline"><span>QUICK PRACTICE</span><span>{questionIndex + 1} <i>/</i> {activeQuestions.length}</span></div>
              <div className="progress-track"><span style={{ width: `${((questionIndex + 1) / activeQuestions.length) * 100}%` }} /></div>
              <p className="question-category">{categories.find((category) => category.id === currentQuestion.category)?.title}</p>
              <h1 className="question-title">{currentQuestion.prompt}</h1>
              <p className="answer-hint">Choose one answer</p>
              <div className="answer-list">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index
                  const isCorrect = selectedAnswer !== null && index === currentQuestion.answer
                  const isIncorrect = isSelected && index !== currentQuestion.answer
                  const className = `answer-option${isSelected ? ' selected' : ''}${isCorrect ? ' correct' : ''}${isIncorrect ? ' incorrect' : ''}`
                  return (
                    <button className={className} key={option} onClick={() => setSelectedAnswer(index)} disabled={selectedAnswer !== null}>
                      <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                      <span>{option}</span>
                      {isCorrect && <span className="answer-status">Correct</span>}
                      {isIncorrect && <span className="answer-status">Not quite</span>}
                    </button>
                  )
                })}
              </div>
              {selectedAnswer !== null && (
                <div className={`explanation${selectedAnswer === currentQuestion.answer ? ' explanation-correct' : ''}`}>
                  <strong>{selectedAnswer === currentQuestion.answer ? 'That’s right!' : 'Good to know'}</strong>
                  <span>{currentQuestion.explanation}</span>
                </div>
              )}
              <div className="quiz-actions">
                <span className="quiz-encouragement">You’ve got this. Take your time.</span>
                <button className="button button-dark" onClick={finishAnswer} disabled={selectedAnswer === null}>
                  {questionIndex === activeQuestions.length - 1 ? 'See my results' : 'Next question'} <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
            <p className="disclaimer quiz-disclaimer">Practice questions are for learning and are not official DVSA test questions.</p>
          </section>
        )}

        {screen === 'results' && (
          <section className="results-wrap">
            <div className="result-sparkle" aria-hidden="true">✦</div>
            <p className="eyebrow">PRACTICE COMPLETE</p>
            <h1>Look at you, <span>go!</span></h1>
            <p className="result-copy">Every question is a step towards feeling more confident on the road.</p>
            <div className="score-card">
              <span className="score-label">YOUR SCORE</span>
              <strong>{score}<span> / {activeQuestions.length}</span></strong>
              <div className="score-track"><span style={{ width: `${(score / activeQuestions.length) * 100}%` }} /></div>
              <p>{score === activeQuestions.length ? 'A perfect round. Brilliant work!' : 'Nice work showing up. Keep practising and you’ll get there.'}</p>
            </div>
            <div className="result-actions">
              <button className="button button-dark" onClick={() => startPractice()}>Try all questions <span aria-hidden="true">→</span></button>
              <button className="button button-outline" onClick={() => setScreen('home')}>Back to overview</button>
            </div>
            <p className="disclaimer">This is a practice score, not an official DVSA test result.</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
