// import {
//   BoxIconLine,
//   GroupIcon,
// } from "../../icons";
// import { h } from "@fullcalendar/core/preact.js";
import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import { DocumentService, VendorService } from "../../api";

export default function VendorChart() {
  interface DocumentData {
    exp_date?: string | null;
    posting_date?: string | null;
    id_vendor?: number | null;
    cost?: number;
  }

  const [documentData, setDocumentData] = React.useState<DocumentData[] | null>(
    null
  );
  interface VendorData {
    id: number;
    name: string;
  }

  const [vendorData, setVendorData] = React.useState<VendorData[] | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error] = React.useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [documentData, vendorData] = await Promise.all([
          DocumentService.getAll(),
          VendorService.getAll(),
        ]);
        setDocumentData(
          documentData.map((doc) => ({
            ...doc,
            cost: doc.cost ? parseFloat(doc.cost) : undefined,
          }))
        );
        // console.log("Document Data:", documentData);
        setVendorData(vendorData);
        // console.log("Vendor Data:", vendorData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const [chartState1, setChartState1] = React.useState<{
    series: number[];
    options: ApexCharts.ApexOptions;
  }>({
    series: [0, 0, 0],
    options: {
      chart: {
        type: "donut" as const,
        fontFamily: "Outfit, sans-serif",
      },
      colors: ["#FFCF50", "#90C67C", "#EB5A3C"],
      labels: ["Incomplete", "Up to Date", "Expired"],
      legend: {
        position: "bottom",
        fontFamily: "Outfit, sans-serif",
        // fontSize: "10px",
        horizontalAlign: "center",
        // fontWeight: 500,
        formatter: function (seriesName, opts) {
          return seriesName.length > 15
            ? seriesName.substring(0, 12) + "..."
            : seriesName;
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: "100%",
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      plotOptions: {
        pie: {
          donut: {
            size: "50%",
            labels: {
              show: true,
              name: {
                show: true,
                fontSize: "14px",
                color: "#373d3f",
                fontFamily: "Outfit, sans-serif",
              },
              value: {
                show: true,
                fontSize: "16px",
                fontWeight: "bold",
                fontFamily: "Outfit, sans-serif",
                formatter: function (val) {
                  // return val + "%";
                  return val;
                },
              },
              total: {
                show: true,
                label: "Total",
                color: "#373d3f",
                fontFamily: "Outfit, sans-serif",
                formatter: function (w) {
                  return w.globals.seriesTotals.reduce(
                    (a: number, b: number) => a + b
                  );
                  // .toFixed(1) + "%"
                },
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
    },
  });

  useEffect(() => {
    if (documentData) {
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Set time to midnight for accurate comparison

      let Incomplete = 0;
      let UpToDate = 0;
      let Expired = 0;

      documentData.forEach((doc: DocumentData) => {
        if (!doc.exp_date || !doc.posting_date) {
          Incomplete++;
        } else {
          const expDate = new Date(doc.exp_date);
          expDate.setHours(0, 0, 0, 0);

          if (expDate < today) {
            Expired++;
          } else {
            UpToDate++;
          }
        }
      });

      setChartState1((prev) => ({
        ...prev,
        series: [Incomplete, UpToDate, Expired],
      }));
    }
  }, [documentData]);

  const [chartState2, setChartState2] = React.useState<{
    series: number[];
    options: ApexCharts.ApexOptions;
  }>({
    series: [],
    options: {
      chart: {
        type: "donut" as const,
        fontFamily: "Outfit, sans-serif",
      },
      colors: ["#6096B4", "#FD8A8A", "#FADA7A", "#FAAB78", "#99BC85"],
      labels: [],
      legend: {
        position: "bottom",
        fontFamily: "Outfit, sans-serif",
        // fontSize: "10px",
        horizontalAlign: "center",
        // fontWeight: 500,
        // formatter: function(seriesName, opts) {
        //     return seriesName + ": " + opts.w.globals.series[opts.seriesIndex] + "%";
        //   }
        formatter: function (seriesName, opts) {
          return seriesName.length > 15
            ? seriesName.substring(0, 12) + "..."
            : seriesName;
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: "100%",
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      plotOptions: {
        pie: {
          donut: {
            size: "50%",
            labels: {
              show: true,
              name: {
                show: true,
                fontSize: "14px",
                color: "#373d3f",
                fontFamily: "Outfit, sans-serif",
              },
              value: {
                show: true,
                fontSize: "16px",
                fontWeight: "bold",
                fontFamily: "Outfit, sans-serif",
                formatter: function (val) {
                  // return val + "%";
                  return "Rp" + val;
                },
              },
              total: {
                show: true,
                label: "Total",
                color: "#373d3f",
                fontFamily: "Outfit, sans-serif",
                formatter: function (w) {
                  return w.globals.seriesTotals.reduce(
                    (a: number, b: number) => a + b
                  );
                  // .toFixed(1) + "%"
                },
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
    },
  });

  useEffect(() => {
    if (documentData && vendorData) {
      const vendorMap = new Map();
      vendorData.forEach((vendor: VendorData) => {
        vendorMap.set(vendor.id, vendor.name);
        // console.log("Vendor Map:", vendorMap);
      });

      const vendorCostMap = new Map<string, number>();

      documentData.forEach((doc: DocumentData) => {
        // console.log("Document:", doc);
        if (doc.id_vendor && doc.cost) {
          const vendorName = vendorMap.get(doc.id_vendor);
          if (vendorName) {
            const currentCost = vendorCostMap.get(vendorName) || 0;
            vendorCostMap.set(vendorName, currentCost + doc.cost);
            // console.log("Vendor Cost Map:", vendorCostMap);
          }
        }
      });

      const sortedVendors = Array.from(vendorCostMap.entries())
        .sort((a, b) => b[1] - a[1]) // Sort by cost in descending order
        .slice(0, 5); // Get top 5 vendors

      const labels = sortedVendors.map(([vendor]) => vendor);
      const series = sortedVendors.map(([, cost]) => cost);

      setChartState2((prev) => ({
        ...prev,
        series: series,
        options: {
          ...prev.options,
          labels: labels,
        },
      }));
    }
  }, [documentData, vendorData]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        {/* <div className="px-6 py-5"> */}
        <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
          Status Document
        </h3>
        {/* </div> */}
        <div className="flex items-end justify-center mt-5">
          <div className="flex justify-center ">
            <ReactApexChart
              options={chartState1.options}
              series={chartState1.series}
              type="donut"
              height="150%"
              width="100%"
            />
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        {/* <div className="px-6 py-5"> */}
        <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
          PJ3K/Vendor
        </h3>
        {/* </div> */}
        <div className="flex items-end justify-center mt-5">
          <div className="flex justify-center">
            <ReactApexChart
              options={chartState2.options}
              series={chartState2.series}
              type="donut"
              height="150%"
              width="100%"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
