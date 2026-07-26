import React from 'react';
import { Card, Button } from './DesignSystem';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-8 bg-background">
          <Card className="max-w-md w-full text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Something went wrong</h2>
            <p className="text-white/60 mb-8">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            <Button 
              variant="accent" 
              onClick={() => window.location.reload()}
              className="w-full"
            >
              Reload Application
            </Button>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
