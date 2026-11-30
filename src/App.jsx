import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { PageHeader } from './components/StartupUI';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import OnlineTrainingPage from './pages/OnlineTrainingPage';
import CoursesPage from './pages/CoursesPage';
import WebinarsPage from './pages/WebinarsPage';
import WorkshopsPage from './pages/WorkshopsPage';
import FinalYearProjectsPage from './pages/FinalYearProjectsPage';
import WebsiteDevelopmentPage from './pages/WebsiteDevelopmentPage';
import MobileAppDevelopmentPage from './pages/MobileAppDevelopmentPage';
import ProjectsPage from './pages/ProjectsPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import StudentRegistrationPage from './pages/StudentRegistrationPage';
import QuotePage from './pages/QuotePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import LegalPage from './pages/LegalPage';

function NotFoundPage() {
  return (
    <div>
      <PageHeader title="Page Not Found" breadcrumb="404" />
      <section className="py-20 text-center bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl text-[#070D19] mb-3">
            404 — Page Not Found
          </h2>
          <p className="text-slate-600 mb-6">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link to="/" className="btn-aeline-primary text-sm">
            Go Back To Home
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col overflow-x-clip">
          <Navbar />
          <main className="flex-1 min-w-0">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/online-training" element={<OnlineTrainingPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/webinars" element={<WebinarsPage />} />
              <Route path="/workshops" element={<WorkshopsPage />} />
              <Route path="/final-year-projects" element={<FinalYearProjectsPage />} />
              <Route path="/website-development" element={<WebsiteDevelopmentPage />} />
              <Route path="/mobile-app-development" element={<MobileAppDevelopmentPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/register" element={<StudentRegistrationPage />} />
              <Route path="/quote" element={<QuotePage />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </SiteProvider>
  );
}
