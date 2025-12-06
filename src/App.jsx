import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/public/LoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminTenants } from './pages/admin/AdminTenants';
import { TenantDashboard } from './pages/tenant/TenantDashboard';
import { TenantUsers } from './pages/tenant/TenantUsers';
import { TenantEnquiries } from './pages/tenant/TenantEnquiries';
import { TenantRenewals } from './pages/tenant/TenantRenewals';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/tenants" element={<AdminTenants />} />
              <Route path="/admin/reports" element={<div>Admin Reports</div>} />
            </Route>
          </Route>

          {/* Tenant Routes */}
          <Route element={<ProtectedRoute allowedRoles={['tenant']} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/tenant" element={<TenantDashboard />} />
              <Route path="/tenant/users" element={<TenantUsers />} />
              <Route path="/tenant/enquiries" element={<TenantEnquiries />} />
              <Route path="/tenant/renewals" element={<TenantRenewals />} />
              <Route path="/tenant/reports" element={<div>Tenant Reports</div>} />
              <Route path="/tenant/settings" element={<div>Settings</div>} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
