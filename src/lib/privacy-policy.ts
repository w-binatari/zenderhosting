/**
 * Zender Finance Ltd Privacy Policy, transcribed from the Legal & Compliance
 * PDF (effective 20 November 2026). Change wording only with Legal's sign-off.
 * The PDF's §11 drafting note ("Before publication, any specific statement…
 * must be confirmed with the Technology team") is an internal instruction and
 * is deliberately not published.
 */

export const PRIVACY_POLICY_EFFECTIVE = "20 November 2026";
export const PRIVACY_POLICY_UPDATED = "20 November 2026";
export const PRIVACY_EMAIL = "legal@zenderfinance.com";

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type PolicySection = { id: string; title: string; blocks: PolicyBlock[] };

const p = (text: string): PolicyBlock => ({ type: "p", text });
const h3 = (text: string): PolicyBlock => ({ type: "h3", text });

export const PRIVACY_POLICY: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction and scope",
    blocks: [
      p("Zender Finance Ltd (“Zender”, “we”, “us” or “our”) provides cross-border payment, foreign exchange and treasury-related support, and other services made available through its website, onboarding platform and authorised channels (together, the “Services”), subject to applicable law and the roles of its financial institution and payment partners."),
      p("We respect the privacy of individuals who interact with us, including customers, prospective customers, representatives of corporate clients, payment senders and beneficiaries, website visitors, applicants and service-provider contacts (“you” or “your”). This Privacy Policy explains how we collect, use, disclose, retain, protect and transfer personal data, and how you may exercise your privacy rights."),
      p("This Policy applies to our website at https://www.zenderfinance.com, our customer onboarding portal and our other official communication and service channels. Where a third-party financial institution independently determines how it processes your data, its privacy notice may also apply. This Policy does not itself authorise a transaction or replace the terms of the relevant financial service."),
    ],
  },
  {
    id: "who-we-are",
    title: "Who we are and how to contact us",
    blocks: [
      p("Zender Finance Ltd is the entity responsible for the personal data it collects and determines how to process in connection with its own Services. In particular arrangements, Zender may process information on behalf of a separate data controller, or share responsibility with an independently regulated institution; such roles should be assessed by reference to the actual arrangement."),
      p("Zender Finance Ltd, Lagos, Nigeria. Website: https://www.zenderfinance.com. General email: hello@zenderfinance.com. Privacy enquiries: legal@zenderfinance.com."),
      p("We encourage customers to use only communication channels officially published by Zender and to avoid sending sensitive identity documents through unverified contacts."),
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    blocks: [
      p("We may collect different information depending on the Service you request, your relationship with Zender and the requirements of a relevant financial institution or authorised service provider."),
      h3("Identity and contact information"),
      p("Names, date of birth, nationality, occupation, postal and residential addresses, telephone numbers, email addresses, photographs, identification documents and identification numbers (including NIN or BVN only where relevant and lawfully required or permitted)."),
      h3("Business and KYC/KYB information"),
      p("Company name, incorporation and tax details, registered and operating address, ownership and control information, directors, shareholders, beneficial owners, authorised representatives, licences, business activities and supporting documents. Where such documents identify individuals, the information is personal data."),
      h3("Financial, payment and compliance information"),
      p("Bank-account and beneficiary details, payment references, currencies, amounts, payment instructions, invoices, source-of-funds and source-of-wealth documentation, transaction histories, screening and verification results, requests for clarification, complaints and related correspondence."),
      h3("Technical and usage information"),
      p("IP address, device and browser type, operating system, login and security events, date and time of access, pages visited, session information and cookies or similar technologies, to the extent that such information is actually collected by the website or onboarding portal."),
      h3("Employment and communications information"),
      p("Recruitment and professional details supplied by applicants, correspondence with our staff and contractors, and telephone, electronic or written customer-service records. CCTV information may be collected at premises where cameras are installed and appropriate notices are given."),
      p("Please do not provide personal information that is not relevant to your request unless we specifically ask for it through a secure authorised channel."),
    ],
  },
  {
    id: "sources",
    title: "Sources of information",
    blocks: [
      p("We obtain personal data directly from you through online or physical forms, onboarding documents, transactions, enquiries and communications. We may also obtain information from a company you represent, an authorised intermediary, the sender or beneficiary of a payment, or a person lawfully acting for you."),
      p("Where relevant, we may obtain information from banks and settlement institutions, payment processors, verification vendors, corporate registries and other lawful public records, sanctions or politically exposed persons databases, adverse-media sources and fraud prevention providers."),
      p("We will provide notices required for information obtained indirectly, subject to lawful exceptions, and will assess the accuracy and relevance of such information."),
    ],
  },
  {
    id: "how-we-use",
    title: "How we use your personal data",
    blocks: [
      p("We use personal data to establish and administer customer relationships; assess onboarding applications; verify the identity and authority of individuals and businesses; receive and coordinate transactions; communicate with counterparties; provide payment and foreign exchange support; send transaction updates; and respond to enquiries and complaints."),
      p("We may also use data to conduct appropriate customer due diligence, beneficial ownership checks, sanctions and politically exposed person screening, fraud prevention and transaction risk reviews; to meet applicable legal and regulatory obligations; maintain records; protect information systems; and establish, exercise or defend legal claims."),
      p("We may analyse website and service performance, improve our processes and send optional promotional communications where a valid lawful basis exists. Where possible, analytical information will be aggregated or anonymised. We will seek your permission before publishing identifiable testimonials."),
    ],
  },
  {
    id: "lawful-bases",
    title: "Lawful bases for processing",
    blocks: [
      p("We process personal data only where a lawful basis exists under the Nigeria Data Protection Act 2023 (“NDPA”) and other applicable data protection laws. The appropriate basis depends on the specific processing activity and may include:"),
      h3("Contractual necessity"),
      p("Processing reasonably necessary to take steps at your request before a contract or to provide a contracted Service, such as administering an account or coordinating a payment request."),
      h3("Legal obligation"),
      p("Processing necessary to meet obligations that actually apply to Zender, including legally required record-keeping, anti-financial-crime measures and responses to competent authorities."),
      h3("Legitimate interests"),
      p("Processing necessary for appropriate fraud detection, information security, service improvement, business administration or legal-risk management, after assessing individuals’ rights and interests."),
      h3("Consent"),
      p("Processing based on freely given, informed, specific and unambiguous consent where required, such as particular optional marketing activities, optional cookies or other processing requiring consent."),
      p("Consent is not our default basis for all KYC or payment processing. Simply viewing or acknowledging this Policy does not amount to consent for every activity described. Where consent is relied on, you may withdraw it without affecting processing already lawfully carried out."),
    ],
  },
  {
    id: "kyc-screening",
    title: "KYC/KYB, financial crime and sanctions screening",
    blocks: [
      p("Depending on the Services requested and the obligations of Zender or its authorised partners, we may verify identification documents and corporate records; identify beneficial owners and authorised representatives; evaluate the purpose of a business relationship or transaction; and review source-of-funds information."),
      p("We may check information against applicable sanctions, politically exposed persons, fraud and other lawful risk-information sources; request further documents; review unusual transaction activity; and disclose relevant information to an authorised financial institution or competent authority when legally required or permitted."),
      p("Compliance-related information may be retained after an account is closed where law requires. Certain investigations or disclosures may be confidential, and we may be legally restricted from giving information about them."),
    ],
  },
  {
    id: "sharing",
    title: "Sharing and disclosure of personal data",
    blocks: [
      p("We do not sell personal data to third parties for their independent marketing purposes. We share only information reasonably necessary for a legitimate and lawful purpose, including with:"),
      {
        type: "ul",
        items: [
          "Banks, licensed payment institutions, remittance operators, correspondent or beneficiary banks, settlement networks and other entities involved in a requested transaction;",
          "Identity verification, screening, fraud prevention and business-information service providers;",
          "Cloud-hosting, information technology, security, customer-support and communication providers acting under appropriate arrangements;",
          "Auditors, legal advisers, consultants and other professional service providers bound by applicable confidentiality duties;",
          "Our affiliates or a lawful successor to the business, subject to applicable restrictions and safeguards; and",
          "Regulators, courts, law-enforcement agencies and other competent authorities where disclosure is required or permitted by law.",
        ],
      },
      p("Some financial institutions and other recipients may act as independent data controllers and have their own legal and compliance duties. Where a third party processes data on our instructions, we seek appropriate contractual protections, including instructions, confidentiality, security and limits on further use."),
    ],
  },
  {
    id: "international-transfers",
    title: "International transfers of personal data",
    blocks: [
      p("As Zender supports cross-border services, information concerning customers, senders, beneficiaries and transactions may need to be accessed or transferred outside Nigeria, including to counterparties and processors in payment-originating, intermediary and destination jurisdictions."),
      p("International transfers will be assessed against the NDPA and applicable cross-border transfer requirements. Where appropriate, we will rely on a recognised lawful transfer basis and implement proportionate organisational, contractual and technical safeguards, taking account of the destination, recipient and nature of the information."),
      p("The fact that an international payment is requested does not by itself remove applicable data protection safeguards. Details of significant processing locations and transfer arrangements can be requested from our privacy contact, subject to applicable confidentiality and security restrictions."),
    ],
  },
  {
    id: "retention",
    title: "Data retention",
    blocks: [
      p("We retain personal data only for as long as reasonably necessary for the purpose of collection, subject to specific legal and regulatory retention duties, outstanding transactions, complaints, investigations, litigation holds and legitimate legal claims."),
      p("KYC/KYB records, transaction records and compliance information may need to be retained after the customer relationship ends under laws applying to the relevant activity or partner. The applicable periods are determined by a documented retention schedule, rather than a single period for all categories of information."),
      p("At the end of the applicable retention period, personal data will be securely deleted, anonymised or otherwise disposed of using appropriate processes. A request for erasure may be limited where continued retention is legally required."),
    ],
  },
  {
    id: "security",
    title: "Data security and storage",
    blocks: [
      p("We seek to implement technical and organisational measures proportionate to the sensitivity of personal information and the risks associated with our Services. Such measures may include controlled staff access, secure account authentication, protected transmission and storage, logging, vendor due diligence, incident procedures and confidentiality commitments, depending on the systems actually in use."),
      p("No method of electronic communication or storage is entirely risk free. Customers should keep their credentials confidential, confirm that they are using official Zender channels and report suspected unauthorised access promptly."),
    ],
  },
  {
    id: "breaches",
    title: "Personal data breaches",
    blocks: [
      p("Where we become aware of a suspected personal data breach, we will take appropriate steps to contain it, assess its impact, investigate the circumstances and mitigate risks to affected individuals."),
      p("Where the legal threshold for notification is met, we will notify the Nigeria Data Protection Commission and/or affected individuals in accordance with applicable statutory requirements. We will document material incidents and take corrective measures where appropriate."),
    ],
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    blocks: [
      p("Cookies and similar technologies may be used to support login sessions, security, website functions, user preferences, analytics and other purposes described in the separate Cookie Policy at https://www.zenderfinance.com/cookies."),
      p("Strictly necessary technologies may operate without optional consent where legally permitted. Non-essential cookies requiring consent will be used only after appropriate consent is obtained, and users will be offered the relevant controls."),
      p("The public website and customer onboarding portal may use different technologies. Our cookie disclosures and choices should accurately reflect the tools actually deployed on both."),
    ],
  },
  {
    id: "third-parties",
    title: "Third-party websites and communications",
    blocks: [
      p("Our Website may link to third-party websites and services that maintain separate privacy practices. We encourage you to review their notices. A link does not necessarily mean Zender endorses a third party."),
      p("Customers should verify the authenticity of payment instructions and messages received by email, telephone, WhatsApp or social platforms. Do not disclose account passwords or one-time security codes through unauthorised channels."),
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    blocks: [
      p("Subject to the conditions, qualifications and exemptions under applicable law, you may be entitled to request access to personal data held about you; correction of inaccurate or incomplete information; erasure; restriction of processing; data portability; and information concerning how data is processed."),
      p("You may object to certain processing, withdraw consent where consent is the lawful basis, and exercise applicable rights concerning decisions based solely on automated processing that produce legal or similarly significant effects."),
      p("To make a request, contact legal@zenderfinance.com. We may seek reasonable identity verification before releasing information. We will respond within the time prescribed by applicable law, and explain any lawful limitation on the request. Where records must be kept for financial crime or other legal purposes, deletion may not be immediately available."),
    ],
  },
  {
    id: "consent-marketing",
    title: "Consent, preferences and marketing",
    blocks: [
      p("We will make this Policy accessible at relevant points of data collection. Where processing requires consent, we will use an appropriate affirmative method, with a separate choice where necessary, and keep records of consent as required."),
      p("You may opt out of optional marketing using an unsubscribe mechanism or by contacting us. Even if you opt out, we may still send necessary transaction confirmations, service notices, security communications and legally required messages."),
      p("Withdrawing consent does not affect processing already lawfully carried out and does not prevent processing supported by another valid lawful basis."),
    ],
  },
  {
    id: "automated-checks",
    title: "Automated checks and profiling",
    blocks: [
      p("Identity, sanctions and fraud checks may involve automated tools supplied by Zender or its partners. Whether a decision is made solely through automated processing, what its effects are and the safeguards available will depend on the systems and process actually deployed."),
      p("Where applicable law gives you rights relating to decisions based solely on automated processing, we will provide the required information and mechanisms to exercise those rights. We will not describe routine risk screening as a fully automated decision unless that accurately reflects the underlying process."),
    ],
  },
  {
    id: "children",
    title: "Children and minors",
    blocks: [
      p("Our Services are intended for adults aged 18 or older and lawful representatives of business customers. They are not directed at children. If we learn that a minor’s data has been collected without a lawful basis, we will take appropriate action in accordance with applicable law, including deletion where appropriate."),
    ],
  },
  {
    id: "complaints",
    title: "Privacy complaints and regulatory escalation",
    blocks: [
      p("You may raise concerns about the collection, use, sharing or safeguarding of personal data through our designated privacy contact at legal@zenderfinance.com. Please explain your concern and include sufficient information for us to investigate, without sending unnecessary sensitive data through insecure channels."),
      p("We will review the matter and respond as required by applicable law. You may also contact the Nigeria Data Protection Commission through its official website at https://ndpc.gov.ng if you consider that your rights have been infringed."),
    ],
  },
  {
    id: "changes",
    title: "Changes to this Policy",
    blocks: [
      p("We may update this Policy to reflect changes in our Services, processing operations, technologies and legal obligations. The latest version will identify its effective or last-updated date and will be published on our Website."),
      p("Where changes materially affect individuals or require fresh consent, we will give an appropriate notice and obtain such consent where required. Continued use of the Services will not be treated as a substitute for consent where the law requires a distinct affirmative choice."),
    ],
  },
  {
    id: "contact",
    title: "Contact information",
    blocks: [
      p("Zender Finance Ltd, Lagos, Nigeria. Website: https://www.zenderfinance.com. General email: hello@zenderfinance.com. Privacy enquiries: legal@zenderfinance.com."),
    ],
  },
];
