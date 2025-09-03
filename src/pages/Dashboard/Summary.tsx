// import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
// import StatisticsChart from "../../components/ecommerce/StatisticsChart";
// import RecentOrders from "../../components/ecommerce/RecentOrders";
import PageMeta from "../../components/common/PageMeta";
import VendorChart from "../../components/summary/vendorChart";
import CostChart from "../../components/summary/costChart";
import SumDocuments from "../../components/data/sumDocument";
import LogDocuments from "../../components/data/logDocument";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

export default function Summary() {
  return (
    <>
      <PageMeta
        title="Home Dashboard"
        description="This is React.js Dashboard"
      />
      <PageBreadcrumb pageTitle="Summary" />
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
        <div className="col-span-12 space-y-6 xl:col-span-6">
          <VendorChart />
        </div>
        <div className="col-span-12 xl:col-span-6">
          <CostChart />
        </div>
        <div className="col-span-12">
          <SumDocuments/>
        </div>
        <div className="col-span-12">
          <LogDocuments/>
        </div>
      </div>
    </>
  );
}
