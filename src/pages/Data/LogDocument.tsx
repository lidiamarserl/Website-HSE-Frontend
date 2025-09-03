import PageMeta from "../../components/common/PageMeta";
import LogDocuments from "../../components/data/logDocument";
import PageBreadcrumb from "../../components/common/PageBreadcrumb";


export default function DashboardLogDocument() {
  return (
    <>
      <PageMeta
        title="Log Document"
        description="This is Log Document"
      />
      <PageBreadcrumb pageTitle="Log Document" />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12">
          <LogDocuments/>
        </div>
      </div>
    </>
  );
}
