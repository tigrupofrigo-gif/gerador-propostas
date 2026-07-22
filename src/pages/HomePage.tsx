import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { templates } from "../lib/templates";
import { fromTemplate } from "../lib/templates";
import { useProposals } from "../store/useProposals";
import { Wizard } from "../components/proposal/Wizard";

export function HomePage() {
  const [showWizard, setShowWizard] = useState(false);
  const create = useProposals((s) => s.create);
  const navigate = useNavigate();

  const handleTemplate = (key: string) => {
    const p = fromTemplate(key);
    const id = create(p);
    navigate(`/editor/${id}`);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--app-bg)" }}>
      <header className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border-soft)" }}>
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" style={{ color: "var(--accent)" }} />
          <span className="text-sm font-bold tracking-tight" style={{ color: "var(--ink)", fontFamily: "var(--font-heading)" }}>
            Propostas
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--ink)" }}>
            Monte propostas comerciais
            <br />
            <span style={{ color: "var(--accent)" }}>premium</span> em minutos
          </h1>
          <p className="text-base max-w-lg mx-auto mb-8" style={{ color: "var(--ink-dim)" }}>
            Escolha um template, preencha os dados e exporte um PDF profissional. Sem login, sem complicação.
          </p>
          <button
            onClick={() => setShowWizard(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "var(--accent)", color: "var(--paper)" }}
          >
            Nova proposta
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowWizard(true)}
            className="block mx-auto mt-3 text-xs"
            style={{ color: "var(--ink-dim)" }}
          >
            Prefiro o wizard guiado →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => handleTemplate(t.key)}
                className="p-5 rounded-xl text-left transition-all hover:scale-[1.02]"
                style={{
                  background: "var(--paper)",
                  border: "1px solid var(--border-soft)",
                }}
              >
                <Icon className="w-6 h-6 mb-3" style={{ color: "var(--accent)" }} />
                <div className="text-sm font-semibold mb-1" style={{ color: "var(--ink)" }}>{t.label}</div>
                <div className="text-xs leading-relaxed" style={{ color: "var(--ink-dim)" }}>{t.description}</div>
              </button>
            );
          })}
        </div>
      </main>

      {showWizard && <Wizard onClose={() => setShowWizard(false)} />}
    </div>
  );
}
