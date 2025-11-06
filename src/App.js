// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import BatchManagement from './pages/BatchManagement';
import CreateBatch from './pages/CreateBatch';
import TransferBatch from './pages/TransferBatch';
import { BatchProvider } from './context/BatchContext';

function App() {
  return (
    <BatchProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/batch-management" element={<BatchManagement />} />
          <Route path="/create-batch" element={<CreateBatch />} />
          <Route path="/transfer-batch" element={<TransferBatch />} />
        </Routes>
      </Router>
    </BatchProvider>
  );
}

export default App;
