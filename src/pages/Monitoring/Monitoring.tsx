import PageMeta from "../../components/common/PageMeta";
import GanttLog from "../../components/data/ganttChart";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
export default function Monitoring() {
  return (
    <>
      <PageMeta
        title="Home Log Data Table"
        description="This is React.js Gantt Chart"
      />
      <PageBreadcrumb pageTitle="Monitoring" />
      {/* <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-6">
          <VendorChart />
          <CostChart />
        </div>
        <div className="col-span-12 xl:col-span-6">
          <SumDocuments/>
        </div>
        <div className="col-span-12">
          <LogDocuments/>
        </div>
      </div> */}
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        
        <div className="col-span-12">
          <GanttLog/>
        </div>
      </div>
    </>
  );
}
