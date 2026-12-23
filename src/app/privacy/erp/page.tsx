import Footer from "@/components/layout/Footer";

export default function ERPPrivacyPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* Navbar Gradient Offset - matches the existing privacy policy pages */}
      <div className="h-60 bg-gradient-to-b from-[#4a9eb3] via-[#4a9eb3]/10 to-white" />

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <h1 className="text-5xl font-bold text-slate-900">Ribionic ERP Privacy Policy</h1>

        <p className="mt-4 text-slate-500">Last Updated: 23 December 2026</p>

        <div className="mt-12 space-y-10">
          <p>
            This Privacy Policy explains how Ribionic Solutions Private Limited ("Ribionic", "we", "us" or "our") collects, uses, stores, shares, protects and retains personal information in connection with Ribionic ERP. It also describes how responsibilities are divided between Ribionic and customer organisations. This Policy should be read with the applicable subscription terms and any customer data processing agreement.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">1. Introduction and Scope</h2>

          <p>
            Ribionic ERP is a cloud-hosted, multi-tenant Software-as-a-Service (SaaS) enterprise application made available through annual subscription bundles. The initial modules are Project Management, Workstream Management and Timesheet Management. These support requirements and release planning, Agile and Gantt-based scheduling, workstream and task coordination, time recording, reporting and project closure. 
            </p>
            <p>This Policy applies to direct registrants, subscribing organisations, authorised employees and users, administrators, visitors using related account or support functions, and information processed through the available services. Planned modules, including Human Resources, Finance, Resolv Service Management, Sales/CRM, Expense Management, Supply Chain, Procurement, Marketing and Rentals, are not represented as currently available. Relevant notices will be updated as features are introduced.</p> 
            <p>Accessing the service acknowledges availability of this Policy; it does not replace any consent required by applicable law. Where specific consent is required, it will be sought separately.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">2. Data Protection Roles and Responsibilities</h2>

          <h3 className="text-xl font-semibold text-slate-800 mt-6">2.1 Ribionic-managed information</h3>

          <p>
            For registration, account authentication, subscriptions, licensing, billing, customer support, service security and legal compliance, Ribionic generally determines the purposes and means of processing and ordinarily acts as a Data Fiduciary under applicable Indian data protection law.
          </p>

          <h3 className="text-xl font-semibold text-slate-800 mt-6">2.2 Customer-managed information</h3>

          <p>
            Customer organisations determine the business purposes for which they onboard personnel and enter project, workstream, timesheet and other organisational information. For personal data processed on a customer’s documented instructions to deliver the service, the customer ordinarily acts as Data Fiduciary and Ribionic generally acts as Data Processor. Roles depend on the actual activity and applicable law, not labels alone. Customers are responsible for lawful collection, notices or permissions where applicable, accuracy of submitted information, authorised use and management of user access. Ribionic remains responsible for obligations applicable to its own processing and services.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">3. Categories of Information Collected</h2>

          <h3 className="text-xl font-semibold text-slate-800 mt-6">3.1 Registration and account information</h3>

          <ul className="list-disc pl-6 space-y-1 text-slate-700">
            <li>Name, business email address, telephone number, organisation name, designation and business role.</li>
            <li>Country, state, postal or billing address, GSTIN or other applicable tax identifiers.</li>
            <li>Account identifiers, verification records, login and account activity information.</li>
          </ul>

          <h3 className="text-xl font-semibold text-slate-800 mt-6">3.2 Subscription and billing information</h3>

          <ul className="list-disc pl-6 space-y-1 text-slate-700">
            <li>Plan and module entitlements, licence quantities and assignments, activation, start, expiry, renewal and cancellation records.</li>
            <li>Invoices, billing details, payment status, transaction references, refund and reconciliation records.</li>
          </ul>

          <h3 className="text-xl font-semibold text-slate-800 mt-6">3.3 Technical and security information</h3>

          <ul className="list-disc pl-6 space-y-1 text-slate-700">
            <li>IP address, browser, operating system and device information where available.</li>
            <li>Authentication, session and token-related information; access, authorisation, diagnostic, application, security and audit logs.</li>
          </ul>

          <h3 className="text-xl font-semibold text-slate-800 mt-6">3.4 Customer-managed organisational information</h3>

          <ul className="list-disc pl-6 space-y-1 text-slate-700">
            <li>Employee and authorised-user names, business contact details, identifiers, departments, designations, reporting relationships, assignments, roles and permissions.</li>
            <li>Project names, objectives, requirements, specifications, plans, milestones, dependencies, risks, issues, backlogs, epics, stories, sprints, releases, outcomes and closure records.</li>
            <li>Workstream names, owners, tasks, priorities, progress, comments, collaboration records, review details, attachments and reports.</li>
            <li>Timesheet dates, hours, task references, descriptions, planned and actual effort, submissions, reviews, approvals and resource reports.</li>
            <li>Other information, including personal information, that customers choose to enter into permitted fields or upload as documents. The categories processed depend on features used and information supplied. Customers should avoid uploading information unnecessary for their intended business purposes.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900">4. Purposes of Processing</h2>

          <p>
            Ribionic uses information as appropriate to register and verify accounts; authenticate sessions; manage tenants, users, licences and permissions; deliver project, workstream and timesheet functions; store authorised documents; generate reports; administer subscriptions and payments; provide service communications and support; diagnose problems; maintain service performance and security; prevent misuse and fraud; and meet applicable legal requirements.
            </p>
             <p>Customer-managed content is processed to provide the subscribed services and on applicable customer instructions, except where another legal obligation or lawful basis applies. Ribionic does not independently make employment decisions from customer timesheets.</p>
          

          <h2 className="text-2xl font-bold text-slate-900">5. Customer Data Ownership and Confidentiality</h2>

          <p>
            Customer organisations retain ownership and control of their submitted or generated business records, project documentation, workstreams, timesheets, employee records and other organisational content, subject to law and contract. Hosting or processing that content does not transfer its ownership to Ribionic. </p>
            <p>Ribionic separately maintains its own registration, subscription, billing, security and operational records for legitimate service purposes. Ribionic does not sell personal information or customer business content, and does not use confidential customer content for unrelated commercial purposes without appropriate authorisation or another lawful basis. Access by authorised personnel and service providers is limited to legitimate service, support, security and legal purposes under applicable controls and confidentiality obligations.</p>
            <p> Ribionic does not use confidential customer-submitted content to train general-purpose artificial intelligence models without appropriate customer authorisation. Any future AI functionality involving customer content will require appropriate disclosures and controls.</p>
         

          <h2 className="text-2xl font-bold text-slate-900">6. Multi-Tenant Architecture and Access Isolation</h2>

          <p>
            Ribionic ERP uses logically separated customer tenant environments within a shared cloud-hosted application. Tenant-aware authentication, authorisation and role-based controls are designed to restrict access according to organisational membership, user permissions and authorised activities. Document and attachment access is subject to applicable access controls.</p> <p> Customer content is not made available to unrelated tenants merely because they share infrastructure. These measures are designed to prevent unauthorised cross-tenant access, but no technology can guarantee absolute security. Authorised Ribionic personnel or providers may access relevant information when necessary for legitimate operational, support, security or legal purposes.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">7. Authentication, Security and Customer Responsibilities</h2>

          <p>
            Depending on the deployed functionality, access mechanisms may include identity and email verification, OTP verification where enabled, JWT-based authentication, session identifiers, organisation-scoped permissions and security logging. Ribionic maintains reasonable administrative, technical and organisational safeguards appropriate to information under its control, which may include protected communications, access restrictions, monitoring, backups, security maintenance and encryption where implemented.</p>
            <p> Customers must manage onboarding, roles, permissions and removal of access; review administrator privileges; ensure lawful use; and protect credentials. Users should keep credentials confidential and promptly report suspected compromise. No electronic system is completely secure.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">8. Subscription, Billing and Payment Information</h2>

          <p>
            Annual subscription bundles provide access to selected modules and licence allocations according to applicable terms. Payments are handled by authorised third-party payment providers. Ribionic may keep invoice and order references, transaction identifiers, payment status, refunds, renewals and subscription history for administration, reconciliation and compliance.</p>
            <p> Ribionic does not intentionally collect or store complete payment card numbers, CVV numbers, UPI PINs or online banking passwords. Payment credentials entered into third-party payment interfaces are processed according to the relevant provider’s terms and security practices.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">9. Information Sharing and Service Providers</h2>

          <p>
            Ribionic may disclose information to authorised providers as necessary for hosting, database and document storage, backups, payments, email and OTP delivery, technical monitoring, support and security. Providers should be subject to appropriate contractual, confidentiality, access and security requirements. Ribionic may disclose information when required by applicable law, valid legal process or lawful governmental request.</p>
            <p> Customer administrators and other authorised customer users may access information within their tenant according to configured permissions. Ribionic does not sell customer data to third parties.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">10. Cloud Hosting and International Processing</h2>

          <p>
            The service uses cloud infrastructure and technology providers for application hosting, databases, documents, communications, backups and associated operations. Information may be stored, transmitted or accessed from different jurisdictions depending on actual provider and support arrangements. International processing will be handled subject to applicable Indian data protection requirements and other relevant restrictions.</p>
            <p> Ribionic will provide more specific hosting-region or transfer information where contractually agreed or legally required. A hosting location should not be inferred to be a guarantee that no remote access or ancillary processing occurs elsewhere.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">11. Data Retention, Backups and Deletion</h2>

          <p>
            Ribionic retains personal information and customer-managed content for as long as reasonably necessary for active services, documented customer instructions, security, legitimate operations, contractual obligations and applicable law. Retention may differ for account records, project documents, timesheets, support records, invoices and logs.</p>
            <p> Verified deletion requests will be assessed according to the requestor’s authority, whether the information is Ribionic-managed or customer-managed, applicable contract terms and legal requirements. Where deletion is appropriate, Ribionic will delete or otherwise handle the information under its documented procedures.</p>
            <p> Backup copies may remain until they expire under applicable backup-retention procedures. During that period they remain subject to appropriate access restrictions and controls. Tax, accounting, security, fraud- prevention, dispute or legally required records may be retained for the applicable period, with use restricted to necessary purposes.</p>
            <p> Specific export windows, post-termination retention periods and backup deletion schedules are governed by applicable subscription terms and documented procedures. Customers should review those terms before closure; this Policy does not promise an unspecified grace period or immediate deletion of all backups.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">12. Subscription Expiry and Account Closure</h2>

          <p>
            Expiry, cancellation or non-renewal may restrict access to modules and stored records according to the subscription terms. Customer organisations may request closure or export or deletion of eligible data through an authorised administrator, subject to verification, contractual terms, available export functionality and legal obligations.</p>
            <p> Closure can affect access to employee records, projects, requirements, plans, workstreams, tasks, sprints, timesheets, attachments, releases and historical reports. Customers should arrange any permitted retrieval before the applicable access period ends. Closure does not necessarily result in immediate deletion of every associated record.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">13. Privacy Rights, Consent and Grievances</h2>

          <p>
            Subject to applicable law and commencement provisions, individuals may have rights to information about processing, correction, completion, updating, erasure, withdrawal of consent, grievance redressal, nomination and other statutory remedies. Requests may be sent to support@ribionic.com with enough detail to verify identity or authority.</p>
            <p> Ribionic handles requests concerning information it manages directly, such as registration and subscription information. For employee or project information controlled by a customer organisation, individuals should ordinarily contact that organisation; Ribionic will provide reasonable assistance as applicable. Where processing depends on consent, withdrawal may affect dependent services and does not undo lawful prior processing or processing otherwise permitted by law.</p>
            <p> Ribionic will address verified requests and grievances in accordance with applicable legal timeframes and requirements. Individuals may pursue remedies through competent authorities where available under applicable law.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">14. Security Incidents and Personal Data Breaches</h2>

          <p>
            Ribionic maintains procedures intended to identify, assess, contain, investigate, document and remediate security incidents. Responses may include access restriction, system recovery, investigation and corrective measures. Where an incident affects customer-managed information, Ribionic will notify or assist the relevant customer in accordance with applicable law and contractual arrangements.</p>
            <p> Where Ribionic has direct notification obligations, it will notify affected individuals and competent authorities within applicable legal timeframes. Customers should promptly report suspected unauthorised access involving their accounts. Applicable cyber-incident reporting obligations are managed through Ribionic’s internal incident-response procedures.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">15. Cookies and Similar Technologies</h2>

          <p>
            The application may use cookies, authentication tokens, session identifiers and comparable technologies needed for sign-in, authorisation, security, functionality and diagnostics. Browser controls may allow users to restrict cookies, although disabling essential session technologies can prevent normal use. If non-essential analytics or marketing technologies are introduced, Ribionic will provide applicable disclosures and choices.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">16. Children’s Privacy</h2>

          <p>
            Ribionic ERP is intended for business and professional use and is not intended for independent use by persons under 18. Ribionic does not knowingly solicit personal information directly from children in circumstances prohibited by law. If relevant information is identified without required authority or lawful basis, Ribionic will take appropriate action under applicable law.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">17. Future Modules and Policy Updates</h2>

          <p>
            Future modules may introduce additional categories of information or processing purposes. Ribionic may revise this Policy to reflect new functionality, service providers, security arrangements, subscriptions or legal requirements. Updated versions will be made available through the ERP application and/or Ribionic’s official website, with an updated revision date. Where legally required, Ribionic will provide additional notice or obtain appropriate consent before material processing changes.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">18. Contact and Applicable Law</h2>

          <p>Ribionic Solutions Private Limited </p>
            <p>Registered Office: E-111, Sector 21, Noida - 201301, Uttar Pradesh </p>
           <p>India Privacy and support email: support@ribionic.com </p>
           <p>Corporate website: https://www.ribionic.com </p>
           <p>ERP application: https://erp.ribionic.com </p>
           <p> Ribionic is committed to handling personal information in accordance with applicable Indian law, including
the Digital Personal Data Protection Act, 2023 and Digital Personal Data Protection Rules, 2025 as their respective provisions come into force, together with other applicable legal requirements. Nothing in this
Policy excludes rights or duties that cannot lawfully be excluded.</p>
<p>
This Policy describes privacy practices and does not override mandatory law or applicable negotiated data
processing commitments.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
