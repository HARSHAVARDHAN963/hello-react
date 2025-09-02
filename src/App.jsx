export default function App() {
  const sayHi = () => alert("Hello! 🎉 You clicked the button.");

  return (
    <main className="page">
      <div className="card" role="region" aria-label="Hello World card">
        <div className="glow" aria-hidden="true" />
        <header className="head">
          <div className="logo" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="12" height="12" rx="2" stroke="currentColor" opacity="0.85" />
              <path d="M15 9h6M18 6v6" stroke="currentColor" strokeLinecap="round" opacity="0.85" />
            </svg>
          </div>
          <div>
            <div className="title">Hello, World!</div>
            <div className="subtle">Your first professional-looking React page.</div>
          </div>
        </header>

        <section className="hero">
          <h1>Welcome to your first React site 👋</h1>
          <p>This page lives in <code>src/App.jsx</code>. Edit, save, and it magically updates. ✨</p>
          <button className="cta" onClick={sayHi} aria-label="Say hello">
            <span>Click me</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </section>

        <div className="row">
          <div className="mini">
            <strong>What is this?</strong>
            <p className="subtle">A clean, modern React starter you can keep building on.</p>
          </div>
          <div className="mini">
            <strong>How do I edit it?</strong>
            <p className="subtle">Open <code>src/App.jsx</code> in VS Code. Change text → Save → Browser updates.</p>
          </div>
        </div>

        <footer className="foot">
          Built with React + Vite • <a href="#" onClick={(e)=>{e.preventDefault(); alert('Tip: src/index.css controls the styles.')}}>Learn more</a>
        </footer>
      </div>
    </main>
  );
}
