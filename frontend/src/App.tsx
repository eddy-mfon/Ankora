import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from './components/layout/AppLayout';

// View placeholders
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Crops from './pages/Crops';
import CropDetail from './pages/CropDetail';
import AddCrop from './pages/AddCrop';
import AI from './pages/AI';
import Marketplace from './pages/Marketplace';
import DiseaseDetection from './pages/DiseaseDetection';
import Inventory from './pages/Inventory';
import Settings from './pages/Settings';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          
          <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
          <Route path="/crops" element={<AppLayout><Crops /></AppLayout>} />
          <Route path="/crops/new" element={<AppLayout><AddCrop /></AppLayout>} />
          <Route path="/crops/:id" element={<AppLayout><CropDetail /></AppLayout>} />
          <Route path="/ai" element={<AppLayout><AI /></AppLayout>} />
          <Route path="/disease-detection" element={<AppLayout><DiseaseDetection /></AppLayout>} />
          <Route path="/marketplace" element={<AppLayout><Marketplace /></AppLayout>} />
          <Route path="/inventory" element={<AppLayout><Inventory /></AppLayout>} />
          <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
