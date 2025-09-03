// import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
// import StatisticsChart from "../../components/ecommerce/StatisticsChart";
// import RecentOrders from "../../components/ecommerce/RecentOrders";
import PageMeta from "../../components/common/PageMeta";
import Inspection from "../../components/data/inspectionReq";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";


export default function InspectionDashboard() {
  return (
    <>
      <PageMeta
        title="Inspection Request Table"
        description="This Table of Inspection Request"
      />
      <PageBreadcrumb pageTitle="Inspection Request" />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12">
          <Inspection/>
        </div>
      </div>
    </>
  );
}
