/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CertificateSection } from './components/CertificateSection';
import { CoverageComparison } from './components/CoverageComparison';
import { InteractiveCalculator } from './components/InteractiveCalculator';
import { BookingSection } from './components/BookingSection';
import { WhyChooseAgent } from './components/WhyChooseAgent';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { EmergencyNotice } from './components/EmergencyNotice';
import { Footer } from './components/Footer';
import { CertificateModal } from './components/CertificateModal';
import { ChatBubble } from './components/ChatBubble';

export default function App() {
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
  const [bookingNotes, setBookingNotes] = useState('');

  const handleScrollToBooking = (notes?: string) => {
    if (notes) {
      setBookingNotes(notes);
    }
    const bookingEl = document.getElementById('agendar');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToSimulator = () => {
    const simulatorEl = document.getElementById('simulador');
    if (simulatorEl) {
      simulatorEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-red-500 selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar
        onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
        onScheduleCall={() => handleScrollToBooking()}
      />

      {/* Hero Section */}
      <Hero
        onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
        onScheduleCall={() => handleScrollToBooking()}
        onOpenSimulator={handleScrollToSimulator}
      />

      {/* Official Certificate Section */}
      <CertificateSection
        onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
        onScheduleCall={() => handleScrollToBooking()}
      />

      {/* Coverage Comparison: Mayores vs Menores */}
      <CoverageComparison
        onScheduleCall={(planId) =>
          handleScrollToBooking(`Interés específico en cotizar plan: ${planId || 'Gastos Médicos'}`)
        }
      />

      {/* Interactive Calculator / Simulator */}
      {/* <InteractiveCalculator
        onScheduleCallWithQuote={(quoteSummary) => handleScrollToBooking(quoteSummary)}
      /> */}

      {/* Direct Booking Section for Video Calls */}
      <BookingSection initialNotes={bookingNotes} />

      {/* Philosophy & Why Choose Agent */}
      <WhyChooseAgent />

      {/* Client Testimonials */}
      {/* <Testimonials /> */}

      {/* Frequently Asked Questions */}
      <FaqSection onScheduleCall={() => handleScrollToBooking()} />

      {/* Emergency Hotline Banner for Policyholders */}
      <EmergencyNotice />

      {/* Footer */}
      <Footer
        onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
        onScheduleCall={() => handleScrollToBooking()}
      />

      <ChatBubble />

      {/* Certificate Verification Modal */}
      <CertificateModal
        isOpen={isCertificateModalOpen}
        onClose={() => setIsCertificateModalOpen(false)}
        onScheduleCall={() => handleScrollToBooking()}
      />
    </div>
  );
}
