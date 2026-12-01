import React from 'react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import { useSeo } from '../utils/api';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  useSeo({
    title: isPrivacy ? 'Privacy Policy' : 'Terms and Conditions',
    description: `${isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'} for Coding2Projects — Technology Made Simple.`,
  });

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        breadcrumb={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
      />

      <section className="py-20 bg-[#060608]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-4xl space-y-6 text-sm leading-relaxed text-zinc-400">
          <SectionTitle
            eyebrow="Legal & Compliance"
            title={isPrivacy ? 'How We Protect' : 'Service & Academic'}
            heavyTitle={isPrivacy ? 'Your Information' : 'Guidelines'}
          />

          {isPrivacy ? (
            <>
              <p>
                Coding2Projects respects your privacy. Information submitted through our course
                enrollment, webinar registration, workshop booking, project enquiry, quotation, and
                contact forms (including name, email, phone/WhatsApp number, and academic or
                project details) is used solely to communicate with you and deliver requested
                educational or software services.
              </p>
              <h4 className="font-heading font-bold text-lg text-white">
                Data Storage &amp; Security
              </h4>
              <p>
                We store submission records securely and never sell or rent personal contact details
                to third-party marketers. You may request update or deletion of your inquiry records
                by contacting our support email.
              </p>
            </>
          ) : (
            <>
              <p>
                By accessing Coding2Projects training programs, workshops, guided final-year project
                mentoring, or freelance software services, you agree to the guidelines outlined
                below.
              </p>
              <h4 className="font-heading font-bold text-lg text-white">
                Guided Academic Project Policy
              </h4>
              <p>
                Our final-year project service is strictly structured as guided academic mentoring
                and technical assistance. Students are expected to actively participate in
                architecture reviews, customize modules, understand the codebase, and present their
                own work in accordance with their institution&apos;s academic policies.
              </p>
              <h4 className="font-heading font-bold text-lg text-white">
                Software Development &amp; Milestones
              </h4>
              <p>
                Commercial website and mobile app engagements proceed based on mutually agreed
                scope, milestone timelines, and transparent pricing confirmed after quotation review.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
