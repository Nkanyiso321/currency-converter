import Converter from './components/Converter';

function App() {
  return (
    <div className="min-h-screen py-8 px-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
          💱 Currency Converter
        </h1>
        <p className="text-gray-600 text-lg">
          Real-time exchange rates powered by{' '}
          <a
            href="https://exchangerate.host"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-700 underline"
          >
            exchangerate.host
          </a>
        </p>
      </header>

      <main>
        <Converter />
      </main>

      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>
          Built with React, Tailwind CSS, and Vite •{' '}
          <a
            href="https://exchangerate.host"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-700"
          >
            Exchange Rate API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
