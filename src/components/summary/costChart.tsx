import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { DocumentService, InspectionService } from "../../api";
import React, { useEffect, useState } from "react";
import { useWindowSize } from "react-use";

interface DocumentData {
  exp_date?: string | null;
  cost?: number;
}

interface InspectionData {
  date?: string | null;
  cost?: number;
}

export default function CostChart() {
  const [documentData, setDocumentData] = React.useState<any[]>([]);
  const [inspectionData, setInspectionData] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error] = React.useState<string | null>(null);
  const [ series, setSeries] = useState<ApexAxisChartSeries[]>([]);
  const [ categories, setCategories] = useState<string[]>([]);
  const { width } = useWindowSize();
  

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [documentData, inspectionData] = await Promise.all([
          DocumentService.getAll(),
          InspectionService.getAll(),
        ]);
        setDocumentData(documentData);
        setInspectionData(inspectionData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (documentData.length > 0 && inspectionData.length > 0) {
      processChartData();
    }},[documentData, inspectionData]);

  const processChartData = () => {
    const docDataByMonth: Record<string, number> = {};
    documentData.forEach((doc) => {
      if (doc.exp_date && doc.cost) {
        const date = new Date(doc.exp_date);
        const monthYear = `${date.toLocaleString("default", {month: "short"})} ${date.getFullYear()}`;
        docDataByMonth[monthYear] = (docDataByMonth[monthYear] || 0) + doc.cost;
      }
    });

    const inspectionDataByMonth: Record<string, number> = {};
    inspectionData.forEach((ins) => {
      if (ins.date && ins.cost) {
        const date = new Date(ins.date);
        const monthYear = `${date.toLocaleString("default", {month: "short"})} ${date.getFullYear()}`;
        inspectionDataByMonth[monthYear] = (inspectionDataByMonth[monthYear] || 0) + ins.cost;
      }
    }
    );



    

    const allMonths = new Set([...Object.keys(docDataByMonth), ...Object.keys(inspectionDataByMonth)]);
    const sortedMonths = Array.from(allMonths).sort((a, b) => {
      return new Date(a).getTime() - new Date(b).getTime();
    });
    const docDataSeries = sortedMonths.map((month) => docDataByMonth[month] || 0);
    const inspectionDataSeries = sortedMonths.map((month) => inspectionDataByMonth[month] || 0);

    setCategories(sortedMonths);
    setSeries([
      {
        name: "Document Cost",
        data: docDataSeries,
      },
      {
        name: "Inspection Cost",
        data: inspectionDataSeries,
      },
    ]);

  };

  const options: ApexOptions = {
    legend: {
      show: false, // Hide legend
      position: "top",
      horizontalAlign: "left",
    },
    colors: ["#465FFF", "#9CB9FF"], // Define line colors
    chart: {
      fontFamily: "Outfit, sans-serif",
      height: 310,
      type: "line", // Set the chart type to 'line'
      toolbar: {
        show: false, // Hide chart toolbar
      },
      zoom: {enabled: false},
      animations: {enabled: width > 640}
    },
    stroke: {
      curve: "straight", // Define the line style (straight, smooth, or step)
      width: [2, 2], // Line width for each dataset
    },

    fill: {
      // type: "gradient",
      // gradient: {
      //   opacityFrom: 0.55,
      //   opacityTo: 0,
      // },
    },
    markers: {
      // size: 0, // Size of the marker points
      strokeColors: "#fff", // Marker border color
      strokeWidth: 2,
      // hover: {
      //   size: 6, // Marker size on hover
      // },
      size: width < 640 ? 3 : 5, // Ukuran marker berbeda
      hover: { size: width < 640 ? 5 : 8 },
    },
    grid: {
      xaxis: { lines: { show: width > 640 } },
      yaxis: { lines: { show: true } },
      
    },
    dataLabels: {
      enabled: false, // Disable data labels
    },
    tooltip: {
      enabled: true, // Enable tooltip
      // x: {
      //   format: "dd MMM yyyy", // Format for x-axis tooltip
      // },
      y: {
        formatter: (value) => `Rp ${value.toLocaleString()}`, // Format for y-axis tooltip
      }
    },
    xaxis: {
      type: "category", // Category-based x-axis
      categories: categories, // Set categories for x-axis
      axisTicks: { show: width > 640 },
      axisBorder: { show: width > 640 },
      tooltip: {
        enabled: false, // Disable tooltip for x-axis points
      },
      labels: {
        style: { fontSize: width < 640 ? "10px" : "12px" },
        formatter: (value) => {
          if (typeof value === 'string') {
            const date = new Date(value);
            if (!isNaN(date.getTime())) { // Pastikan date valid
              const month = (date.getMonth() + 1).toString().padStart(2, '0');
              const year = date.getFullYear().toString().slice(-2);
              // return `${month}-${year}`;
              return width < 640 ? `${month}-${year}` : value;
            }

            return width < 640 ? value.substring(0, 3) : value;
          }
          return value; 
        }
      },
    },
    yaxis: {
      min: 0, // Minimum value for y-axis
      max: Math.max(
        ...series.flatMap((s) => (s as unknown as { data: number[] }).data),
        // (Math.max(...series.flatMap(s => s.data)) * 1.1) // Maximum value for y-axis based on data
      ),
      // tickAmount: 3, // Number of ticks on y-axis
      labels: {
        style: {
          fontSize: width < 640 ? "10px" : "12px", // Adjust font size for y-axis labels
          colors: ["#6B7280"], // Color of the labels
        },
        formatter: (val) => `Rp${(val/1000000).toFixed(0)}JT`
          // width < 640 ? `Rp${(val/1000000).toFixed(0)}JT` : `Rp${val.toLocaleString()}`,
      },
      forceNiceScale: true, // Force nice scale for y-axis
      tickAmount: width < 640 ? 2 : 3, // Lebih sedikit tick di mobile
      // title: {
      //   text: "", // Remove y-axis title
      //   style: {
      //     fontSize: "0px",
      //   },
      // },
      axisTicks:{show:true},
      axisBorder:{show:true}
    },
    // responsive: [
    //   {
    //     breakpoint: 640,
    //     options: {
    //       chart: { animations: { enabled: false } },
    //       legend: { position: "bottom", itemMargin: { horizontal: 8 } },
    //       stroke: { width: 1.5 },
    //     },
    //   },
    // ],

  };

  if (loading) {
    return <div>Loading...</div>; // Show loading state
  } 
  if (error) {
    return <div>Error: {error}</div>; // Show error state
  }


  // const series = [
  //   {
  //     name: "XXXX",
  //     data: [180, 190, 170, 160, 175, 165, 170, 205, 230, 210, 240, 235],
  //   },
  //   {
  //     name: "YYYY",
  //     data: [40, 30, 50, 40, 55, 40, 70, 100, 110, 120, 150, 140],
  //   },
  // ];
  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex flex-col gap-5 mb-6 sm:flex-row sm:justify-between">
        <div className="w-full">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Cost Chart
          </h3>

          {/* <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            Chart Biaya Perpanjangan
          </p> */}
        </div>
{/* 
        <div className="flex items-start w-full gap-3 sm:justify-end">
        </div>
         */}
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="relative" style={{ minHeight: "220px" }}>
          <Chart
            options={options}
            series={series}
            type="line"
            height="100%"
          // width={Math.max(width * 0.9, 300)} 
          />
        </div>
      </div>
    </div>
  );
}
