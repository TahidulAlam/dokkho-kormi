/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"; // Client component

import React, { Component, ReactNode } from "react";
import ErrorFallback from "./ErrorFallback";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    // Integrate with logging service in production
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />; // Hardcode the fallback here
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
