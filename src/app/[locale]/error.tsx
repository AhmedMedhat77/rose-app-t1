"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { useTranslations } from "next-intl";

interface ErrorBoundaryProps {
  children: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  errorTitle: string;
  errorDescription: string;
  retry: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-75 flex-col items-center justify-center gap-4 p-6 text-center">
          <h2 className="text-xl font-semibold">{this.props.errorTitle}</h2>

          <p className="text-gray-500">{this.props.errorDescription}</p>

          <button
            onClick={() => this.setState({ hasError: false })}
            className="rounded-md bg-blue-600 px-4 py-2 text-white"
          >
            {this.props.retry}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function GracefullyDegradingErrorBoundary(
  props: Omit<ErrorBoundaryProps, "errorTitle" | "errorDescription" | "retry">,
) {
  const t = useTranslations("ServerError");

  return (
    <ErrorBoundary
      {...props}
      errorTitle={t("errorTitle")}
      errorDescription={t("errorDescription")}
      retry={t("retry")}
    />
  );
}
