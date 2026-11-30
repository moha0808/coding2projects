import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiGet } from '../utils/api';

const SiteContext = createContext(null);

const DEFAULT_SETTINGS = {
  students_trained: '500',
  technical_sessions: '50',
  projects_delivered: '100',
  technology_courses: '20',
  stats_label: 'Editable Verified Milestones (Manageable via Admin)',
  contact_email: import.meta.env.VITE_CONTACT_EMAIL || 'code2projects100@gmail.com',
  contact_phone: import.meta.env.VITE_CONTACT_PHONE || '+91 73977 30585',
  whatsapp_number: import.meta.env.VITE_WHATSAPP_NUMBER || '917397730585',
  office_address: 'Remote (Based in Tamil Nadu, India)',
  office_hours: 'Mon - Sat : 09.30 AM - 07.30 PM',
};

export function SiteProvider({ children }) {
  const [siteData, setSiteData] = useState({
    settings: DEFAULT_SETTINGS,
    stats: {
      students_trained: 500,
      technical_sessions: 50,
      projects_delivered: 100,
      technology_courses: 20,
      stats_label: DEFAULT_SETTINGS.stats_label,
    },
    popularCourses: [],
    totalCourses: 13,
    upcomingEvents: [],
    featuredProjects: [],
    testimonials: [],
  });
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const data = await apiGet('/site-data');
      setSiteData(data);
      setApiConnected(true);
    } catch {
      setApiConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ ...siteData, loading, apiConnected, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
