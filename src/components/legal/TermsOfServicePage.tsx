import {
  LegalBullets,
  LegalDocPage,
  LegalHighlight,
  LegalSection,
  LegalSubSection,
  LegalTable,
} from './LegalDocPage';

interface TermsOfServicePageProps {
  onBack: () => void;
}

export function TermsOfServicePage({ onBack }: TermsOfServicePageProps) {
  return (
    <LegalDocPage
      title="Terms of Service"
      lastUpdated="June 3, 2026"
      onBack={onBack}
    >
      <LegalSection title="1. Agreement to Terms">
        <p>
          By downloading, installing, or using Sprako AI ("the App", "we", "our") you
          agree to be bound by these Terms of Service ("Terms"). If you do not agree, you
          may not use the App.
        </p>
        <p>
          These Terms apply to all users — free users, credit purchasers, and users who
          provide their own AI API keys.
        </p>
      </LegalSection>

      <LegalSection title="2. Description of Service">
        <p>Sprako AI is a German language learning application that provides:</p>
        <LegalBullets items={[
          'AI-powered vocabulary learning with spaced repetition (SRS)',
          'Grammar lessons and quizzes (A1–C2)',
          'AI story generation for reading practice',
          'Pronunciation practice using device speech recognition',
          'Dictionary and phrasebook tools',
          'Voice conversation practice with AI characters',
          'Social learning features (follow other learners)',
          'AI credit packs for cloud-based AI request processing',
        ]} />
      </LegalSection>

      <LegalSection title="3. Eligibility">
        <LegalSubSection title="Age Requirement">
          <p>
            You must be at least <strong className="text-df-tx">13 years old</strong> to create an account.
            Users aged 13–17 must have the consent of a parent or legal guardian. By creating an account
            you confirm either that you are 18 or older, or that you have obtained parental/guardian consent.
          </p>
          <p>
            In certain EU/EEA member states the minimum age for digital consent is 16. If you are in
            such a country and under 16, you must have verifiable parental consent.
          </p>
        </LegalSubSection>
        <LegalSubSection title="Account Security">
          <p>
            You are responsible for keeping your account secure. Notify us immediately at
            ankittalaviya110@gmail.com if you suspect unauthorized access. We are not liable
            for losses from unauthorized use of your account.
          </p>
        </LegalSubSection>
        <LegalSubSection title="Accurate Information">
          <p>
            You agree to provide accurate information when creating your account and to keep
            your profile information up to date.
          </p>
        </LegalSubSection>
      </LegalSection>

      <LegalSection title="4. Acceptable Use">
        <p>You agree not to use the App to:</p>
        <LegalBullets items={[
          'Violate any applicable law or regulation',
          'Harass, abuse, threaten, or harm other users',
          'Submit AI prompts containing hate speech, explicit sexual content, incitement to violence, or content that violates Google\'s AI use policies',
          'Attempt to reverse engineer, decompile, or extract the App\'s source code',
          'Circumvent, disable, or interfere with security features or rate limits',
          'Use automated tools (bots, scrapers) to access the App',
          'Resell, sublicense, or commercially exploit the App without written permission',
          'Manipulate or inflate credit balances, AI request counts, XP, or streaks',
          'Impersonate any person or entity',
          'Generate content that infringes third-party intellectual property rights',
        ]} />
        <p>Violations may result in immediate account suspension or termination.</p>
      </LegalSection>

      <LegalSection title="5. AI Features & Limitations">
        <LegalSubSection title="AI-Generated Content">
          <p>
            The App uses third-party AI models to generate educational content — DeepSeek for
            credit-based requests, and Google Gemini if you supply your own API key.
            AI-generated content:
          </p>
          <LegalBullets items={[
            'May contain errors, inaccuracies, or hallucinations',
            'Is not reviewed or verified by a human teacher before delivery',
            'Is provided for educational purposes only',
            'Should not be the sole source for critical language decisions',
          ]} />
          <p>
            We do not guarantee the accuracy, completeness, or pedagogical correctness of any
            AI-generated content.
          </p>
        </LegalSubSection>

        <LegalSubSection title="Bring-Your-Own-Key (BYOK) Users">
          <LegalBullets items={[
            'You are solely responsible for all usage charges on your own API key',
            'You agree to comply with Google AI Studio\'s terms of service',
            'We are not responsible for unexpected charges on your key',
            'Your key is stored encrypted on your device — rotate it if compromised',
          ]} />
        </LegalSubSection>

        <LegalSubSection title="Credit-Based AI Proxy">
          <p>When using purchased AI credits through our backend:</p>
          <LegalBullets items={[
            'Credits are deducted per request at the rates shown in the App',
            'Unused credits do not expire but are non-refundable once consumed',
            'Credit-based requests are served by DeepSeek models; the specific model may change with notice',
            'We do not guarantee 100% uptime of AI proxy services',
          ]} />
        </LegalSubSection>
      </LegalSection>

      <LegalSection title="6. Credits & Payments">
        <LegalSubSection title="Credit Packs">
          <p>
            AI credit packs and pricing are displayed in the App (Du → AI Credits). Prices
            are shown in the currency applicable to your region and include applicable taxes.
          </p>
        </LegalSubSection>

        <LegalSubSection title="Billing">
          <p>
            Payments are processed by <strong className="text-df-tx">Stripe</strong>. By
            purchasing a credit pack, you authorize a one-time charge to your payment method.
          </p>
        </LegalSubSection>

        <LegalSubSection title="Refunds">
          <LegalHighlight>
            We offer a <strong className="text-df-tx">one-time, 7-day refund</strong> on your
            very first credit pack purchase if you are genuinely unsatisfied.{' '}
            <strong className="text-df-tx">Refunds are limited to one per account, lifetime.</strong>{' '}
            Contact ankittalaviya110@gmail.com within 7 days of your first purchase. All subsequent
            purchases are non-refundable except where required by mandatory consumer protection law.
          </LegalHighlight>
          <p>
            Refunds will not be issued if a significant portion of the purchased credits have already
            been consumed. We reserve the right to deny refund requests that appear to abuse this
            policy (e.g. repeated buy-use-refund patterns), and may suspend accounts that do so.
          </p>
        </LegalSubSection>

        <LegalSubSection title="Consumer Rights — EU/EEA">
          <p>
            If you are an EU/EEA consumer, you have a 14-day right of withdrawal from digital
            content purchases unless you have expressly waived it and delivery has begun
            (i.e., credits have been added to your account). Once credits are added, the right
            of withdrawal is waived per Art. 16(m) of the Consumer Rights Directive 2011/83/EU.
          </p>
        </LegalSubSection>

        <LegalSubSection title="Consumer Rights — India">
          <p>
            If you are an Indian consumer, your rights under the Consumer Protection Act, 2019
            are preserved. Deficiency in service may be reported to the National Consumer
            Helpline or consumer courts as applicable.
          </p>
        </LegalSubSection>

        <LegalSubSection title="Price Changes">
          <p>
            We will give at least <strong className="text-df-tx">30 days' notice</strong> before
            changing credit pack prices. Continued use after the effective date constitutes
            acceptance.
          </p>
        </LegalSubSection>
      </LegalSection>

      <LegalSection title="7. User-Generated Content">
        <p>
          You retain ownership of all content you create (flashcards, saved vocabulary, notes).
          By using the App, you grant us a limited, non-exclusive, royalty-free licence to
          store and display your content solely for the purpose of providing the service to you.
        </p>
        <p>We do not claim ownership of your personal learning data.</p>
      </LegalSection>

      <LegalSection title="8. Social Features">
        <p>By participating in social features (following other users):</p>
        <LegalBullets items={[
          'Your username and learning activity may be visible to users who follow you',
          'You agree not to use social features to harass other users',
          'You may unfollow anyone at any time',
          'We may remove content that violates our Acceptable Use policy',
          'Social features are entirely optional',
        ]} />
      </LegalSection>

      <LegalSection title="9. Intellectual Property">
        <p>
          Sprako AI, its design, features, branding, and original content are the
          intellectual property of Ankit Talaviya and are protected by copyright and applicable
          IP law. You may not:
        </p>
        <LegalBullets items={[
          'Copy, reproduce, or redistribute any part of the App',
          'Use our branding, name, or logo without written permission',
          'Create derivative works based on the App',
          'Scrape or bulk-download App content',
        ]} />
        <p>
          German language content and grammar data sourced from publicly available linguistic
          resources remain in the public domain or are used under appropriate licences.
        </p>
      </LegalSection>

      <LegalSection title="10. Privacy">
        <p>
          Your use of the App is governed by our Privacy Policy, which is incorporated into
          these Terms by reference. You can view it from this same Legal section in the App.
        </p>
      </LegalSection>

      <LegalSection title="11. Disclaimer of Warranties">
        <p>
          THE APP IS PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND. TO THE FULLEST EXTENT
          PERMITTED BY APPLICABLE LAW, WE DISCLAIM ALL WARRANTIES — EXPRESS OR IMPLIED —
          INCLUDING:
        </p>
        <LegalBullets items={[
          'Merchantability or fitness for a particular purpose',
          'Accuracy of AI-generated educational content',
          'Uninterrupted or error-free operation of AI proxy services',
          'Security or freedom from bugs or viruses',
        ]} />
        <p>
          Using AI for language learning does not replace qualified human instruction.
          Nothing in this section limits mandatory statutory warranties that cannot be
          excluded under consumer protection law in your jurisdiction.
        </p>
      </LegalSection>

      <LegalSection title="12. Limitation of Liability">
        <p>
          TO THE FULLEST EXTENT PERMITTED BY LAW, WE ARE NOT LIABLE FOR ANY INDIRECT,
          INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM USE OF
          THE APP, INCLUDING:
        </p>
        <LegalBullets items={[
          'Inaccurate AI-generated language content',
          'Loss of learning data due to account deletion or service interruption',
          'Charges on your own Gemini API key (BYOK users)',
          'Service unavailability or downtime',
        ]} />
        <p>
          OUR TOTAL LIABILITY FOR ANY CLAIMS SHALL NOT EXCEED THE AMOUNT YOU PAID US IN
          THE 12 MONTHS PRECEDING THE CLAIM, OR ₹5,000 (whichever is higher).
        </p>
        <p>
          Nothing in these Terms limits liability that cannot be excluded under applicable
          mandatory law (including consumer protection laws in India and the EU).
        </p>
      </LegalSection>

      <LegalSection title="13. Termination">
        <LegalSubSection title="By You">
          <p>
            You may stop using the App and delete your account at any time via Du → Account →
            Delete Account. Deletion is immediate and irreversible.
          </p>
        </LegalSubSection>
        <LegalSubSection title="By Us">
          <p>We may suspend or terminate your account if you:</p>
          <LegalBullets items={[
            'Violate these Terms of Service',
            'Abuse the AI proxy system or attempt to circumvent credit limits',
            'Engage in fraudulent payment behaviour',
            'Harass or harm other users',
          ]} />
          <p>
            If we terminate your account for a Terms violation, you are not entitled to
            a refund of unused credits.
          </p>
        </LegalSubSection>
      </LegalSection>

      <LegalSection title="14. Governing Law & Dispute Resolution">
        <LegalSubSection title="Governing Law">
          <p>
            These Terms are governed by the laws of <strong className="text-df-tx">India</strong>.
            For users in the EU/EEA, your mandatory local consumer protection laws also apply
            and are not affected by this clause.
          </p>
        </LegalSubSection>
        <LegalSubSection title="Dispute Resolution — India">
          <p>
            Any dispute arising from or related to these Terms shall first be attempted to be
            resolved amicably by contacting ankittalaviya110@gmail.com. If unresolved within
            30 days, disputes shall be subject to the jurisdiction of courts in India.
          </p>
          <p>
            Consumers in India may also approach the National Consumer Helpline (1800-11-4000)
            or file a complaint on the e-Daakhil portal (edaakhil.nic.in).
          </p>
        </LegalSubSection>
        <LegalSubSection title="Dispute Resolution — EU/EEA">
          <p>
            EU consumers may use the EU Online Dispute Resolution platform at
            ec.europa.eu/consumers/odr. We are not obligated to participate in ADR proceedings
            but will make reasonable efforts to resolve disputes directly.
          </p>
        </LegalSubSection>
      </LegalSection>

      <LegalSection title="15. Grievance Redressal (India — Consumer Protection Act, 2019)">
        <LegalHighlight>
          <strong className="text-df-tx">Grievance Officer:</strong> Ankit Talaviya<br />
          <strong className="text-df-tx">Email:</strong> ankittalaviya110@gmail.com<br />
          <strong className="text-df-tx">Acknowledge:</strong> Within 48 hours<br />
          <strong className="text-df-tx">Resolution:</strong> Within 30 days
        </LegalHighlight>
        <p>
          Any grievance related to the App or these Terms may be submitted to our Grievance
          Officer. If you are unsatisfied with the resolution, you may escalate to the
          appropriate consumer forum.
        </p>
      </LegalSection>

      <LegalSection title="16. Changes to These Terms">
        <p>
          We may update these Terms from time to time. Material changes will be notified via
          in-app notification at least <strong className="text-df-tx">14 days</strong> before
          they take effect. Continued use after the effective date constitutes acceptance.
        </p>
      </LegalSection>

      <LegalSection title="17. Contact">
        <LegalTable rows={[
          ['Email', 'ankittalaviya110@gmail.com'],
          ['Developer', 'Ankit Talaviya'],
          ['Response time', 'Within 30 business days'],
        ]} />
      </LegalSection>
    </LegalDocPage>
  );
}
