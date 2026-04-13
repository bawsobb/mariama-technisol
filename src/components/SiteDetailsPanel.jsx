import React from 'react';
import { motion } from 'framer-motion';
import { X, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { generateSiteReport } from '@/lib/report-generator';

const translations = {
  fr: {
    details: 'Détails du Sondage',
    rowNumber: "N° Ligne Fichier",
    projectId: "ID Projet",
    surveyId: "N° Sondage",
    surveyType: "Type de Sondage",
    zone: "Zone",
    coordsX: "Coordonnée X (Originale)",
    coordsY: "Coordonnée Y (Originale)",
    stopDepth: "Profondeur d'arrêt",
    lithology: "Lithologie",
    waterTable: "Nappe phréatique",
    bearingCapacity: "Capacité portante",
    calcDepth: "Profondeur de calcul",
    studyDate: "Date d'étude",
    viewPDF: 'Voir le rapport PDF',
    download: 'Télécharger',
    success: 'Succès',
    downloadStarted: 'Téléchargement commencé',
    notImplemented: "Cette fonctionnalité n'est pas encore implémentée—mais ne vous inquiétez pas! Vous pouvez la demander dans votre prochain message! 🚀"
  },
  en: {
    details: 'Borehole Details',
    rowNumber: "File Row No.",
    projectId: "Project ID",
    surveyId: "Borehole No.",
    surveyType: "Survey Type",
    zone: "Zone",
    coordsX: "Original X Coordinate",
    coordsY: "Original Y Coordinate",
    stopDepth: "Stop Depth",
    lithology: "Lithology",
    waterTable: "Water Table",
    bearingCapacity: "Bearing Capacity",
    calcDepth: "Calculation Depth",
    studyDate: "Study Date",
    viewPDF: 'View PDF report',
    download: 'Download',
    success: 'Success',
    downloadStarted: 'Download started',
    notImplemented: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
  },
  bm: {
    details: 'Sɔndaji Kunnafoniw',
    rowNumber: "Lɔn N°",
    projectId: "Proje ID",
    surveyId: "Sɔndaji N°",
    surveyType: "Sɔndaji suguya",
    zone: "Zone",
    coordsX: "Coordonnée X",
    coordsY: "Coordonnée Y",
    stopDepth: "Dabilen siran",
    lithology: "Kabakurun",
    waterTable: "Ji hakɛ",
    bearingCapacity: "Seko seko",
    calcDepth: "Lajɛlen siran",
    studyDate: "Kɔrɔbɔli tile",
    viewPDF: 'Ka rapɔɔri PDF lajɛ',
    download: 'Ka telesarze',
    success: 'Aw ni ce',
    downloadStarted: 'A daminena',
    notImplemented: "Nin sεnεfε sira ma labεn fɔlɔ—nka kana jate! I bε se k’a ɲini i ka sεbεn nata la! 🚀"
  }
};

const SiteDetailsPanel = ({ language, site, onClose }) => {
  const t = translations[language];
  const { toast } = useToast();

  const handlePDF = () => {
    try {
      const doc = generateSiteReport(site, language);
      const filename = `rapport_${site["ID Projet"]}_${site["N_Sondage"]}_${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(filename);
      toast({
        title: t.success,
        description: t.downloadStarted,
      });
    } catch (error) {
      console.error('Erreur lors de la génération du PDF:', error);
      toast({
        title: "Erreur",
        description: "Impossible de générer le rapport PDF",
        variant: "destructive",
      });
    }
  };
  
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-x-0 bottom-0 z-[600] lg:static lg:inset-auto lg:w-96 lg:h-full bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-700 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)] lg:shadow-none flex flex-col max-h-[85vh] lg:max-h-full"
    >
      <div className="lg:hidden w-full flex justify-center pt-3 pb-1">
        <div className="w-12 h-1.5 bg-slate-700 rounded-full"></div>
      </div>

      <div className="p-6 overflow-y-auto flex-1">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">{t.details}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:text-[#F39C12] hover:bg-white/10"><X className="w-5 h-5" /></Button>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="text-[#F39C12] text-sm font-medium mb-1">{t.projectId} / {t.surveyId}</div>
            <div className="text-white text-lg font-semibold">{site["ID Projet"]} / {site["N_Sondage"]}</div>
          </div>

          <div className="space-y-3">
            <DetailRow label={t.rowNumber} value={site.rowNumber} />
            <DetailRow label={t.zone} value={site["Zone"]} />
            <DetailRow label={t.surveyType} value={site["Type de Sondage"]} />
            <DetailRow label={t.coordsX} value={site["Coordonnées X (UTM/MGRS Est)"]} />
            <DetailRow label={t.coordsY} value={site["Coordonnées Y (UTM/MGRS Nord)"]} />
            <DetailRow label={t.studyDate} value={site["Date d'étude"]} />
            <hr className="border-slate-700 my-2" />
            <DetailRow label={t.lithology} value={site["Lithologie"]} />
            <DetailRow label={t.waterTable} value={`${site["Nappe phréatique (m)"]} m`} />
            <DetailRow label={t.bearingCapacity} value={`${site["Capacité portante (bars)"]} bars`} />
            <DetailRow label={t.stopDepth} value={`${site["Profondeur d'arrêt"]} m`} />
            <DetailRow label={t.calcDepth} value={`${site["Profondeur de calcul"]} m`} />
          </div>

          <div className="pt-4 space-y-2 pb-safe">
            <Button onClick={handlePDF} className="w-full bg-[#16A085] hover:bg-[#16A085]/90 text-white"><FileText className="w-4 h-4 mr-2" />{t.viewPDF}</Button>
            <Button onClick={handlePDF} variant="outline" className="w-full border-slate-700 text-white hover:bg-slate-800"><Download className="w-4 h-4 mr-2" />{t.download}</Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between items-start py-2 border-b border-slate-800">
    <span className="text-white/60 text-sm w-2/5 shrink-0">{label}</span>
    <span className="text-white font-medium text-sm text-right ml-4 w-3/5 break-words">{value}</span>
  </div>
);

export default SiteDetailsPanel;