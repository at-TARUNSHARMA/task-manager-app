import React, { useState, useEffect } from 'react';

/**
 * Higher-Order Component that adds loading functionality
 * @param {React.Component} WrappedComponent - The component to wrap
 * @param {number} loadingTime - Time in milliseconds to show loading (default: 1000ms)
 * @returns {React.Component} - Enhanced component with loading state
 */
const withLoader = (WrappedComponent, loadingTime = 1000) => {
  const WithLoaderComponent = (props) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      // Simulate loading time
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, loadingTime);

      // Cleanup timer on component unmount
      return () => clearTimeout(timer);
    }, []);

    // Loading component
    if (isLoading) {
      return (
        <div className="loader-container">
          <div className="loader">
            <div className="spinner"></div>
            <p>Loading tasks...</p>
          </div>
        </div>
      );
    }

    // Render the wrapped component when loading is complete
    return <WrappedComponent {...props} />;
  };

  // Set display name for debugging
  WithLoaderComponent.displayName = `withLoader(${WrappedComponent.displayName || WrappedComponent.name})`;

  return WithLoaderComponent;
};

export default withLoader;
