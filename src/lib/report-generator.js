import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const generateSiteReport = (site, language = 'fr') => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;

  // Translations for the report
  const t = {
    fr: {
      title: "RAPPORT GÉOTECHNIQUE",
      subtitle: "Fiche de Synthèse de Sondage",
      sections: {
        id: "1. IDENTIFICATION DU SONDAGE",
        summary: "2. RÉSUMÉ EXÉCUTIF",
        geo: "3. CONTEXTE GÉOLOGIQUE",
        hydro: "4. HYDROGÉOLOGIE",
        prop: "5. PROPRIÉTÉS GÉOTECHNIQUES",
        rec: "6. RECOMMANDATIONS PRÉLIMINAIRES"
      },
      labels: {
        date: "Date d'édition:",
        projectId: "ID Projet:",
        surveyId: "ID Sondage:",
        surveyType: "Type de Sondage:",
        zone: "Zone/Quartier:",
        coords: "Coordonnées (Lat, Lon):",
        studyDate: "Date d'étude:",
        litho: "Lithologie principale:",
        surveyDepth: "Profondeur d'arrêt:",
        water: "Niveau nappe phréatique:",
        calcDepth: "Profondeur de calcul:",
        bearing: "Capacité portante admissible (Qad):",
        reliability: "Source des données:"
      },
      text: {
        intro: (site) => `Ce rapport présente les résultats synthétiques du sondage ${site["N_Sondage"] || "N/A"} réalisé dans le cadre du projet ${site["ID Projet"] || "N/A"}. L'étude vise à définir les caractéristiques du sol pour un dimensionnement préliminaire des fondations.`,
        geoDesc: (site) => {
          const litho = site["Lithologie"] || "Non spécifiée";
          const profondeur = site["Profondeur d'arrêt"] || site["Profondeur d_arret"] || 0;
          return `Le site se caractérise par une formation dominante de type ${litho}. Les essais ont été arrêtés à une profondeur de ${profondeur} m.`;
        },
        hydroDesc: (site) => {
          const nappe = site["Nappe phréatique (m)"] || 0;
          if (nappe === 0 || nappe === "NEANT") {
            return "Aucune nappe phréatique n'a été observée sur le site (profondeur > profondeur d'arrêt).";
          }
          return `La nappe phréatique a été observée à une profondeur de ${nappe} mètres par rapport au terrain naturel (TN).`;
        },
        recHigh: "Le sol présente de bonnes caractéristiques mécaniques. Des fondations superficielles à la profondeur de calcul sont probablement envisageables.",
        recMed: "Le sol présente des caractéristiques moyennes. Un dimensionnement prudent des fondations est recommandé, avec une attention particulière aux tassements.",
        recLow: "Le sol présente une faible capacité portante. Une étude complémentaire pour des fondations profondes ou un renforcement de sol est conseillée."
      }
    },
    en: {
      title: "GEOTECHNICAL REPORT",
      subtitle: "Borehole Summary Sheet",
      sections: {
        id: "1. BOREHOLE IDENTIFICATION",
        summary: "2. EXECUTIVE SUMMARY",
        geo: "3. GEOLOGICAL CONTEXT",
        hydro: "4. HYDROGEOLOGY",
        prop: "5. GEOTECHNICAL PROPERTIES",
        rec: "6. PRELIMINARY RECOMMENDATIONS"
      },
      labels: {
        date: "Issue Date:",
        projectId: "Project ID:",
        surveyId: "Borehole ID:",
        surveyType: "Survey Type:",
        zone: "Area/Neighborhood:",
        coords: "Coordinates (Lat, Lon):",
        studyDate: "Study Date:",
        litho: "Main Lithology:",
        surveyDepth: "Termination Depth:",
        water: "Water Table Level:",
        calcDepth: "Calculation Depth:",
        bearing: "Allowable Bearing Capacity (Qad):",
        reliability: "Data Source:"
      },
      text: {
        intro: (site) => `This report presents the summary results for borehole ${site["N_Sondage"] || "N/A"} as part of project ${site["ID Projet"] || "N/A"}. The study aims to define soil characteristics for preliminary foundation design.`,
        geoDesc: (site) => {
          const litho = site["Lithologie"] || "Not specified";
          const profondeur = site["Profondeur d'arrêt"] || site["Profondeur d_arret"] || 0;
          return `The site is characterized by a dominant formation of ${litho}. The survey was terminated at a depth of ${profondeur} m.`;
        },
        hydroDesc: (site) => {
          const nappe = site["Nappe phréatique (m)"] || 0;
          if (nappe === 0 || nappe === "NEANT") {
            return "No water table was observed on the site (depth > termination depth).";
          }
          return `The water table was observed at a depth of ${nappe} meters below natural ground level (NGL).`;
        },
        recHigh: "The soil exhibits good mechanical characteristics. Shallow foundations at the calculation depth are likely feasible.",
        recMed: "The soil exhibits average characteristics. Careful foundation design is recommended, with special attention to settlement.",
        recLow: "The soil has low bearing capacity. Further investigation for deep foundations or soil improvement is advised."
      }
    }
  };
  const content = t[language] || t['fr'];
  if (language === 'bm') language = 'fr'; // Fallback for Bambara

  // --- Colors ---
  const primaryColor = [44, 62, 80]; // Dark Blue
  const secondaryColor = [243, 156, 18]; // Orange

  // --- Header ---
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("TECHNISOL", margin, 20);
  
  doc.setFontSize(16);
  doc.setTextColor(243, 156, 18);
  doc.text(content.title, pageWidth - margin, 18, { align: "right" });
  doc.setFontSize(10);
  doc.setTextColor(220, 220, 220);
  doc.text(content.subtitle, pageWidth - margin, 26, { align: "right" });

  let yPos = 60;

  // --- 1. Site Identification ---
  addSectionHeader(doc, content.sections.id, yPos, primaryColor);
  yPos += 10;

  // Fonction helper pour formater les valeurs de manière sécurisée
  const safeValue = (value, defaultValue = 'N/A') => {
    if (value === null || value === undefined || value === '') return defaultValue;
    return String(value);
  };

  // Formater la date d'étude (convertir les underscores en slashes si nécessaire)
  const formatStudyDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    // Convertir "25_01_2025" en "25/01/2025"
    return String(dateStr).replace(/_/g, '/');
  };

  // Utiliser les coordonnées converties si disponibles, sinon les UTM originales
  let coordsDisplay = '';
  if (site.lat && site.lng) {
    coordsDisplay = `${site.lat.toFixed(4)}, ${site.lng.toFixed(4)}`;
  } else if (site["Coordonnées X (UTM/MGRS Est)"] && site["Coordonnées Y (UTM/MGRS Nord)"]) {
    coordsDisplay = `UTM: ${site["Coordonnées X (UTM/MGRS Est)"]}, ${site["Coordonnées Y (UTM/MGRS Nord)"]}`;
  } else {
    coordsDisplay = 'N/A';
  }

  const siteData = [
    [content.labels.projectId, safeValue(site["ID Projet"])],
    [content.labels.surveyId, safeValue(site["N_Sondage"])],
    [content.labels.zone, safeValue(site["Zone"])],
    [content.labels.coords, coordsDisplay],
    [content.labels.studyDate, formatStudyDate(site["Date d'étude"])],
    [content.labels.date, new Date().toLocaleDateString('fr-FR')]
  ];

  doc.autoTable({
    startY: yPos,
    body: siteData,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 1.5 },
    columnStyles: { 0: { fontStyle: 'bold', width: 50 } },
    margin: { left: margin }
  });
  yPos = doc.lastAutoTable.finalY + 15;

  // --- 2. Executive Summary ---
  addSectionHeader(doc, content.sections.summary, yPos, primaryColor);
  yPos += 10;
  doc.setFont("times", "normal");
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  const introText = typeof content.text.intro === 'function' ? content.text.intro(site) : content.text.intro;
  const splitText = doc.splitTextToSize(introText, pageWidth - 2 * margin);
  doc.text(splitText, margin, yPos);
  yPos += splitText.length * 5 + 10;

  // --- 3. Geological & 4. Hydrogeology ---
  addSectionHeader(doc, content.sections.geo, yPos, primaryColor);
  yPos += 10;
  const geoText = typeof content.text.geoDesc === 'function' ? content.text.geoDesc(site) : content.text.geoDesc;
  const geoSplit = doc.splitTextToSize(geoText, pageWidth - 2 * margin);
  doc.text(geoSplit, margin, yPos);
  yPos += geoSplit.length * 5 + 10;
  
  addSectionHeader(doc, content.sections.hydro, yPos, primaryColor);
  yPos += 10;
  const hydroText = typeof content.text.hydroDesc === 'function' ? content.text.hydroDesc(site) : content.text.hydroDesc;
  const hydroSplit = doc.splitTextToSize(hydroText, pageWidth - 2 * margin);
  doc.text(hydroSplit, margin, yPos);
  yPos += hydroSplit.length * 5 + 15;
  
  // --- 5. Geotechnical Properties ---
  addSectionHeader(doc, content.sections.prop, yPos, primaryColor);
  yPos += 10;
  
  const bearingCapacityBars = site["Capacité portante (bars)"] || 0;
  const bearingCapacityKPa = bearingCapacityBars > 0 ? (bearingCapacityBars * 100).toFixed(0) : "0";
  const bearingDisplay = bearingCapacityBars > 0 
    ? `${bearingCapacityBars} bars (~${bearingCapacityKPa} kPa)`
    : "Non déterminée";

  const profondeurArret = site["Profondeur d'arrêt"] || site["Profondeur d_arret"] || 0;
  const profondeurCalcul = site["Profondeur de calcul"] || 0;

  const propData = [
    [content.labels.surveyType, safeValue(site["Type de Sondage"])],
    [content.labels.litho, safeValue(site["Lithologie"])],
    [content.labels.surveyDepth, `${profondeurArret} m`],
    [content.labels.bearing, bearingDisplay],
    [content.labels.calcDepth, `${profondeurCalcul} m`],
    [content.labels.reliability, "Google Sheets"]
  ];

  doc.autoTable({
    startY: yPos,
    body: propData,
    theme: 'striped',
    styles: { fontSize: 10, cellPadding: 2 },
    columnStyles: { 
      0: { fontStyle: 'bold', width: 70 },
      1: { cellWidth: 110 } // Largeur fixe pour la colonne de valeur
    },
    margin: { left: margin }
  });
  yPos = doc.lastAutoTable.finalY + 15;
  
  // --- 6. Recommendations ---
  addSectionHeader(doc, content.sections.rec, yPos, primaryColor);
  yPos += 10;
  
  let recText = content.text.recMed;
  const bearingKPaNum = parseFloat(bearingCapacityKPa) || 0;
  if (bearingKPaNum >= 300) recText = content.text.recHigh;
  if (bearingKPaNum > 0 && bearingKPaNum < 200) recText = content.text.recLow;
  
  doc.setFont("times", "italic");
  const recSplit = doc.splitTextToSize(recText, pageWidth - 2 * margin);
  doc.text(recSplit, margin, yPos);

  // --- Footer ---
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, pageHeight - 20, pageWidth - margin, pageHeight - 20);
    doc.text(`Page ${i} / ${pageCount}`, pageWidth - margin, pageHeight - 10, { align: "right" });
    doc.text("Technisol Mali - Fiche de synthèse non contractuelle", margin, pageHeight - 10);
  }

  return doc;
};

function addSectionHeader(doc, text, y, color) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...color);
  doc.text(text, 20, y);
  doc.setDrawColor(...color);
  doc.setLineWidth(0.5);
  doc.line(20, y + 2, 190, y + 2);
}