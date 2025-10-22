
"use client";
import { useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";


import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const participationData = [
  { date: "S-4", rate: 65 },
  { date: "S-3", rate: 72 },
  { date: "S-2", rate: 78 },
  { date: "S-1", rate: 85 },
  { date: "Aujourd'hui", rate: 92 },
];

const surveyResponsesData = [
  { name: "Qualité des cours", responses: 85, fill: "hsl(var(--chart-1))" },
  { name: "Infrastructures", responses: 120, fill: "hsl(var(--chart-2))" },
  { name: "Vie associative", responses: 42, fill: "hsl(var(--chart-3))" },
  { name: "Bibliothèque", responses: 67, fill: "hsl(var(--chart-4))" },
  { name: "Restauration", responses: 55, fill: "hsl(var(--chart-5))" },
];

const userRolesData = [
  { name: "Étudiants", value: 1250, fill: "hsl(var(--chart-1))" },
  { name: "Enseignants", value: 150, fill: "hsl(var(--chart-2))" },
  { name: "Admins", value: 5, fill: "hsl(var(--chart-3))" },
];

const satisfactionData = [
  {
    name: "Satisfaction",
    value: 82,
    fill: "hsl(var(--primary))",
  },
];

export default function StatisticsPage() {
    const router = useRouter();
    const [isExporting, setIsExporting] = useState(false);
    
    const participationChartRef = useRef(null);
    const userRolesChartRef = useRef(null);
    const responsesChartRef = useRef(null);

    const handleExport = async () => {
        setIsExporting(true);
        const doc = new jsPDF("p", "mm", "a4");
        const chartRefs = [
            { ref: participationChartRef, title: "Taux de Participation" },
            { ref: userRolesChartRef, title: "Répartition des Utilisateurs" },
            { ref: responsesChartRef, title: "Nombre de Réponses par Sondage" },
        ];
        
        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.text("Rapport des Statistiques", 105, 20, { align: "center" });

        let yPosition = 40;
        const pageHeight = doc.internal.pageSize.height;
        const margin = 20;

        for (let i = 0; i < chartRefs.length; i++) {
            const chartInfo = chartRefs[i];
            if (chartInfo.ref.current) {
                
                doc.setFont("helvetica", "bold");
                doc.setFontSize(16);
                doc.text(chartInfo.title, margin, yPosition);
                yPosition += 10;
                
                const canvas = await html2canvas(chartInfo.ref.current, { scale: 2 });
                const imgData = canvas.toDataURL("image/png");
                
                const imgWidth = 170; 
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                
                if (yPosition + imgHeight > pageHeight - margin) {
                    doc.addPage();
                    yPosition = 20;
                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(16);
                    doc.text(chartInfo.title, margin, yPosition);
                    yPosition += 10;
                }
                
                doc.addImage(imgData, "PNG", margin, yPosition, imgWidth, imgHeight);
                yPosition += imgHeight + 15;
            }
        }
        
        doc.save("rapport_statistiques.pdf");
        setIsExporting(false);
    };

  return (
    <>
       <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Retour</span>
            </Button>
            <h1 className="text-2xl font-bold">
            Statistiques Générales
            </h1>
        </div>
        <Button onClick={handleExport} disabled={isExporting}>
            {isExporting ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Exportation...
                </>
            ) : (
                <>
                    <Download className="mr-2 h-4 w-4" />
                    Exporter en PDF
                </>
            )}
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Taux de Participation (5 dernières semaines)</CardTitle>
            <CardDescription>
              Evolution du taux de participation global.
            </CardDescription>
          </CardHeader>
          <CardContent ref={participationChartRef}>
            <ChartContainer config={{}} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={participationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis unit="%" />
                  <Tooltip
                    content={<ChartTooltipContent />}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="rate"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    name="Taux de participation"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Répartition des Utilisateurs</CardTitle>
            <CardDescription>
              Distribution des rôles sur la plateforme.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center" ref={userRolesChartRef}>
             <ChartContainer config={{}} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userRolesData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {userRolesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltipContent />} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Nombre de Réponses par Sondage</CardTitle>
            <CardDescription>
              Comparaison de l'engagement pour chaque sondage.
            </CardDescription>
          </CardHeader>
          <CardContent ref={responsesChartRef}>
             <ChartContainer config={{}} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={surveyResponsesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 3)}
                  />
                  <YAxis />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="responses" name="Nombre de réponses">
                    {surveyResponsesData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
