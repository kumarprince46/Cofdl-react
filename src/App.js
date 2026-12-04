import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ROUTES } from './constants';
import { AuthProvider } from './context/AuthContext';

// Layouts + route guard
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import CustomerLayout from './layouts/CustomerLayout';
import RequireAuth from './routes/RequireAuth';

// Public website pages
import Home from './Pages/Home/Home';
import Equipment from './Pages/Equipment/Equipment';
import Cranes from './Pages/Equipment/Cranes';
import ConstructionEquipment from './Pages/Equipment/ConstructionEquipment';
import MedicalEquipment from './Pages/Equipment/MedicalEquipment';
import IndustrialEquipment from './Pages/Equipment/IndustrialEquipment';
import CompareEquipment from './Pages/Equipment/CompareEquipment';
import Industries from './Pages/Industries/Industries';
import Construction from './Pages/Industries/Construction';
import MedicalHealthcare from './Pages/Industries/MedicalHealthcare';
import IndustrialManufacturing from './Pages/Industries/IndustrialManufacturing';
import Manufacturers from './Pages/Manufacturers/Manufacturers';
import AllManufacturers from './Pages/Manufacturers/AllManufacturers';
import TopBrands from './Pages/Manufacturers/TopBrands';
import ManufacturerDirectory from './Pages/Manufacturers/ManufacturerDirectory';
import Insights from './Pages/Insights/Insights';
import Articles from './Pages/Insights/Articles';
import IndustryReports from './Pages/Insights/IndustryReports';
import BuyerGuides from './Pages/Insights/BuyerGuides';
import About from './Pages/About/About';
import OurTeam from './Pages/About/OurTeam';
import ContactUs from './Pages/About/ContactUs';
import AllEquipment from './Pages/Equipment/AllEquipment';
import EquipmentDetail from './Pages/Equipment/EquipmentDetail';
import RequestQuote from './Pages/RequestQuote/RequestQuote';

// Sign-in screens (shared by admin + customer)
import LoginPage from './container/Auth/LoginPage';
import ForgotPasswordPage from './container/Auth/ForgotPasswordPage';
import ResetPasswordPage from './container/Auth/ResetPasswordPage';
import ProfilePage from './container/Profile/ProfilePage';

// Admin panel (Super Admin + Admin)
import AdminDashboard from './container/Admin/Dashboard';
import StaffList from './container/Admin/Staff/StaffList';
import CustomerList from './container/Admin/Customers/CustomerList';
import CustomerDetail from './container/Admin/Customers/CustomerDetail';
import AdminEnquiryList from './container/Admin/Enquiries/EnquiryList';
import AdminEnquiryDetail from './container/Admin/Enquiries/EnquiryDetail';
import AdminQuoteList from './container/Admin/Quotes/QuoteList';
import QuoteForm from './container/Admin/Quotes/QuoteForm';
import AdminQuoteDetail from './container/Admin/Quotes/QuoteDetail';
import CategoryList from './container/Admin/Catalog/CategoryList';
import ManufacturerList from './container/Admin/Catalog/ManufacturerList';
import EquipmentList from './container/Admin/Catalog/EquipmentList';

// Customer portal
import CustomerDashboard from './container/Customer/Dashboard';
import CustomerEnquiryList from './container/Customer/EnquiryList';
import NewEnquiry from './container/Customer/NewEnquiry';
import CustomerEnquiryDetail from './container/Customer/EnquiryDetail';
import CustomerQuoteList from './container/Customer/QuoteList';
import CustomerQuoteDetail from './container/Customer/QuoteDetail';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastContainer position="top-right" autoClose={3000} newestOnTop closeOnClick pauseOnHover={false} />
        <Routes>
          {/* ───────── Public website ───────── */}
          <Route element={<PublicLayout />}>
            <Route path={ROUTES.home} element={<Home />} />

            <Route path={ROUTES.equipment} element={<Equipment />} />
            <Route path={ROUTES.equipmentCranes} element={<Cranes />} />
            <Route path={ROUTES.equipmentConstruction} element={<ConstructionEquipment />} />
            <Route path={ROUTES.equipmentMedical} element={<MedicalEquipment />} />
            <Route path={ROUTES.equipmentIndustrial} element={<IndustrialEquipment />} />
            <Route path={ROUTES.equipmentCompare} element={<CompareEquipment />} />
            <Route path={ROUTES.equipmentAll} element={<AllEquipment />} />
            <Route path="/equipment/:category/:slug" element={<EquipmentDetail />} />

            <Route path={ROUTES.industries} element={<Industries />} />
            <Route path={ROUTES.industriesConstruction} element={<Construction />} />
            <Route path={ROUTES.industriesMedical} element={<MedicalHealthcare />} />
            <Route path={ROUTES.industriesIndustrial} element={<IndustrialManufacturing />} />

            <Route path={ROUTES.manufacturers} element={<Manufacturers />} />
            <Route path={ROUTES.manufacturersAll} element={<AllManufacturers />} />
            <Route path={ROUTES.manufacturersTop} element={<TopBrands />} />
            <Route path={ROUTES.manufacturersDirectory} element={<ManufacturerDirectory />} />

            <Route path={ROUTES.insights} element={<Insights />} />
            <Route path={ROUTES.insightsArticles} element={<Articles />} />
            <Route path={ROUTES.insightsReports} element={<IndustryReports />} />
            <Route path={ROUTES.insightsGuides} element={<BuyerGuides />} />

            <Route path={ROUTES.about} element={<About />} />
            <Route path={ROUTES.aboutTeam} element={<OurTeam />} />
            <Route path={ROUTES.aboutContact} element={<ContactUs />} />
            <Route path={ROUTES.contact} element={<ContactUs />} />

            <Route path={ROUTES.requestQuote} element={<RequestQuote />} />
          </Route>

          {/* ───────── Admin panel: Super Admin + Admins ───────── */}
          <Route path="/admin/login" element={<LoginPage audience="admin" />} />
          <Route path="/admin/forgot-password" element={<ForgotPasswordPage audience="admin" />} />
          <Route path="/admin/reset-password" element={<ResetPasswordPage audience="admin" />} />
          <Route element={<RequireAuth audience="admin" />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="profile" element={<ProfilePage audience="admin" />} />

              <Route element={<RequireAuth audience="admin" superOnly />}>
                <Route path="staff" element={<StaffList />} />
              </Route>
              <Route element={<RequireAuth audience="admin" permission="enquiries" />}>
                <Route path="enquiries" element={<AdminEnquiryList />} />
                <Route path="enquiries/:id" element={<AdminEnquiryDetail />} />
              </Route>
              <Route element={<RequireAuth audience="admin" permission="quotes" />}>
                <Route path="quotes" element={<AdminQuoteList />} />
                <Route path="quotes/new" element={<QuoteForm />} />
                <Route path="quotes/:id" element={<AdminQuoteDetail />} />
                <Route path="quotes/:id/edit" element={<QuoteForm />} />
              </Route>
              <Route element={<RequireAuth audience="admin" permission="customers" />}>
                <Route path="customers" element={<CustomerList />} />
                <Route path="customers/:id" element={<CustomerDetail />} />
              </Route>
              <Route element={<RequireAuth audience="admin" permission="equipment" />}>
                <Route path="equipment" element={<EquipmentList />} />
              </Route>
              <Route element={<RequireAuth audience="admin" permission="catalog" />}>
                <Route path="categories" element={<CategoryList />} />
                <Route path="manufacturers" element={<ManufacturerList />} />
              </Route>
            </Route>
          </Route>

          {/* ───────── Customer portal ───────── */}
          <Route path="/customer/login" element={<LoginPage audience="customer" />} />
          <Route path="/customer/forgot-password" element={<ForgotPasswordPage audience="customer" />} />
          <Route path="/customer/reset-password" element={<ResetPasswordPage audience="customer" />} />
          {/* Target of the "set your password" link in the first email */}
          <Route path="/set-password" element={<ResetPasswordPage audience="customer" mode="set" />} />
          <Route element={<RequireAuth audience="customer" />}>
            <Route path="/customer" element={<CustomerLayout />}>
              <Route index element={<CustomerDashboard />} />
              <Route path="enquiries" element={<CustomerEnquiryList />} />
              <Route path="enquiries/new" element={<NewEnquiry />} />
              <Route path="enquiries/:id" element={<CustomerEnquiryDetail />} />
              <Route path="quotes" element={<CustomerQuoteList />} />
              <Route path="quotes/:id" element={<CustomerQuoteDetail />} />
              <Route path="profile" element={<ProfilePage audience="customer" />} />
            </Route>
          </Route>

          {/* Unknown address */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
