// import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
// import StatisticsChart from "../../components/ecommerce/StatisticsChart";
// import RecentOrders from "../../components/ecommerce/RecentOrders";
import PageMeta from "../../components/common/PageMeta";
import VendorChart from "../../components/summary/vendorChart";
import CostChart from "../../components/summary/costChart";
import SumDocuments from "../../components/data/sumDocument";
import LogDocuments from "../../components/data/logDocument";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import UserData from "../../components/data/User/UserData";

export default function ListUser() {
  return (
    <>
      <PageMeta
        title="List Data User"
        description="This is React.js List Data User"
      />
      <PageBreadcrumb pageTitle="List Data User" />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        
        <div className="col-span-12">
          <UserData/>
        </div>
      </div>
    </>
  );
}
