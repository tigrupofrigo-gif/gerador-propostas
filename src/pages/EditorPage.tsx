import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Monitor, Pencil } from "lucide-react";
import { useProposals } from "../store/useProposals";
import { EditorPanel } from "../components/proposal/EditorPanel";
import { ProposalPreview } from "../components/proposal/ProposalPreview";

export function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const proposal = useProposals((s) => (id ? s.proposals[id] : undefined));
  const navigate = useNavigate();
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [exporting, setExporting] = useState(false);

  const exportPdf = useCallback(async () => {
    setExporting(true);
    try {
      const pages = Array.from(document.querySelectorAll(".a4-page"));
      document.body.classList.add("pdf-exporting");
      await document.fonts?.ready;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const { toPng } = await import("html-to-image");
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        const dataUrl = await toPng(page, {
          pixelRatio: 2.5,
          cacheBust: true,
          backgroundColor: getComputedStyle(page).backgroundColor,
        });
        if (i > 0) pdf.addPage("a4", "portrait");
        pdf.addImage(dataUrl, "PNG", 0, 0, 210, 297, undefined, "FAST");
      }
      const slug = (proposal?.clientCompany || "proposta")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      pdf.save(`proposta-${slug}.pdf`);
      document.body.classList.remove("pdf-exporting");
    } catch (err) {
      console.error("PDF export failed:", err);
      document.body.classList.remove("pdf-exporting");
    } finally {
      setExporting(false);
    }
  }, [proposal]);

  if (!proposal) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--app-bg)" }}>
        <div className="text-center">
          <h1 className="text-xl font-bold mb-2" style={{ color: "var(--ink)", fontFamily: "var(--font-heading)" }}>
            Proposta não encontrada
          </h1>
          <p className="text-sm mb-6" style={{ color: "var(--ink-dim)" }}>
            Esta proposta não existe ou foi removida.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-lg text-sm font-semibold"
            style={{ background: "var(--accent)", color: "var(--paper)" }}
          >
            Criar nova proposta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--app-bg)" }}>
      {/* Mobile toggle */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex rounded-xl overflow-hidden shadow-lg" style={{ background: "var(--paper)", border: "1px solid var(--border-soft)" }}>
        <button
          onClick={() => setMobileTab("edit")}
          className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium transition-colors"
          style={{ background: mobileTab === "edit" ? "var(--accent)" : "transparent", color: mobileTab === "edit" ? "var(--paper)" : "var(--ink-dim)" }}
        >
          <Pencil className="w-3.5 h-3.5" />
          Editar
        </button>
        <button
          onClick={() => setMobileTab("preview")}
          className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium transition-colors"
          style={{ background: mobileTab === "preview" ? "var(--accent)" : "transparent", color: mobileTab === "preview" ? "var(--paper)" : "var(--ink-dim)" }}
        >
          <Monitor className="w-3.5 h-3.5" />
          Preview
        </button>
      </div>

      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Editor panel */}
        <div className={`${mobileTab === "edit" ? "block" : "hidden"} lg:block`}>
          <EditorPanel proposal={proposal} onExport={exportPdf} />
        </div>

        {/* Preview */}
        <div className={`${mobileTab === "preview" ? "block" : "hidden"} lg:block flex-1 overflow-auto`}>
          <div className="overflow-x-auto py-8">
            <ProposalPreview proposal={proposal} />
          </div>
        </div>
      </div>

      {/* Export overlay */}
      {exporting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.8)" }}>
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: "var(--accent)", borderTopColor: "transparent" }} />
            <div className="text-sm font-semibold mb-1" style={{ color: "var(--ink)" }}>Gerando PDF</div>
            <div className="text-xs" style={{ color: "var(--ink-dim)" }}>Renderizando páginas com cores e fundos preservados</div>
          </div>
        </div>
      )}
    </div>
  );
}
