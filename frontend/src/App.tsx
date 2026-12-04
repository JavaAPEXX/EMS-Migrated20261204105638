import React from 'react';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './styles/modern-ui.css';

import './styles/original-jsp-styles.css';

import ResourcesAttendanceComponent from './components/ResourcesAttendanceComponent';
import ResourcesDashboardComponent from './components/ResourcesDashboardComponent';
import ResourcesEmployeesComponent from './components/ResourcesEmployeesComponent';
import ResourcesLeavesComponent from './components/ResourcesLeavesComponent';
import ResourcesLoginComponent from './components/ResourcesLoginComponent';
import ResourcesSalaryComponent from './components/ResourcesSalaryComponent';
import LayoutTemplateComponent from './components/LayoutTemplateComponent';



class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: any }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '32px', maxWidth: '800px', margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
          <div style={{ background: '#fef2f2', border: '1px solid #f87171', borderRadius: '8px', padding: '24px', color: '#991b1b' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>⚠️ Application Render Notice</h3>
            <p style={{ margin: '0 0 16px 0', fontSize: '14px', lineHeight: '1.5' }}>{this.state.error?.message || String(this.state.error)}</p>
            <a href="/dashboard" style={{ display: 'inline-block', padding: '8px 16px', background: '#dc2626', color: '#fff', borderRadius: '6px', textDecoration: 'none', fontSize: '13px', fontWeight: 600 }}>Return to Dashboard</a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}



export const App: React.FC = () => {

  return (

    <ErrorBoundary>

    <BrowserRouter>

      <Routes>

        <Route path="/resourcesattendance" element={<ResourcesAttendanceComponent />} />
        <Route path="/attendance.xhtml" element={<ResourcesAttendanceComponent />} />
        <Route path="/attendance" element={<ResourcesAttendanceComponent />} />
        <Route path="/" element={<ResourcesDashboardComponent />} />
        <Route path="/resourcesdashboard" element={<ResourcesDashboardComponent />} />
        <Route path="/dashboard.xhtml" element={<ResourcesDashboardComponent />} />
        <Route path="/dashboard" element={<ResourcesDashboardComponent />} />
        <Route path="/resourcesemployees" element={<ResourcesEmployeesComponent />} />
        <Route path="/employees.xhtml" element={<ResourcesEmployeesComponent />} />
        <Route path="/employees" element={<ResourcesEmployeesComponent />} />
        <Route path="/resourcesleaves" element={<ResourcesLeavesComponent />} />
        <Route path="/leaves.xhtml" element={<ResourcesLeavesComponent />} />
        <Route path="/leaves" element={<ResourcesLeavesComponent />} />
        <Route path="/resourceslogin" element={<ResourcesLoginComponent />} />
        <Route path="/login.xhtml" element={<ResourcesLoginComponent />} />
        <Route path="/login" element={<ResourcesLoginComponent />} />
        <Route path="/resourcessalary" element={<ResourcesSalaryComponent />} />
        <Route path="/salary.xhtml" element={<ResourcesSalaryComponent />} />
        <Route path="/salary" element={<ResourcesSalaryComponent />} />
        <Route path="/layouttemplate" element={<LayoutTemplateComponent />} />
        <Route path="/template.xhtml" element={<LayoutTemplateComponent />} />
        <Route path="/template" element={<LayoutTemplateComponent />} />
        <Route path="*" element={<ResourcesDashboardComponent />} />

      </Routes>

    </BrowserRouter>

    </ErrorBoundary>

  );

};



export default App;
