/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LabProvider } from './context/LabContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { TestsPackagesPage } from './pages/TestsPackagesPage';
import { TestDetailsPage } from './pages/TestDetailsPage';
import { HomeCollectionPage } from './pages/HomeCollectionPage';
import { PreparationGuidePage } from './pages/PreparationGuidePage';
import { BookTestPage } from './pages/BookTestPage';
import { ReportsHelpPage } from './pages/ReportsHelpPage';
import { ContactPage } from './pages/ContactPage';

function NotFoundPage() {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
      <div className="border border-[#DCE2E9] bg-[#FFFFFF] p-8 sm:p-10 space-y-5">
        <p className="font-mono-tech text-xs text-[#B42318]">Route Not Found</p>
        <h1 className="font-display text-3xl font-bold text-[#151923]">
          The requested page could not be located
        </h1>
        <p className="text-sm sm:text-base text-[#596473]">
          Return to the LabConnect homepage or browse our diagnostic test and package catalogue.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#111318] text-[#FFFFFF] text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/tests-packages"
            className="px-5 py-3 border border-[#DCE2E9] text-sm font-medium text-[#151923]"
          >
            Browse Tests &amp; Packages
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary fallbackTitle="Application Error">
      <LabProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/tests-packages" element={<TestsPackagesPage />} />
              <Route path="/tests/:testId" element={<TestDetailsPage />} />
              <Route path="/home-collection" element={<HomeCollectionPage />} />
              <Route path="/preparation-guide" element={<PreparationGuidePage />} />
              <Route path="/book-a-test" element={<BookTestPage />} />
              <Route path="/reports-help" element={<ReportsHelpPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </LabProvider>
    </ErrorBoundary>
  );
}
