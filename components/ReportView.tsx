import React, { useState, useRef } from 'react';
import { FileText, Send, Copy, CheckCircle, Eraser, Mic, MicOff, Download } from 'lucide-react';
import { generateOfficialReport } from '../services/geminiService';
import clsx from 'clsx';
import { jsPDF } from 'jspdf'; 

// Truco para TypeScript y SpeechRecognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

// Función auxiliar para formatear el texto del informe en párrafos
const formatReportText = (text: string): string => {
    const paragraphs = text.split(/\n\s*\n/).map(p => p.trim());
    return paragraphs.map(p => `<p class="paragraph-spacing">${p}</p>`).join('');
};

const ReportView: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Datos para el membrete (CJOBA)
  const officialData = {
    date: new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }),
    ref: `REF-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
    organization: 'Cuerpo de Jueces y Oficiales de Baloncesto de Aragua (CJOBA)'
  };

  // --- 🎤 VOZ ---
  const toggleMic = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Tu navegador no soporta dictado.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.continuous = true;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      setInputText(prev => prev + (prev ? ' ' : '') + transcript);
    };
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  };

  // --- 🧠 GENERAR TEXTO ---
  const handleGenerate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setReport('');
    const result = await generateOfficialReport(inputText);
    setReport(result);
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- 📄 GENERAR PDF (MÉTODO MÓVIL ROBUSTO: jsPDF) ---
  const handleDownloadPDF = () => {
    // En lugar de window.print (que falla en móviles a veces), usamos jsPDF para generar el archivo real.
    const doc = new jsPDF();
    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const contentWidth = pageWidth - margin * 2;
    
    // 1. ENCABEZADO CJOBA
    doc.setFont("times", "bold");
    doc.setFontSize(14);
    doc.setTextColor(0);
    
    // Centrar el nombre de la organización
    const orgLines = doc.splitTextToSize(officialData.organization.toUpperCase(), contentWidth);
    doc.text(orgLines, pageWidth / 2, 20, { align: "center" });
    
    doc.setFontSize(11);
    doc.setFont("times", "normal");
    doc.text("INFORME DEL ÁRBITRO PRINCIPAL", pageWidth / 2, 35, { align: "center" });

    // Línea separadora
    doc.setDrawColor(0);
    doc.setLineWidth(0.5);
    doc.line(margin, 38, pageWidth - margin, 38);

    // 2. METADATOS
    doc.setFontSize(10);
    doc.setFont("courier", "normal");
    doc.text(`FECHA: ${officialData.date}`, margin, 48);
    doc.text(`REF: ${officialData.ref}`, pageWidth - margin - 40, 48);

    // 3. TÍTULO
    doc.setFont("times", "bold");
    doc.setFontSize(12);
    doc.text("ASUNTO: DESCRIPCIÓN Y SANCIÓN DE HECHOS", pageWidth / 2, 60, { align: "center" });
    // Subrayado del título
    doc.line(margin + 20, 62, pageWidth - margin - 20, 62);

    // 4. CUERPO DEL INFORME
    doc.setFont("times", "normal");
    doc.setFontSize(12);
    
    // Procesamos el texto del reporte para quitar saltos extra y ajustar al ancho
    const cleanReport = report.replace(/<\/?[^>]+(>|$)/g, ""); // Quitar HTML si hubiera
    const splitText = doc.splitTextToSize(cleanReport, contentWidth);
    
    let y = 75;
    // Imprimir línea por línea
    splitText.forEach((line: string) => {
        if (y > 270) { // Si se acaba la página
            doc.addPage();
            y = 20;
        }
        doc.text(line, margin, y, { align: "justify", maxWidth: contentWidth });
        y += 7; // Espaciado entre líneas
    });

    // 5. FIRMA (Al final)
    y += 30; // Espacio antes de la firma
    if (y > 260) {
        doc.addPage();
        y = 50;
    }
    
    doc.line(pageWidth / 2 - 40, y, pageWidth / 2 + 40, y); // Línea de firma
    y += 5;
    doc.setFont("times", "bold");
    doc.setFontSize(11);
    doc.text("Árbitro Principal", pageWidth / 2, y, { align: "center" });
    y += 5;
    doc.setFont("times", "normal");
    doc.setFontSize(9);
    doc.text("CJOBA", pageWidth / 2, y, { align: "center" });

    // 6. GUARDAR Y DESCARGAR DIRECTAMENTE
    doc.save(`Informe_CJOBA_${officialData.ref}.pdf`);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      
      {/* HEADER FLOTANTE (PANTALLA) */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-slate-900/90 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center gap-3 shadow-lg">
        <div className="p-2 bg-orange-500/20 rounded-lg">
          <FileText className="text-orange-500" size={20} />
        </div>
        <div>
          <h2 className="text-white font-bold text-lg leading-none">ACTA DIGITAL</h2>
          <p className="text-slate-400 text-[10px] tracking-wider uppercase mt-1">Generador de Informes</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pt-20 p-4 pb-24 space-y-6">
        
        {/* CAJA DE ENTRADA (PANTALLA) */}
        <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
          <div className="p-4">
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Hechos ocurridos
              </label>
              <button 
                onClick={toggleMic}
                className={clsx(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                  isListening ? "bg-red-500 text-white border-red-600 animate-pulse" : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                )}
              >
                {isListening ? <><MicOff size={12} /> DETENER</> : <><Mic size={12} /> DICTAR</>}
              </button>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ej: El jugador #5 del equipo B insultó a mi compañero tras una falta..."
              className={clsx(
                "w-full h-32 p-3 rounded-xl text-sm leading-relaxed focus:outline-none resize-none transition-all",
                isListening ? "bg-red-50 text-slate-900" : "bg-slate-50 text-slate-700"
              )}
            />
          </div>
          <div className="bg-slate-50 p-2 rounded-b-xl border-t border-slate-100 flex justify-end gap-2">
            <button onClick={() => setInputText('')} className="px-3 py-2 text-slate-400 hover:text-red-500 transition-colors"><Eraser size={18}/></button>
            <button onClick={handleGenerate} disabled={loading || !inputText.trim()} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-slate-800 disabled:opacity-50 transition-all active:scale-95">
              {loading ? 'Redactando...' : 'GENERAR TEXTO JURÍDICO'} {!loading && <Send size={14} />}
            </button>
          </div>
        </div>

        {/* VISTA PREVIA EN PANTALLA (NO AFECTA AL PDF FINAL) */}
        {report && (
          <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="flex items-center justify-between mb-2 px-2">
               <span className="text-xs font-bold text-slate-500 uppercase">Vista Previa</span>
               {copied && <span className="text-xs text-green-600 flex items-center gap-1 font-bold"><CheckCircle size={12}/> Copiado</span>}
            </div>

            <div className="bg-white p-6 rounded-none shadow-md border border-slate-200 relative mx-1 min-h-[200px] font-serif text-slate-900">
               <div className="text-center mb-6 border-b-2 border-slate-800 pb-4">
                    <h1 className="text-lg font-black uppercase mb-1">{officialData.organization}</h1>
                    <h2 className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Informe del Árbitro Principal</h2>
               </div>
               <div className="flex justify-between text-xs text-slate-500 mb-6 font-mono">
                   <p>REF: {officialData.ref}</p>
                   <p>FECHA: {officialData.date}</p>
               </div>
               <h3 className="text-center font-bold text-sm mb-4 underline decoration-slate-400 decoration-2 underline-offset-4">ASUNTO: DESCRIPCIÓN Y SANCIÓN DE HECHOS</h3>
               <div className="text-justify text-sm leading-7 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: formatReportText(report) }} />
               <div className="mt-12 text-center">
                    <div className="w-2/3 h-px bg-slate-800 mx-auto mb-2"></div>
                    <p className="font-bold text-sm">Árbitro Principal</p>
                    <p className="text-[10px] font-black uppercase mt-1 text-slate-600">{officialData.organization}</p>
               </div>
            </div>

            {/* BOTÓN DE DESCARGA REAL */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button onClick={handleCopy} className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold text-xs hover:bg-slate-50 transition-colors shadow-sm"><Copy size={16} /> COPIAR</button>
              <button onClick={handleDownloadPDF} className="flex items-center justify-center gap-2 bg-orange-600 text-white py-3 rounded-xl font-bold text-xs hover:bg-orange-700 transition-colors shadow-md shadow-orange-500/20 active:scale-95"><Download size={16} /> DESCARGAR PDF</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportView;