import { Bar } from 'react-chartjs-2';
import { useState, useEffect } from "react";
// import FullCalendar from "@fullcalendar/react";
// import dayGridPlugin from "@fullcalendar/daygrid";
// import  from "@fullcalendar/daygrid/year"; // Import plugin year
// import interactionPlugin from "@fullcalendar/interaction";
import { DocumentService } from "../../api";
import { EventContentArg } from "@fullcalendar/core";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

interface Document {
  id: number;
  name: string;
  posting_date?: string;
  exp_date?: string;
}

const GanttLog = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [chartData, setChartData] = useState<{
    labels: string[];
    datasets: any[];
  }>({
    labels: [],
    datasets: [],
  });

  // Fungsi untuk menentukan status dokumen
  const getDocumentStatus = (doc: Document) => {
    if (!doc.exp_date || !doc.posting_date) return "incomplete";
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expDate = new Date(doc.exp_date);
    expDate.setHours(0, 0, 0, 0);
    
    return expDate < today ? "expired" : "uptodate";
  };

  // Fungsi untuk mengubah warna berdasarkan status
  const getBarColorByStatus = (status: string) => {
    switch(status) {
      case "expired": return 'rgba(255, 99, 132, 0.7)'; // Merah
      case "uptodate": return 'rgba(75, 192, 192, 0.7)'; // Hijau/Teal
      case "incomplete": return 'rgba(255, 159, 64, 0.7)'; // Oranye
      default: return 'rgba(54, 162, 235, 0.7)'; // Biru
    }
  };

  // Fetch data dokumen
  useEffect(() => {
    const fetchDocuments = async () => {
      // console.log("Mulai mengambil dokumen...");
      try {
        const docs = await DocumentService.getAll();
        // console.log("Dokumen berhasil diambil:", docs); // <-- Tambahkan ini
        setDocuments(docs);
      } catch (err) {
        // console.error("Terjadi error saat mengambil dokumen:", err); // <-- Tambahkan ini
        setError(err instanceof Error ? err.message : "An unknown error occurred");
      } finally {
        // console.log("Blok finally tercapai, menghentikan loading."); // <-- Tambahkan ini
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);


  useEffect(() => {
      if (documents.length > 0) {
        // console.log("Mengecek format dokumen pertama:", documents[0]);
        const labels = documents.map(doc => doc.id || doc.no_document || 'No Description');
        const dataPoints = documents.map(doc => {
          if (!doc.posting_date || !doc.exp_date) {
              return null; 
          }
          console.log("data:", doc.posting_date);
          return [doc.posting_date, doc.exp_date];
        });
  
        const backgroundColors = documents.map(doc => {
          const status = getDocumentStatus(doc);
          return getBarColorByStatus(status);
        });
  
        setChartData({
          labels: labels,
          datasets: [
            {
              label: 'Document Validity Period',
              data: dataPoints,
              backgroundColor: backgroundColors,
              borderColor: backgroundColors.map(color => color.replace('0.7', '1')), // Versi lebih solid untuk border
              borderWidth: 1,
              barPercentage: 0.6,
              categoryPercentage: 0.7,
            },
          ],
        });
      }
    }, [documents]); // Dependensi: jalankan saat `documents` berubah
  

  // Custom event render
  // const renderEventContent = (eventInfo: EventContentArg) => {
  //   const status = eventInfo.event.extendedProps.status;
  //   const statusText = {
  //     expired: "❌ Expired",
  //     uptodate: "✅ Up-to-date",
  //     incomplete: "⚠️ Incomplete"
  //   }[status] || "";
    
  //   return (
  //     <div className="p-1">
  //       <div className="font-medium">{eventInfo.event.title}</div>
  //       <div className="text-xs">{statusText}</div>
  //       {eventInfo.event.end && (
  //         <div className="text-xs">
  //           {eventInfo.timeText}
  //         </div>
  //       )}
  //     </div>
  //   );
  // };


  // const chartLabels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
const chartOptions = {
    indexAxis: 'y' as const, // Membuat bar menjadi horizontal
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Document Validity Timeline (2024-2025)',
      },
      tooltip: {
         callbacks: {
            label: function(context: any) {
               const start = new Date(context.raw[0]).toLocaleDateString('id-ID');
               const end = new Date(context.raw[1]).toLocaleDateString('id-ID');
               return `${context.dataset.label}: ${start} - ${end}`;
            }
         }
      }
    },
    scales: {
      x: {
        type: 'time' as const, // Mengatur sumbu X sebagai skala waktu
        time: {
          unit: 'month' as const, // Menampilkan unit dalam bulan
          tooltipFormat: 'dd MMM yyyy', // Format saat hover
        },
        min: '2024-01-01', // Batas awal sumbu X
        max: '2025-12-31', // Batas akhir sumbu X
        title: {
            display: true,
            text: 'Date'
        }
      },
      y: {
         title: {
            display: true,
            text: 'Documents'
         }
      }
    },
  };


  if (loading) return <div className="p-4">Loading documents...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div className="p-4 rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      {chartData.datasets.length > 0 ? (
              <Bar options={chartOptions} data={chartData} />
            ) : (
              <div>No document data to display.</div>
            )}
    </div>
  );
};

export default GanttLog;