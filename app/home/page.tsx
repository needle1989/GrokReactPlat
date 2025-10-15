import { WorkflowCards } from "./components/WorkflowCards";
import { workflows } from "./data";

export default function HomePage() {
  return (
    <div className="min-h-screen p-8 pb-20 font-[family-name:var(--font-geist-sans)] bg-gray-50">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">AI Solutions for Government</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore our range of AI-powered solutions designed to enhance government operations and service delivery
        </p>
      </header>

      <main className="max-w-7xl mx-auto">
        <WorkflowCards workflows={workflows} />
      </main>
    </div>
  );
} 