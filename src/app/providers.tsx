// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import React from "react";
import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeContext";
import { AgentProvider } from "../context/AgentContext";
import { ErrorBoundary } from "../components/common/ErrorBoundary";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <AgentProvider>
            {children}
          </AgentProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};
