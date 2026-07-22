import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { templates } from "../../lib/templates";
import { fromTemplate } from "../../lib/templates";
import { useProposals } from "../../store/useProposals";

export function Wizard({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState("consultoria");
  const [company, setCompany] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | undefined>();
  const [accent, setAccent] = useState("#d9a94a");
  const [consultant, setConsultant] = useState("");
  const [consultantRole, setConsultantRole] = useState("");

  const create = useProposals((s) => s.create);
  const navigate = useNavigate();

  const progress = ((step + 1) / 3) * 100;

  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setLogoUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const finish = () => {
    const p = fromTemplate(selectedTemplate);
    p.company = company;
    p.logoDataUrl = logoUrl;
    p.accent = accent;
    p.consultant = consultant;
    p.consultantRole = consultantRole;
    const id = create(p);
    navigate(`/editor/${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.8)" }}>
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-8 relative" style={{ background: "var(--paper)", border: "1px solid var(--border-soft)" }}>
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg transition-colors" style={{ color: "var(--ink-dim)" }}>
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="h-1 rounded-full overflow-hidden mb-6" style={{ background: "var(--paper-2)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: "var(--accent)" }} />
          </div>

          {step === 0 && (
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-heading)", color: "var(--ink)" }}>Escolha seu segmento</h2>
              <p className="text-sm mb-6" style={{ color: "var(--ink-dim)" }}>Selecione o modelo que mais se aproxima do seu negócio.</p>
              <div className="grid grid-cols-2 gap-3">
                {templates.map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.key}
                      onClick={() => setSelectedTemplate(t.key)}
                      className="p-4 rounded-xl text-left transition-all"
                      style={{
                        background: selectedTemplate === t.key ? "var(--paper-2)" : "transparent",
                        border: selectedTemplate === t.key ? "2px solid var(--accent)" : "1px solid var(--border-soft)",
                      }}
                    >
                      <Icon className="w-5 h-5 mb-2" style={{ color: selectedTemplate === t.key ? "var(--accent)" : "var(--ink-dim)" }} />
                      <div className="text-sm font-semibold mb-0.5" style={{ color: "var(--ink)" }}>{t.label}</div>
                      <div className="text-[11px]" style={{ color: "var(--ink-dim)" }}>{t.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-heading)", color: "var(--ink)" }}>Sua marca</h2>
              <p className="text-sm mb-6" style={{ color: "var(--ink-dim)" }}>Personalize a aparência da sua proposta.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Nome da empresa</label>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                    style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)" }}
                    placeholder="Sua empresa"
                  />
                </div>
                <div>
                  <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Logo</label>
                  <label className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer" style={{ background: "var(--paper-2)", color: "var(--ink-dim)", border: "1px dashed var(--border-soft)" }}>
                    {logoUrl ? "Logo selecionada ✓" : "Upload da logo"}
                    <input type="file" accept="image/*" onChange={handleLogo} className="hidden" />
                  </label>
                </div>
                <div>
                  <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Cor de destaque</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0" />
                    <span className="text-xs" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>{accent}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-heading)", color: "var(--ink)" }}>Quem propõe</h2>
              <p className="text-sm mb-6" style={{ color: "var(--ink-dim)" }}>Quem está assinando essa proposta?</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Seu nome</label>
                  <input
                    value={consultant}
                    onChange={(e) => setConsultant(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                    style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)" }}
                    placeholder="Nome completo"
                  />
                </div>
                <div>
                  <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Cargo</label>
                  <input
                    value={consultantRole}
                    onChange={(e) => setConsultantRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                    style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)" }}
                    placeholder="Ex: Diretor(a) Comercial"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-8 pt-4 border-t" style={{ borderColor: "var(--border-soft)" }}>
          <button
            onClick={() => {
              const p = fromTemplate("consultoria");
              const id = create(p);
              navigate(`/editor/${id}`);
            }}
            className="text-xs"
            style={{ color: "var(--ink-dim)" }}
          >
            Pular e começar do zero
          </button>
          <div className="flex gap-2">
            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-lg text-sm"
                style={{ color: "var(--ink-dim)", border: "1px solid var(--border-soft)" }}
              >
                Voltar
              </button>
            )}
            {step < 2 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-4 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "var(--accent)", color: "var(--paper)" }}
              >
                Próximo
              </button>
            ) : (
              <button
                onClick={finish}
                className="px-4 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "var(--accent)", color: "var(--paper)" }}
              >
                Criar proposta
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
