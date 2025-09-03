import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import Calendar from "./pages/Monitoring/Calendar";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Summary from "./pages/Dashboard/Summary";
import DashboardLogDocument from "./pages/Data/LogDocument";
import InspectionDashboard from "./pages/Data/Inspection";
import Monitoring from "./pages/Monitoring/Monitoring";
import AddDocument from "./pages/Input/AddDocument";
import AddUser from "./pages/User/AddUser";
import ListUser from "./pages/User/ListUser";

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Summary />} />

            <Route path="/calendar" element={<Calendar />} />
            <Route path="/blank" element={<Blank />} />
            <Route path="/monitoring" element={<Monitoring />} />

            <Route path="/form-elements" element={<FormElements />} />
            <Route path="/input-document" element={<AddDocument />} />

            <Route path="/add-user" element={<AddUser />} />
            <Route path="/list-user" element={<ListUser />} />

            <Route path="/log" element={<DashboardLogDocument/>}/>
            <Route path="/inspection" element={<InspectionDashboard/>}/>
          </Route>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}
