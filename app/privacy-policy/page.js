// app/privacy-policy/page.js
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | ISHTAR',
  description: 'Privacy Policy of ISHTAR, SL for the website ishtar.tech',
};

const COMPANY = 'ISHTAR, SL';
const EMAIL = 'main@ishtar.tech';
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const Address = ({ reg }) => (
  <address className="pp__address">
    <strong>{COMPANY}</strong><br />
    {reg && <>Registration Number: 25344<br /></>}
    Carrer Ciutat de Valls, Núm. 56-58<br />
    Casa Margarita 2-1<br />
    Andorra la Vella, Andorra<br />
    Email: <Mail />
  </address>
);

const List = ({ items }) => (
  <ul className="pp__list">
    {items.map((i) => <li key={i}>{i}</li>)}
  </ul>
);

export default function PrivacyPolicy() {
  return (
    <>
      <header className="pp-hdr">
        <div className="pp-hdr__wrap">
          <Link href="/" className="pp-logo">ISHTAR</Link>
          <Link href="/" className="pp-back">← Back to home</Link>
        </div>
      </header>

      <main className="pp">
        <section className="pp__inner">
          <h1>Privacy Policy</h1>
          <p className="pp__date">Effective Date: December 8, 2026</p>

          <h2>Application</h2>
          <p>
            At {COMPANY} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), we understand the
            importance of safeguarding your privacy. This Privacy Policy governs the use of{' '}
            <a href="https://ishtar.tech">https://ishtar.tech</a> (the &quot;Website&quot;) and
            describes how and why we process your personal data, what personal data we collect,
            how it is stored, how that data may be used, with whom we may share it, how we
            safeguard it, and your choices regarding such uses and disclosures.
          </p>
          <p>
            This Privacy Policy applies solely to your interactions with our Website. It does not
            govern third-party websites you may access through links on our Website. Those
            websites maintain their own privacy policies and practices.
          </p>
          <p>
            By accessing or using the Website, you acknowledge that you have read and understood
            this Privacy Policy.
          </p>

          <h2>Personal Data Controller</h2>
          <p>The controller of your personal data is:</p>
          <Address reg />
          <p>
            Depending on the nature of a given processing activity, the Company may act as a data
            controller or a data processor. Where the Company and a third party jointly determine
            the purposes and means of a processing activity, they may be regarded as joint
            controllers under applicable law. In such cases, both parties shall maintain a written
            arrangement defining their respective responsibilities, ensuring data subject rights
            can be effectively exercised, and allocating liability appropriately. A summary of
            that arrangement is available to data subjects upon request directed to <Mail />.
          </p>

          <h3>Company as Data Controller</h3>
          <p>
            Where the Company determines the purposes and means of processing personal data (i.e.
            maintaining accounts, subscriptions, website functionality, billing, customer support,
            etc.), the Company acts as the data controller and is responsible for ensuring that
            such processing complies with applicable data protection law.
          </p>
          <p>
            In this capacity, the Company is the primary point of contact for data subject
            requests relating to account data and website interactions. Requests should be
            directed to <Mail />.
          </p>

          <h3>Company as Data Processor</h3>
          <p>
            In certain processing activities — for example, where the Company processes data
            strictly on behalf of and under the documented instructions of a third-party
            controller (such as when facilitating partner-specific requests or handling data
            governed by a separate controller&apos;s legal basis) — the Company acts as a data
            processor. In such cases, the relevant controller bears primary responsibility for the
            lawfulness of processing, and data subject requests relating to that processing should
            be directed to that controller in the first instance.
          </p>

          <h2>Personal Data We Process</h2>
          <p>We process the following categories of personal data:</p>

          <h3>Information You Provide</h3>
          <p>We may collect information that you voluntarily provide to us, including:</p>
          <List items={[
            'Full name',
            'Email address',
            'Phone number',
            'Company name',
            'Job title',
            'Billing information',
            'Information submitted through contact forms',
            'Customer support requests',
            'Any other information you choose to provide',
          ]} />

          <h3>Information Collected Automatically</h3>
          <p>When you use the Website, we may automatically collect:</p>
          <List items={[
            'IP address',
            'Browser type and version',
            'Device information',
            'Operating system',
            'Date and time of access',
            'Referring website',
            'Usage data and Website interaction information',
            'Cookie identifiers',
          ]} />

          <h2>Age Restrictions</h2>
          <p>Our Website and services are not intended for individuals under the age of 18.</p>
          <p>
            If we become aware that personal data has been collected from a child without
            appropriate legal consent, we will take reasonable steps to delete such information.
          </p>

          <h2>Cookies</h2>
          <p>
            We use cookies and similar technologies to improve Website functionality and user
            experience. Cookies may be used for:
          </p>
          <List items={[
            'Essential Website functionality',
            'Security purposes',
            'Remembering user preferences',
            'Analytics and performance monitoring',
            'Marketing and advertising (where applicable)',
          ]} />
          <p>
            You may control cookies through your browser settings. Disabling certain cookies may
            affect Website functionality.
          </p>
          <p>
            Where required by law, we will request your consent before placing non-essential
            cookies.
          </p>

          <h2>How We Use Your Information</h2>
          <p>We may process personal data for the following purposes:</p>
          <List items={[
            'Providing and maintaining the Website',
            'Creating and managing user accounts',
            'Delivering requested services',
            'Processing transactions',
            'Customer support',
            'Improving Website performance and functionality',
            'Analytics and business intelligence',
            'Fraud prevention and security monitoring',
            'Sending service communications',
            'Marketing communications (where legally permitted)',
            'Compliance with legal obligations',
            'Enforcement of contractual rights',
          ]} />
          <p>
            If we intend to process personal data for a purpose materially different from the
            original purpose of collection, we will provide additional notice where required by
            law.
          </p>

          <h2>Legal Basis for Processing (EEA / UK)</h2>
          <p>
            Where the GDPR or similar laws apply, we process personal data on one or more of the
            following legal bases:
          </p>
          <List items={[
            'Performance of a contract',
            'Compliance with legal obligations',
            'Legitimate interests',
            'Consent',
            'Protection of vital interests',
          ]} />

          <h2>Sharing of Information</h2>
          <p>We may share personal data with:</p>

          <h3>Service Providers</h3>
          <p>Third-party vendors assisting with:</p>
          <List items={[
            'Hosting',
            'Cloud services',
            'Analytics',
            'Customer support',
            'Payment processing',
            'Marketing services',
          ]} />
          <p>These providers are contractually required to protect personal data.</p>

          <h3>Corporate Transactions</h3>
          <p>Personal data may be transferred in connection with:</p>
          <List items={[
            'Mergers',
            'Acquisitions',
            'Investments',
            'Reorganizations',
            'Asset sales',
          ]} />

          <h3>Legal Requirements</h3>
          <p>We may disclose personal data:</p>
          <List items={[
            'To comply with applicable laws',
            'In response to lawful requests by authorities',
            'To protect our legal rights',
            'To prevent fraud or illegal activity',
          ]} />
          <p>We do not sell personal data unless expressly stated in this Privacy Policy.</p>

          <h2>International Data Transfers</h2>
          <p>
            Personal data may be transferred to and processed in countries outside your country
            of residence. Where required, we implement appropriate safeguards, including:
          </p>
          <List items={[
            'Standard Contractual Clauses (SCCs)',
            'Adequacy decisions',
            'Data Processing Agreements',
            'Other legally recognized transfer mechanisms',
          ]} />

          <h2>Data Security</h2>
          <p>
            We maintain reasonable administrative, technical, and organizational measures designed
            to protect personal data, including:
          </p>
          <List items={[
            'Access controls',
            'Encryption',
            'Secure storage systems',
            'Monitoring and logging',
            'Employee confidentiality obligations',
            'Security assessments',
          ]} />
          <p>However, no transmission or storage system can be guaranteed to be 100% secure.</p>

          <h2>Data Retention</h2>
          <p>We retain personal data only for as long as necessary to:</p>
          <List items={[
            'Provide services',
            'Fulfill contractual obligations',
            'Comply with legal requirements',
            'Resolve disputes',
            'Enforce agreements',
          ]} />
          <p>
            Retention periods may vary depending on the type of information and applicable legal
            requirements.
          </p>

          <h2>Your Privacy Rights</h2>
          <p>Subject to applicable law, you may have the right to:</p>
          <List items={[
            'Access your personal data',
            'Correct inaccurate information',
            'Request deletion',
            'Restrict processing',
            'Object to processing',
            'Withdraw consent',
            'Request data portability',
            'Lodge a complaint with a supervisory authority',
          ]} />
          <p>To exercise these rights, contact: <Mail /></p>

          <h2>California Privacy Rights (CCPA/CPRA)</h2>
          <p>California residents may have the right to:</p>
          <List items={[
            'Know what personal information is collected',
            'Access specific personal information',
            'Request deletion',
            'Correct inaccurate information',
            'Limit certain uses of sensitive personal information',
            'Opt out of the sale or sharing of personal information (if applicable)',
            'Receive equal service regardless of privacy choices',
          ]} />
          <p>Requests may be submitted to: <Mail /></p>
          <p>We do not sell personal information unless expressly disclosed in this Privacy Policy.</p>

          <h2>Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time.</p>
          <p>
            Any changes will be posted on this page with an updated effective date. Where required
            by law, we will provide additional notice regarding material changes.
          </p>
          <p>
            Continued use of the Website following publication of changes constitutes acceptance
            of the updated Privacy Policy.
          </p>

          <h2>Contact Information</h2>
          <p>
            If you have any questions regarding this Privacy Policy or our data processing
            practices, please contact us:
          </p>
          <Address />
        </section>
      </main>
    </>
  );
}
