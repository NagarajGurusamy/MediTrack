import React, { createContext, useState } from 'react';

export const BatchContext = createContext();

export const BatchProvider = ({ children }) => {
  const [batches, setBatches] = useState([]);

  const addBatch = (batch) => {
    setBatches((prev) => [...prev, batch]);
  };

  const updateBatchOwner = (batchId, newOwner) => {
    setBatches((prev) =>
      prev.map((b) => (b.batchId === batchId ? { ...b, currentOwner: newOwner } : b))
    );
  };

  return (
    <BatchContext.Provider value={{ batches, addBatch, updateBatchOwner }}>
      {children}
    </BatchContext.Provider>
  );
};
