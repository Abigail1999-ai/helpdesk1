import { useEffect, useState } from "react";

export default function HomePage() {
  const [response, setResponse] = useState("Loading...");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setResponse(JSON.stringify(data)))
      .catch(() => setResponse("Could not reach the server"));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50">
      <h1 className="text-4xl font-bold text-slate-900">Helpdesk</h1>
      <p className="text-slate-600">Welcome. Server response:</p>
      <pre className="rounded bg-white p-4 shadow">{response}</pre>
    </main>
  );
}
