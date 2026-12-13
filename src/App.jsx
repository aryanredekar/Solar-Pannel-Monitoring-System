function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-100 text-4xl">
            ☀️
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Solar Panel Monitoring System
          </h1>

          <p className="mt-4 text-slate-600">
            Software-based solar energy monitoring and management platform.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Project initialized successfully
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Simulation Mode • No IoT Hardware
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;