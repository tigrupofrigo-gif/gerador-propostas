import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  X,
  ArrowUp,
  ArrowDown,
  FileDown,
  Upload,
} from "lucide-react";
import type { Proposal, SectionId } from "../../lib/proposal";
import { fmtDateLong, addDaysIso } from "../../lib/proposal";
import { useProposals } from "../../store/useProposals";
import { themes, fontPairs, sectionOrder } from "./editorConfig";

function Group({
  label,
  defaultOpen = false,
  children,
}: {
  label: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b" style={{ borderColor: "var(--border-soft)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 px-1 text-xs font-semibold uppercase tracking-widest"
        style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}
      >
        {label}
        {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
      </button>
      {open && <div className="pb-4 space-y-3">{children}</div>}
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors"
        style={{
          background: "var(--paper-2)",
          color: "var(--ink)",
          border: "1px solid var(--border-soft)",
          fontFamily: "var(--font-body)",
        }}
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors resize-y"
        style={{
          background: "var(--paper-2)",
          color: "var(--ink)",
          border: "1px solid var(--border-soft)",
          fontFamily: "var(--font-body)",
        }}
      />
    </div>
  );
}

function LogoUpload({ onUpload }: { onUpload: (dataUrl: string) => void }) {
  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onUpload(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <label className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors" style={{ background: "var(--paper-2)", color: "var(--ink-dim)", border: "1px dashed var(--border-soft)" }}>
      <Upload className="w-3.5 h-3.5" />
      <span>Upload logo</span>
      <input type="file" accept="image/*" onChange={handle} className="hidden" />
    </label>
  );
}

export function EditorPanel({ proposal, onExport }: { proposal: Proposal; onExport: () => void }) {
  const update = useProposals((s) => s.update);
  const navigate = useNavigate();
  const p = proposal;

  const patch = (partial: Partial<Proposal>) => update(p.id, partial);

  const moveSection = (idx: number, dir: -1 | 1) => {
    const sections = [...p.sections];
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    [sections[idx], sections[target]] = [sections[target], sections[idx]];
    patch({ sections });
  };

  const toggleSection = (id: SectionId) => {
    const sections = p.sections.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s));
    patch({ sections });
  };

  const addDeliverable = () => {
    patch({
      deliverables: [
        ...p.deliverables,
        { id: crypto.randomUUID().slice(0, 10), title: "", desc: "", value: 0, bonus: false },
      ],
    });
  };

  const updateDeliverable = (id: string, partial: Partial<{ title: string; desc: string; value: number; bonus: boolean }>) => {
    patch({
      deliverables: p.deliverables.map((d) => (d.id === id ? { ...d, ...partial } : d)),
    });
  };

  const removeDeliverable = (id: string) => {
    patch({ deliverables: p.deliverables.filter((d) => d.id !== id) });
  };

  const addMethodStep = () => {
    patch({
      methodSteps: [...p.methodSteps, { id: crypto.randomUUID().slice(0, 10), title: "" }],
    });
  };

  const updateMethodStep = (id: string, title: string) => {
    patch({ methodSteps: p.methodSteps.map((s) => (s.id === id ? { ...s, title } : s)) });
  };

  const removeMethodStep = (id: string) => {
    patch({ methodSteps: p.methodSteps.filter((s) => s.id !== id) });
  };

  const addMilestone = () => {
    patch({
      milestones: [...p.milestones, { id: crypto.randomUUID().slice(0, 10), title: "" }],
    });
  };

  const updateMilestone = (id: string, title: string) => {
    patch({ milestones: p.milestones.map((m) => (m.id === id ? { ...m, title } : m)) });
  };

  const removeMilestone = (id: string) => {
    patch({ milestones: p.milestones.filter((m) => m.id !== id) });
  };

  const addTestimonial = () => {
    if (p.testimonials.length >= 3) return;
    patch({
      testimonials: [
        ...p.testimonials,
        { id: crypto.randomUUID().slice(0, 10), name: "", company: "", result: "", text: "" },
      ],
    });
  };

  const updateTestimonial = (id: string, partial: Partial<{ name: string; company: string; result: string; text: string }>) => {
    patch({ testimonials: p.testimonials.map((t) => (t.id === id ? { ...t, ...partial } : t)) });
  };

  const removeTestimonial = (id: string) => {
    patch({ testimonials: p.testimonials.filter((t) => t.id !== id) });
  };

  return (
    <div
      className="w-full lg:w-[380px] lg:sticky lg:top-0 h-screen overflow-y-auto"
      style={{ background: "var(--app-bg)", borderRight: "1px solid var(--border-soft)" }}
    >
      <div className="p-4 border-b" style={{ borderColor: "var(--border-soft)" }}>
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => navigate("/")}
            className="text-xs flex items-center gap-1 transition-colors"
            style={{ color: "var(--ink-dim)" }}
          >
            ← Nova proposta
          </button>
          <span className="text-[10px]" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
            Auto-salvo
          </span>
        </div>
        <button
          onClick={onExport}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          style={{ background: "var(--accent)", color: "var(--paper)" }}
        >
          <FileDown className="w-4 h-4" />
          Exportar PDF
        </button>
      </div>

      <div className="p-4">
        <Group label="A · Sua marca" defaultOpen>
          <Input label="Nome da empresa" value={p.company} onChange={(v) => patch({ company: v })} placeholder="Ex: Eleva Digital" />
          <LogoUpload onUpload={(url) => patch({ logoDataUrl: url })} />
          <div>
            <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
              Cor de destaque
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={p.accent}
                onChange={(e) => patch({ accent: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-0"
              />
              <input
                type="text"
                value={p.accent}
                onChange={(e) => patch({ accent: e.target.value })}
                className="flex-1 px-3 py-1.5 rounded-lg text-xs outline-none"
                style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)", fontFamily: "var(--font-mono)" }}
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
              Tema
            </label>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => patch({ theme: t.id })}
                  className="p-2 rounded-lg text-xs text-left transition-all"
                  style={{
                    background: p.theme === t.id ? "var(--paper-2)" : "transparent",
                    border: p.theme === t.id ? "2px solid var(--accent)" : "1px solid var(--border-soft)",
                    color: "var(--ink)",
                  }}
                >
                  <div className="flex gap-1 mb-1">
                    <div className="w-3 h-3 rounded-full" style={{ background: t.swatch1 }} />
                    <div className="w-3 h-3 rounded-full" style={{ background: t.swatch2 }} />
                  </div>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
              Par de fontes
            </label>
            <div className="grid grid-cols-2 gap-2">
              {fontPairs.map((f) => (
                <button
                  key={f.id}
                  onClick={() => patch({ fontPair: f.id })}
                  className="p-2 rounded-lg text-xs text-left transition-all"
                  style={{
                    background: p.fontPair === f.id ? "var(--paper-2)" : "transparent",
                    border: p.fontPair === f.id ? "2px solid var(--accent)" : "1px solid var(--border-soft)",
                    color: "var(--ink)",
                  }}
                >
                  <div className="font-semibold mb-0.5" style={{ fontFamily: f.heading }}>{f.label}</div>
                  <div className="text-[10px]" style={{ color: "var(--ink-dim)", fontFamily: f.body }}>Aa Bb Cc 123</div>
                </button>
              ))}
            </div>
          </div>
        </Group>

        <Group label="B · Cliente">
          <Input label="Nome do cliente" value={p.clientName} onChange={(v) => patch({ clientName: v })} />
          <Input label="Empresa do cliente" value={p.clientCompany} onChange={(v) => patch({ clientCompany: v })} />
        </Group>

        <Group label="C · Proposta">
          <Input label="Oferta" value={p.offer} onChange={(v) => patch({ offer: v })} placeholder="Ex: Gestão completa de marketing" />
          <Input label="Data da proposta" value={p.proposalDate} onChange={(v) => patch({ proposalDate: v })} type="date" />
          <Input label="Validade (dias)" value={p.validityDays} onChange={(v) => patch({ validityDays: Number(v) || 15 })} type="number" />
          <div className="text-[10px]" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
            Válida até {fmtDateLong(addDaysIso(p.proposalDate, p.validityDays))}
          </div>
          <Input label="Consultor(a)" value={p.consultant} onChange={(v) => patch({ consultant: v })} />
          <Input label="Cargo" value={p.consultantRole} onChange={(v) => patch({ consultantRole: v })} />
        </Group>

        <Group label="D · Seções do documento">
          {sectionOrder.map((s, i) => {
            const sec = p.sections.find((x) => x.id === s.id);
            const enabled = sec?.enabled ?? true;
            return (
              <div key={s.id} className="flex items-center gap-2">
                <button
                  onClick={() => toggleSection(s.id)}
                  className="w-4 h-4 rounded flex items-center justify-center text-[10px]"
                  style={{
                    background: enabled ? "var(--accent)" : "var(--paper-2)",
                    color: enabled ? "var(--paper)" : "var(--ink-dim)",
                    border: "1px solid var(--border-soft)",
                  }}
                >
                  {enabled ? "✓" : ""}
                </button>
                <span className="flex-1 text-xs" style={{ color: "var(--ink)" }}>{s.label}</span>
                <button onClick={() => moveSection(i, -1)} disabled={i === 0} className="p-0.5 disabled:opacity-30" style={{ color: "var(--ink-dim)" }}>
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button onClick={() => moveSection(i, 1)} disabled={i === sectionOrder.length - 1} className="p-0.5 disabled:opacity-30" style={{ color: "var(--ink-dim)" }}>
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </Group>

        <Group label="Capa">
          <Input label="Eyebrow" value={p.coverEyebrow} onChange={(v) => patch({ coverEyebrow: v })} />
          <Textarea label="Headline" value={p.coverHeadline} onChange={(v) => patch({ coverHeadline: v })} placeholder="O caminho para..." rows={2} />
          <Textarea label="Subtítulo" value={p.coverSubtitle} onChange={(v) => patch({ coverSubtitle: v })} rows={2} />
        </Group>

        <Group label="Diagnóstico">
          <Textarea label="Texto de diagnóstico" value={p.diagnosisText} onChange={(v) => patch({ diagnosisText: v })} rows={4} />
          <Input label="Custo mensal (R$)" value={p.monthlyPainCost} onChange={(v) => patch({ monthlyPainCost: Number(v) || 0 })} type="number" />
        </Group>

        <Group label="O Método">
          <Input label="Nome do método" value={p.methodName} onChange={(v) => patch({ methodName: v })} />
          <Textarea label="Introdução" value={p.methodIntro} onChange={(v) => patch({ methodIntro: v })} rows={3} />
          <div>
            <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
              Etapas do método
            </label>
            {p.methodSteps.map((s) => (
              <div key={s.id} className="flex items-center gap-1 mb-1">
                <input
                  value={s.title}
                  onChange={(e) => updateMethodStep(s.id, e.target.value)}
                  className="flex-1 px-2 py-1.5 rounded text-xs outline-none"
                  style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)" }}
                  placeholder="Etapa..."
                />
                <button onClick={() => removeMethodStep(s.id)} className="p-1" style={{ color: "var(--ink-dim)" }}>
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button onClick={addMethodStep} className="flex items-center gap-1 text-[11px] mt-1" style={{ color: "var(--accent)" }}>
              <Plus className="w-3 h-3" /> Adicionar etapa
            </button>
          </div>
          <div>
            <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
              Marcos (timeline)
            </label>
            {p.milestones.map((m) => (
              <div key={m.id} className="flex items-center gap-1 mb-1">
                <input
                  value={m.title}
                  onChange={(e) => updateMilestone(m.id, e.target.value)}
                  className="flex-1 px-2 py-1.5 rounded text-xs outline-none"
                  style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)" }}
                  placeholder="Ex: Mês 1"
                />
                <button onClick={() => removeMilestone(m.id)} className="p-1" style={{ color: "var(--ink-dim)" }}>
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button onClick={addMilestone} className="flex items-center gap-1 text-[11px] mt-1" style={{ color: "var(--accent)" }}>
              <Plus className="w-3 h-3" /> Adicionar marco
            </button>
          </div>
        </Group>

        <Group label="Value Stack">
          {p.deliverables.map((d) => (
            <div key={d.id} className="p-3 rounded-lg space-y-2" style={{ background: "var(--paper-2)", border: "1px solid var(--border-soft)" }}>
              <div className="flex items-center justify-between">
                <input
                  value={d.title}
                  onChange={(e) => updateDeliverable(d.id, { title: e.target.value })}
                  className="flex-1 px-2 py-1 rounded text-xs font-semibold outline-none"
                  style={{ background: "transparent", color: "var(--ink)" }}
                  placeholder="Título do entregável"
                />
                <button onClick={() => removeDeliverable(d.id)} className="p-1" style={{ color: "var(--ink-dim)" }}>
                  <X className="w-3 h-3" />
                </button>
              </div>
              <textarea
                value={d.desc}
                onChange={(e) => updateDeliverable(d.id, { desc: e.target.value })}
                className="w-full px-2 py-1 rounded text-[11px] outline-none resize-none"
                style={{ background: "transparent", color: "var(--ink-dim)" }}
                rows={1}
                placeholder="Descrição"
              />
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={d.value}
                  onChange={(e) => updateDeliverable(d.id, { value: Number(e.target.value) || 0 })}
                  className="w-24 px-2 py-1 rounded text-xs outline-none"
                  style={{ background: "transparent", color: "var(--accent)", fontFamily: "var(--font-mono)" }}
                  placeholder="Valor"
                />
                <label className="flex items-center gap-1 text-[10px] cursor-pointer" style={{ color: "var(--ink-dim)" }}>
                  <input
                    type="checkbox"
                    checked={!!d.bonus}
                    onChange={(e) => updateDeliverable(d.id, { bonus: e.target.checked })}
                    className="rounded"
                  />
                  Bônus
                </label>
              </div>
            </div>
          ))}
          <button onClick={addDeliverable} className="flex items-center gap-1 text-[11px]" style={{ color: "var(--accent)" }}>
            <Plus className="w-3 h-3" /> Adicionar entregável
          </button>
        </Group>

        <Group label="Prova e autoridade">
          <Textarea label="Bio" value={p.bioText} onChange={(v) => patch({ bioText: v })} rows={3} />
          <Input label="Credenciais" value={p.bioCredentials} onChange={(v) => patch({ bioCredentials: v })} />
          <Input label="Linha de métricas" value={p.metricsLine} onChange={(v) => patch({ metricsLine: v })} />
          <div>
            <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
              Depoimentos ({p.testimonials.length}/3)
            </label>
            {p.testimonials.map((t) => (
              <div key={t.id} className="p-2 rounded-lg space-y-1 mb-2" style={{ background: "var(--paper-2)", border: "1px solid var(--border-soft)" }}>
                <div className="flex justify-between">
                  <input
                    value={t.name}
                    onChange={(e) => updateTestimonial(t.id, { name: e.target.value })}
                    className="flex-1 px-2 py-1 rounded text-xs outline-none"
                    style={{ background: "transparent", color: "var(--ink)" }}
                    placeholder="Nome"
                  />
                  <button onClick={() => removeTestimonial(t.id)} className="p-1" style={{ color: "var(--ink-dim)" }}>
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <input
                  value={t.company}
                  onChange={(e) => updateTestimonial(t.id, { company: e.target.value })}
                  className="w-full px-2 py-1 rounded text-[11px] outline-none"
                  style={{ background: "transparent", color: "var(--ink-dim)" }}
                  placeholder="Empresa"
                />
                <input
                  value={t.result}
                  onChange={(e) => updateTestimonial(t.id, { result: e.target.value })}
                  className="w-full px-2 py-1 rounded text-[11px] outline-none"
                  style={{ background: "transparent", color: "var(--accent)" }}
                  placeholder="Resultado (ex: 3x em 90 dias)"
                />
                <textarea
                  value={t.text}
                  onChange={(e) => updateTestimonial(t.id, { text: e.target.value })}
                  className="w-full px-2 py-1 rounded text-[11px] outline-none resize-none"
                  style={{ background: "transparent", color: "var(--ink-dim)" }}
                  rows={2}
                  placeholder="Texto do depoimento"
                />
              </div>
            ))}
            {p.testimonials.length < 3 && (
              <button onClick={addTestimonial} className="flex items-center gap-1 text-[11px]" style={{ color: "var(--accent)" }}>
                <Plus className="w-3 h-3" /> Adicionar depoimento
              </button>
            )}
          </div>
        </Group>

        <Group label="Investimento">
          <div>
            <label className="block text-[11px] mb-1 uppercase tracking-wider" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
              Forma de pagamento
            </label>
            <div className="flex gap-2">
              {([["cartao", "Cartão"], ["pix", "PIX"], ["boleto", "Boleto"]] as const).map(([mode, label]) => (
                <button
                  key={mode}
                  onClick={() => patch({ payMode: mode })}
                  className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: p.payMode === mode ? "var(--accent)" : "var(--paper-2)",
                    color: p.payMode === mode ? "var(--paper)" : "var(--ink-dim)",
                    border: `1px solid ${p.payMode === mode ? "var(--accent)" : "var(--border-soft)"}`,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {p.payMode === "cartao" && (
            <>
              <Input label="Parcela (R$)" value={p.cardInstallment} onChange={(v) => patch({ cardInstallment: Number(v) || 0 })} type="number" />
              <Input label="Parcelas" value={p.cardCount} onChange={(v) => patch({ cardCount: Number(v) || 1 })} type="number" />
            </>
          )}
          {p.payMode === "pix" && (
            <>
              <Input label="Valor à vista (R$)" value={p.pixValue} onChange={(v) => patch({ pixValue: Number(v) || 0 })} type="number" />
              <Input label="Desconto PIX (%)" value={p.pixDiscount} onChange={(v) => patch({ pixDiscount: Number(v) || 0 })} type="number" />
            </>
          )}
          {p.payMode === "boleto" && (
            <>
              <Input label="Parcela (R$)" value={p.boletoInstallment} onChange={(v) => patch({ boletoInstallment: Number(v) || 0 })} type="number" />
              <Input label="Parcelas" value={p.boletoCount} onChange={(v) => patch({ boletoCount: Number(v) || 1 })} type="number" />
            </>
          )}

          <div>
            <label className="flex items-center gap-2 text-xs cursor-pointer" style={{ color: "var(--ink)" }}>
              <input
                type="checkbox"
                checked={p.guaranteeEnabled}
                onChange={(e) => patch({ guaranteeEnabled: e.target.checked })}
              />
              Habilitar garantia
            </label>
          </div>
          {p.guaranteeEnabled && (
            <Textarea label="Texto da garantia" value={p.guaranteeText} onChange={(v) => patch({ guaranteeText: v })} rows={3} />
          )}
          <Input label="Razão de urgência" value={p.urgencyReason} onChange={(v) => patch({ urgencyReason: v })} placeholder="Ex: trabalhamos com no máximo 5 clientes" />
          <Input label="Texto de preço cheio" value={p.fullPriceText} onChange={(v) => patch({ fullPriceText: v })} placeholder="Ex: Investimento total: R$ 100.000" />
        </Group>

        <Group label="Fechamento">
          <Textarea label="Mensagem de fechamento" value={p.closingMessage} onChange={(v) => patch({ closingMessage: v })} rows={3} />
          <Input label="Texto do CTA" value={p.ctaText} onChange={(v) => patch({ ctaText: v })} />
        </Group>
      </div>
    </div>
  );
}
