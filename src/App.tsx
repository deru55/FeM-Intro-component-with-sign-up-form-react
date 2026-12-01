import SignupForm from "./components/SignupForm/SignupForm";

import "./App.css";

function App() {
  return (
    <>
      <main>
        <section className="intro">
          <h1 className="intro__title">Learn to code by watching others</h1>

          <p>
            See how experienced developers solve problems in real-time. Watching scripted tutorial is great, but understanding how developers think is
            invaluable.
          </p>
        </section>

        <section className="signup">
          <p className="signup__trial">
            <strong>Try it free 7 days</strong> then $20/mo. thereafter
          </p>

          <SignupForm />
        </section>
      </main>
    </>
  );
}

export default App;
