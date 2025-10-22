
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, FileSpreadsheet, ArrowLeft, Loader2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useParams, useRouter } from 'next/navigation';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import Papa from 'papaparse';
import type { Survey, SurveyResponse } from "@/lib/surveys";
import { surveys as allSurveys } from "@/lib/data/surveys";
import { responses as allResponses } from "@/lib/data/responses";

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];


const aggregateResponses = (survey: Survey | null, responses: SurveyResponse[] | null) => {
    if (!survey || !responses) {
        return [];
    }

    return survey.questions.map(question => {
        const questionResponses = responses.filter(r => r.questionId === question.id);
        
        if (question.type === 'text') {
            return {
                ...question,
                responses: questionResponses.map(r => r.answer).filter(Boolean),
            };
        }

        const aggregated = (question.options || []).map(option => {
            const count = questionResponses.filter(r => r.answer === option).length;
            return { label: option, value: count };
        });

        return {
            ...question,
            responses: aggregated,
        };
    });
};


export default function SurveyResultsPage() {
    const params = useParams();
    const router = useRouter();
    const { id: surveyId } = params;
    
    const [survey, setSurvey] = useState<Survey | undefined>(undefined);
    const [responses, setResponses] = useState<SurveyResponse[] | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (surveyId) {
            const foundSurvey = allSurveys.find(s => s.id === surveyId);
            const foundResponses = allResponses.filter(r => r.surveyId === surveyId);
            setSurvey(foundSurvey);
            setResponses(foundResponses);
        }
        setIsLoading(false);
    }, [surveyId]);
    
    const aggregatedData = useMemo(() => survey && responses ? aggregateResponses(survey, responses) : [], [survey, responses]);


    const handleExportPDF = () => {
        if (!survey) return;
        const doc = new jsPDF();
        
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.text(survey.title, 14, 22);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.text(survey.description, 14, 30);
        
        doc.setFontSize(10);
        doc.text(`Total des réponses: ${survey.responseCount || 0}`, 14, 38);

        let y = 50;

        aggregatedData.forEach((question, qIndex) => {
            if (y > 250) {
                doc.addPage();
                y = 20;
            }

            doc.setFontSize(14);
            doc.setFont("helvetica", "bold");
            doc.text(`${qIndex + 1}. ${question.text}`, 14, y);
            y += 8;
            
            doc.setFont("helvetica", "normal");

            if(question.type === 'text') {
                (doc as any).autoTable({
                    startY: y,
                    head: [['Réponses textuelles']],
                    body: (question.responses as string[]).map(r => [r]),
                    theme: 'striped',
                    headStyles: { fillColor: [41, 128, 185], font: 'helvetica', fontStyle: 'bold', fontSize: 12 },
                    bodyStyles: { font: 'helvetica', fontSize: 10 }
                });
                y = (doc as any).lastAutoTable.finalY + 10;
            } else {
                const bodyData = (question.responses as {label: string, value: number}[]).map(r => [r.label, r.value.toString()]);
                 (doc as any).autoTable({
                    startY: y,
                    head: [['Option', 'Nombre de réponses']],
                    body: bodyData,
                    theme: 'grid',
                    headStyles: { fillColor: [22, 160, 133], font: 'helvetica', fontStyle: 'bold', fontSize: 12 },
                    bodyStyles: { font: 'helvetica', fontSize: 10 }
                });
                y = (doc as any).lastAutoTable.finalY + 10;
            }
        });

        doc.save(`resultats_sondage_${survey.id}.pdf`);
    };

    const handleExportCSV = () => {
        if (!survey) return;
        const csvData: any[] = [];
        aggregatedData.forEach(question => {
            if(question.type === 'text') {
                 (question.responses as string[]).forEach((response) => {
                    csvData.push({
                        "ID Question": question.id,
                        "Question": question.text,
                        "Type de réponse": "Texte",
                        "Réponse": response,
                    });
                });
            } else {
                (question.responses as {label: string, value: number}[]).forEach(response => {
                    csvData.push({
                        "ID Question": question.id,
                        "Question": question.text,
                        "Type de réponse": "Choix/Échelle",
                        "Option": response.label,
                        "Nombre de votes": response.value,
                    });
                });
            }
        });

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `resultats_sondage_${survey.id}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (isLoading) {
        return <div className="flex h-full items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
    }

    if (!survey) {
        return <div className="text-center">Sondage non trouvé.</div>;
    }


  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Retour</span>
        </Button>
        <h1 className="text-2xl font-bold">Résultats du Sondage</h1>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-start sm:items-center justify-between">
          <div className="flex-1">
            <CardTitle>{survey.title}</CardTitle>
            <CardDescription className="mt-1">
              Résultats détaillés du sondage. Total de {survey.responseCount || 0} réponses.
            </CardDescription>
          </div>
           <div className="flex gap-2 mt-4 sm:mt-0">
            <Button variant="outline" onClick={handleExportCSV}>
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              CSV
            </Button>
            <Button onClick={handleExportPDF}>
              <FileText className="mr-2 h-4 w-4" />
              PDF
            </Button>
          </div>
        </CardHeader>
      </Card>

      {aggregatedData.map((question) => (
        <Card key={question.id}>
          <CardHeader>
            <CardTitle className="text-lg">{question.text}</CardTitle>
          </CardHeader>
          <CardContent>
            {question.type === "text" && (
                (question.responses as string[]).length > 0 ? (
                    <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                        {(question.responses as string[]).slice(0, 5).map((response, index) => (
                        <li key={index} className="bg-gray-50 p-2 rounded-md border">{response}</li>
                        ))}
                        {(question.responses as string[]).length > 5 && <li className="font-semibold">et {(question.responses as string[]).length - 5} autres réponses...</li>}
                    </ul>
                 ) : (
                    <p className="text-muted-foreground">Aucune réponse textuelle pour cette question.</p>
                 )
            )}
            {question.type === "multiple-choice" && (
               <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={question.responses as {label: string, value: number}[]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {(question.responses as {label: string, value: number}[]).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
            {question.type === "scale" && (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={question.responses as {label: string, value: number}[]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="hsl(var(--primary))" name="Nombre de votes" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

    