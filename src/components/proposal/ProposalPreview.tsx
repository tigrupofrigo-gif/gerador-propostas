import type { Proposal, SectionId } from "../../lib/proposal";
import { fmtBRL, fmtDateLong, addDaysIso, valueStackSum, realPrice, pricePerDay } from "../../lib/proposal";
import { ShieldCheck } from "lucide-react";

const sectionLabels: Record<SectionId, string> = {
  diagnostico: "Diagnóstico",
  metodo: "Método",
  valuestack: "Value Stack",
  prova: "Prova e Autoridade",
  investimento: "Investimento",
  fechamento: "Fechamento",
};

function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline gap-3 mb-2">
        <span className="text-xs font-medium tracking-widest uppercase" style={{ fontFamily: "var(--font-mono)", color: "var(--ink-dim)" }}>
          SEÇÃO
        </span>
        <span className="text-sm font-bold" style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
          {number}
        </span>
      </div>
      <h2
        className="text-3xl font-bold tracking-tight"
        style={{ fontFamily: "var(--font-heading)", color: "var(--ink)" }}
      >
        {title}
      </h2>
    </div>
  );
}

function CoverPage({ p }: { p: Proposal }) {
  return (
    <div className="a4-page paper-radial flex flex-col justify-between">
      <div>
        {p.logoDataUrl ? (
          <img src={p.logoDataUrl} alt={p.company} className="h-10 mb-6 object-contain" />
        ) : p.company ? (
          <div className="wordmark text-xl mb-6" style={{ color: "var(--accent)" }}>
            {p.company}
          </div>
        ) : null}

        <div className="chip mb-6">{p.coverEyebrow}</div>

        <h1
          className="text-[52px] leading-[1.05] font-bold tracking-tight mb-6"
          style={{ fontFamily: "var(--font-heading)", color: "var(--ink)" }}
        >
          {p.coverHeadline || "Sua headline aqui"}
        </h1>

        <p className="text-base leading-relaxed max-w-lg" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>
          {p.coverSubtitle || "Subtítulo da proposta"}
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4 pt-8 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <div>
          <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Preparado para</div>
          <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{p.clientName || "—"}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Empresa</div>
          <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{p.clientCompany || "—"}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Data</div>
          <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{fmtDateLong(p.proposalDate)}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Válida até</div>
          <div className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{fmtDateLong(addDaysIso(p.proposalDate, p.validityDays))}</div>
        </div>
      </div>
    </div>
  );
}

function DiagnosisPage({ p }: { p: Proposal }) {
  const months6 = p.monthlyPainCost * 6;
  const months12 = p.monthlyPainCost * 12;

  return (
    <div className="a4-page paper">
      <SectionHeader number="01" title={sectionLabels.diagnostico} />

      <p className="text-sm leading-relaxed mb-8 max-w-lg" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>
        {p.diagnosisText || "Insira o texto de diagnóstico no editor."}
      </p>

      {p.monthlyPainCost > 0 && (
        <div className="grid grid-cols-3 gap-4">
          <div className="p-5 rounded-xl" style={{ background: "var(--paper-2)", border: "1px solid var(--border-soft)" }}>
            <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Custo mensal</div>
            <div className="text-2xl font-bold" style={{ color: "var(--ink)", fontFamily: "var(--font-heading)" }}>{fmtBRL(p.monthlyPainCost)}</div>
          </div>
          <div className="p-5 rounded-xl" style={{ background: "var(--paper-2)", border: "1px solid var(--border-soft)" }}>
            <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Em 6 meses</div>
            <div className="text-2xl font-bold" style={{ color: "var(--ink)", fontFamily: "var(--font-heading)" }}>{fmtBRL(months6)}</div>
          </div>
          <div className="p-5 rounded-xl" style={{ background: "var(--paper-2)", border: "2px solid var(--accent)" }}>
            <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Em 12 meses</div>
            <div className="text-2xl font-bold" style={{ color: "var(--accent)", fontFamily: "var(--font-heading)" }}>{fmtBRL(months12)}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function MethodPage({ p }: { p: Proposal }) {
  return (
    <div className="a4-page paper">
      <SectionHeader number="02" title={sectionLabels.metodo} />

      {p.methodName && (
        <div className="chip-accent mb-4">{p.methodName}</div>
      )}

      <p className="text-sm leading-relaxed mb-8 max-w-lg" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>
        {p.methodIntro || "Insira a introdução do método no editor."}
      </p>

      {p.methodSteps.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {p.methodSteps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)" }}>
              <span style={{ color: "var(--accent)" }}>{String(i + 1).padStart(2, "0")}</span>
              <span>{s.title}</span>
            </div>
          ))}
        </div>
      )}

      {p.milestones.length > 0 && (
        <div className="flex items-center gap-0 mt-4">
          {p.milestones.map((m, i) => (
            <div key={m.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full" style={{ background: "var(--accent)" }} />
                <div className="text-[10px] mt-1.5 whitespace-nowrap" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>{m.title}</div>
              </div>
              {i < p.milestones.length - 1 && (
                <div className="w-16 h-px mx-1" style={{ background: "var(--border-soft)" }} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ValueStackPage({ p }: { p: Proposal }) {
  const regulars = p.deliverables.filter((d) => !d.bonus);
  const bonuses = p.deliverables.filter((d) => d.bonus);
  const total = valueStackSum(p);

  return (
    <div className="a4-page paper">
      <SectionHeader number="03" title={sectionLabels.valuestack} />

      <div className="space-y-0">
        {regulars.map((d) => (
          <div key={d.id} className="no-break">
            <div className="flex items-start gap-3 py-3">
              <span className="gold-check text-sm mt-0.5" style={{ fontFamily: "var(--font-body)" }}>{d.title}</span>
              <span className="dot-lead" />
              <span className="text-sm font-semibold whitespace-nowrap" style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>{fmtBRL(d.value)}</span>
            </div>
            {d.desc && (
              <p className="text-xs ml-5 mb-2" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>{d.desc}</p>
            )}
          </div>
        ))}
      </div>

      {bonuses.length > 0 && (
        <div className="mt-6 space-y-3">
          {bonuses.map((d) => (
            <div key={d.id} className="bonus-card">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{d.title}</span>
                  {d.desc && <p className="text-xs mt-0.5" style={{ color: "var(--ink-dim)" }}>{d.desc}</p>}
                </div>
                <div className="text-right">
                  <div className="text-xs line-through" style={{ color: "var(--ink-dim)" }}>{fmtBRL(d.value)}</div>
                  <div className="text-xs font-medium" style={{ color: "var(--accent)" }}>Incluso nesta proposta</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 pt-6 border-t" style={{ borderColor: "var(--border-soft)" }}>
        <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
          Valor total se contratado separadamente
        </div>
        <div className="text-4xl font-bold line-through" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-heading)" }}>
          {fmtBRL(total)}
        </div>
      </div>
    </div>
  );
}

function ProofPage({ p }: { p: Proposal }) {
  const initial = (p.consultant || "C").charAt(0).toUpperCase();

  return (
    <div className="a4-page paper">
      <SectionHeader number="04" title={sectionLabels.prova} />

      <div className="flex items-start gap-4 mb-8">
        <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0" style={{ background: "var(--accent)", color: "var(--paper)" }}>
          {initial}
        </div>
        <div>
          <div className="font-semibold text-sm" style={{ color: "var(--ink)", fontFamily: "var(--font-heading)" }}>{p.consultant || "Seu nome"}</div>
          <div className="text-xs mb-1" style={{ color: "var(--accent)" }}>{p.consultantRole || "Seu cargo"}</div>
          {p.bioText && <p className="text-xs leading-relaxed" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>{p.bioText}</p>}
          {p.bioCredentials && <div className="text-[10px] mt-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>{p.bioCredentials}</div>}
        </div>
      </div>

      {p.metricsLine && (
        <div className="p-4 rounded-xl mb-8 text-sm font-medium" style={{ background: "var(--paper-2)", color: "var(--ink)", border: "1px solid var(--border-soft)" }}>
          {p.metricsLine}
        </div>
      )}

      <div className="space-y-4">
        {p.testimonials.map((t) => (
          <div key={t.id} className="p-4 rounded-xl" style={{ background: "var(--paper-2)", border: "1px solid var(--border-soft)" }}>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{t.name}</span>
                <span className="text-xs ml-2" style={{ color: "var(--ink-dim)" }}>· {t.company}</span>
              </div>
              <span className="chip">{t.result}</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>"{t.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InvestmentPage({ p }: { p: Proposal }) {
  const perDay = pricePerDay(p);
  let priceDisplay = "";
  if (p.payMode === "cartao") {
    priceDisplay = `${p.cardCount}x de ${fmtBRL(p.cardInstallment)}`;
  } else if (p.payMode === "pix") {
    priceDisplay = `${fmtBRL(realPrice(p))} à vista`;
  } else {
    priceDisplay = `${p.boletoCount}x de ${fmtBRL(p.boletoInstallment)}`;
  }

  return (
    <div className="a4-page paper-radial">
      <SectionHeader number="05" title={sectionLabels.investimento} />

      {p.fullPriceText && (
        <div className="text-lg line-through mb-4" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-heading)" }}>
          {p.fullPriceText}
        </div>
      )}

      <div className="invest-card mb-6">
        <div className="relative z-10">
          <div className="text-4xl font-bold mb-3" style={{ color: "var(--ink)", fontFamily: "var(--font-heading)" }}>
            {priceDisplay}
          </div>
          <div className="chip">Menos de {fmtBRL(perDay)} por dia</div>
        </div>
      </div>

      {p.guaranteeEnabled && p.guaranteeText && (
        <div className="flex items-start gap-3 p-4 rounded-xl mb-4" style={{ background: "color-mix(in srgb, var(--accent) 5%, var(--paper))", border: "1px solid color-mix(in srgb, var(--accent) 20%, transparent)" }}>
          <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink)" }}>{p.guaranteeText}</p>
        </div>
      )}

      <div className="p-4 rounded-xl" style={{ background: "var(--paper-2)", border: "1px solid var(--border-soft)" }}>
        <div className="text-xs" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
          Esta proposta é válida até <strong style={{ color: "var(--ink)" }}>{fmtDateLong(addDaysIso(p.proposalDate, p.validityDays))}</strong>
        </div>
        {p.urgencyReason && (
          <div className="text-xs mt-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>
            {p.urgencyReason}
          </div>
        )}
      </div>
    </div>
  );
}

function ClosingPage({ p }: { p: Proposal }) {
  return (
    <div className="a4-page paper-radial flex flex-col justify-between">
      <div>
        <SectionHeader number="06" title={sectionLabels.fechamento} />

        <p className="text-sm leading-relaxed mb-8 max-w-lg" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-body)" }}>
          {p.closingMessage || "Insira a mensagem de fechamento no editor."}
        </p>

        <div className="chip-accent text-base px-6 py-3 mb-12">
          {p.ctaText || "Confirmar proposta"}
        </div>
      </div>

      <div>
        <div className="grid grid-cols-2 gap-12 mb-8">
          <div>
            <div className="text-[10px] uppercase tracking-widest mb-4" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>Pela empresa</div>
            <div className="border-b pb-1" style={{ borderColor: "var(--border-soft)" }}>
              <div className="text-xs" style={{ color: "var(--ink-dim)" }}>{p.company || "Nome da empresa"}</div>
            </div>
            <div className="text-[10px] mt-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>{p.consultant || "Responsável"}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest mb-4" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>De acordo</div>
            <div className="border-b pb-1" style={{ borderColor: "var(--border-soft)" }}>
              <div className="text-xs" style={{ color: "var(--ink-dim)" }}>{p.clientCompany || "Nome do cliente"}</div>
            </div>
            <div className="text-[10px] mt-1" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>{p.clientName || "Responsável"}</div>
          </div>
        </div>

        <div className="text-[10px]" style={{ color: "var(--ink-dim)", fontFamily: "var(--font-mono)" }}>
          Válida até {fmtDateLong(addDaysIso(p.proposalDate, p.validityDays))}
        </div>
      </div>
    </div>
  );
}

const pageComponents: Record<SectionId, React.FC<{ p: Proposal }>> = {
  diagnostico: DiagnosisPage,
  metodo: MethodPage,
  valuestack: ValueStackPage,
  prova: ProofPage,
  investimento: InvestmentPage,
  fechamento: ClosingPage,
};

export function ProposalPreview({ proposal }: { proposal: Proposal }) {
  const enabledSections = proposal.sections.filter((s) => s.enabled);

  return (
    <div
      id="print-root"
      data-theme={proposal.theme}
      data-font={proposal.fontPair}
      style={{ ["--accent" as string]: proposal.accent }}
      className="flex flex-col items-center gap-8 py-8"
    >
      <CoverPage p={proposal} />
      {enabledSections.map((s) => {
        const Comp = pageComponents[s.id];
        return Comp ? <Comp key={s.id} p={proposal} /> : null;
      })}
    </div>
  );
}
