import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const PackageContext = createContext();

// Custom hook for easy access
export function usePackageContext() {
  return useContext(PackageContext);
}

// Provider component
export function PackageProvider({ children }) {
  // Initialize state from localStorage or empty object
  const [pickedPackages, setPickedPackages] = useState(() => {
    const saved = localStorage.getItem('pickedPackages');
    const initialValue = saved ? JSON.parse(saved) : {};
    console.log('PackageContext: Initializing with saved packages:', initialValue);
    return initialValue;
  });

  // Save to localStorage whenever pickedPackages changes
  useEffect(() => {
    localStorage.setItem('pickedPackages', JSON.stringify(pickedPackages));
    console.log('PackageContext: Saved packages to localStorage:', pickedPackages);
  }, [pickedPackages]);

  // Pick or unpick a cover for a package
  function togglePick(packageName, cover) {
    console.log('PackageContext: togglePick called for', packageName, 'with cover:', cover);
    setPickedPackages(prev => {
      // If already picked, unpick
      if (prev[packageName] && prev[packageName].level === cover.level) {
        const newPicks = { ...prev };
        delete newPicks[packageName];
        console.log('PackageContext: Unpicked', packageName, 'new state:', newPicks);
        return newPicks;
      }
      // Otherwise, pick this cover
      const newPicks = { ...prev, [packageName]: { ...cover, name: packageName } };
      console.log('PackageContext: Picked', packageName, 'new state:', newPicks);
      return newPicks;
    });
  }

  // Get picked cover for a package
  function getPicked(packageName) {
    const picked = pickedPackages[packageName] || null;
    console.log('PackageContext: getPicked for', packageName, 'returns:', picked);
    return picked;
  }

  // Get total picked count
  function getPickedCount() {
    const count = Object.keys(pickedPackages).length;
    console.log('PackageContext: getPickedCount returns:', count);
    return count;
  }

  // Get all picked packages as array
  function getPickedArray() {
    const array = Object.values(pickedPackages);
    console.log('PackageContext: getPickedArray returns:', array);
    return array;
  }

  return (
    <PackageContext.Provider value={{ pickedPackages, togglePick, getPicked, getPickedCount, getPickedArray }}>
      {children}
    </PackageContext.Provider>
  );
} 