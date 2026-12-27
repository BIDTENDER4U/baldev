import type { RouteMetadata } from './seoData';
import { CANONICAL_BASE } from './seoData';
import { CITIES_DATA, STATES_DATA } from './locationData';

export interface SeoLandingFaq {
  question: string;
  answer: string;
}

export interface SeoLandingPage extends RouteMetadata {
  kind: 'city-service' | 'national-keyword' | 'directory' | 'keyword-category';
  breadcrumbItems: Array<{ name: string; path: string }>;
  serviceName: string;
}

export interface CityServiceDefinition {
  slug: string;
  name: string;
  shortName: string;
  intro: string;
  scope: string[];
  referenceService: string;
}

export const CITY_SERVICES: CityServiceDefinition[] = [
  {
    slug: 'tender-bidding-consultancy',
    name: 'Tender Bidding Consultancy',
    shortName: 'Tender Bidding Consultancy',
    intro: 'Tender-specific consultancy to understand bid conditions, assess documents and prepare a compliant submission. The bidder remains responsible for eligibility, pricing and final decisions.',
    scope: ['Review tender scope, timelines and submission conditions', 'Map stated eligibility criteria to bidder-provided credentials', 'Prepare a tender-specific document and upload checklist'],
    referenceService: 'tender-bidding-consultancy',
  },
  {
    slug: 'gem-consultancy',
    name: 'GeM Consultancy',
    shortName: 'GeM Consultancy',
    intro: 'Process guidance for businesses using the Government e-Marketplace, based on their seller profile, product or service and selected bid.',
    scope: ['Review seller profile and relevant GeM process requirements', 'Organise product, service and bid documentation', 'Guide portal steps using the applicable GeM requirements'],
    referenceService: 'gem-tender-consultancy',
  },
  {
    slug: 'gem-registration',
    name: 'GeM Seller Registration',
    shortName: 'GeM Registration',
    intro: 'Guidance to organise business information and supporting documents for GeM seller onboarding. Registration approval is determined by the portal.',
    scope: ['Review the entity information required for onboarding', 'Prepare a seller-registration document checklist', 'Guide profile completion and portal follow-up steps'],
    referenceService: 'gem-seller-registration',
  },
  {
    slug: 'gem-oem-code-consultancy',
    name: 'GeM OEM Code Consultancy',
    shortName: 'GeM OEM Code Consultancy',
    intro: 'Consultancy to understand GeM OEM, brand and product-category documentation requirements for the relevant business and catalogue.',
    scope: ['Review the requested OEM or brand process and category', 'Organise evidence and authorisation documents for review', 'Guide the applicable portal workflow without promising approval'],
    referenceService: 'gem-oem-code',
  },
  {
    slug: 'msme-registration-consultancy',
    name: 'MSME / Udyam Registration Consultancy',
    shortName: 'MSME Registration',
    intro: 'Guidance on Udyam registration information and supporting records. Eligibility and registration outcomes depend on current official criteria.',
    scope: ['Review business information needed for the application', 'Prepare a checklist of supporting records and details', 'Guide application and correction steps through the official process'],
    referenceService: 'msme-udyam',
  },
  {
    slug: 'iso-certification-consultancy',
    name: 'ISO Certification Consultancy',
    shortName: 'ISO Certification Consultancy',
    intro: 'Consultancy and coordination for organisations considering an ISO management-system standard relevant to their activity and scope.',
    scope: ['Discuss business activity and proposed certification scope', 'Coordinate documentation and management-system readiness', 'Support audit preparation and certification-process communication'],
    referenceService: 'iso-certification',
  },
  {
    slug: 'oem-authorization-consultancy',
    name: 'OEM Authorization Consultancy',
    shortName: 'OEM Authorization',
    intro: 'Guidance for businesses preparing OEM authorisation and supporting product or brand documentation for a tender or portal process.',
    scope: ['Review the tender or portal authorisation requirement', 'Identify supporting brand, product and entity evidence', 'Coordinate document preparation for the applicable process'],
    referenceService: 'oem-authorization',
  },
  {
    slug: 'dsc-tender-support',
    name: 'DSC Support for Tender Bidding',
    shortName: 'DSC Tender Support',
    intro: 'Digital-signature readiness guidance for tender portals, including requirement checks, token setup and bidder-side submission preparation.',
    scope: ['Check the portal’s stated signature and DSC requirements', 'Guide token, driver and account-mapping readiness', 'Support a bidder-led test-signing and submission checklist'],
    referenceService: 'dsc-support',
  },
  {
    slug: 'tender-document-review',
    name: 'Tender Document Review',
    shortName: 'Tender Document Review',
    intro: 'A structured review of tender documents to help a business understand stated conditions, required evidence and submission steps before deciding whether to bid.',
    scope: ['Summarise scope, dates and document-specific submission rules', 'Identify stated eligibility and qualification conditions', 'Prepare a requirements checklist for the bidder to verify'],
    referenceService: 'tender-document-review',
  },
  {
    slug: 'government-tender-bid-submission-support',
    name: 'Government Tender Bid Submission Support',
    shortName: 'Government Bid Submission',
    intro: 'Guidance through the document preparation and portal submission steps for a specific government procurement bid.',
    scope: ['Organise files against the tender’s cover and format rules', 'Review portal-specific upload and signing requirements', 'Guide final bidder-side checks before submission'],
    referenceService: 'online-bid-submission',
  },
];

interface KeywordCluster {
  slug: string;
  name: string;
  summary: string;
  topics: string[];
  referenceService: string;
}

const KEYWORD_CLUSTERS: KeywordCluster[] = [
  { slug: 'tender-bidding', name: 'Tender Bidding Consultancy', summary: 'Tender-specific review, document preparation and submission guidance for businesses considering public procurement opportunities.', referenceService: 'tender-bidding-consultancy', topics: ['pre-bid requirement review', 'technical bid document checklist', 'financial bid format review', 'eligibility evidence mapping', 'experience credential preparation', 'turnover document checklist', 'tender annexure preparation', 'bid submission readiness review', 'single-cover bid preparation', 'two-cover bid documentation', 'tender declaration preparation', 'pre-submission compliance review', 'bid clarification document support', 'tender timeline and milestone checklist', 'bidder document naming and organisation', 'government procurement bid preparation', 'contractor tender participation guidance', 'supplier tender participation guidance', 'tender response coordination', 'post-submission acknowledgement checklist'] },
  { slug: 'government-tender', name: 'Government Tender Consultancy', summary: 'Independent consultancy for interpreting government tender documents and preparing bidder-supplied information for the stated process.', referenceService: 'non-gem-tender-consultancy', topics: ['central procurement tender review', 'state procurement tender review', 'public-sector tender document checklist', 'department tender eligibility review', 'government RFP compliance checklist', 'government NIT document review', 'procurement notice requirement summary', 'government contract qualification documents', 'government tender submission planning', 'department-wise bid document preparation', 'government tender annexure guidance', 'public procurement declaration review', 'government tender portal readiness', 'contractor qualification document checklist', 'supplier qualification document checklist', 'government tender response review', 'government procurement compliance support', 'tender condition clarification preparation', 'government bid upload preparation', 'government tender process guidance'] },
  { slug: 'gem-consultancy', name: 'GeM Consultancy', summary: 'Process and documentation consultancy for sellers participating in GeM registration, cataloguing and bid workflows.', referenceService: 'gem-tender-consultancy', topics: ['GeM seller profile document review', 'GeM bid document checklist', 'GeM service bid preparation', 'GeM product bid preparation', 'GeM seller profile information guidance', 'GeM account onboarding checklist', 'GeM category requirement review', 'GeM bid eligibility document review', 'GeM portal submission preparation', 'GeM catalogue information checklist', 'GeM seller document organisation', 'GeM bid response preparation', 'GeM clarification response support', 'GeM account detail correction guidance', 'GeM service provider onboarding guidance', 'GeM seller compliance review', 'GeM portal workflow guidance', 'GeM bid requirement mapping', 'GeM purchase preference document review', 'GeM seller process consultation'] },
  { slug: 'gem-seller-registration', name: 'GeM Seller Registration', summary: 'Guidance for preparing seller details and supporting information for the applicable GeM onboarding workflow.', referenceService: 'gem-seller-registration', topics: ['GeM seller onboarding document checklist', 'GeM proprietorship registration information', 'GeM partnership firm registration information', 'GeM company seller onboarding information', 'GeM LLP seller onboarding information', 'GeM primary seller profile preparation', 'GeM secondary user role setup guidance', 'GeM business detail verification checklist', 'GeM bank detail preparation guidance', 'GeM GST profile information checklist', 'GeM PAN detail documentation guidance', 'GeM seller profile correction support', 'GeM seller onboarding process checklist', 'GeM account access and role guidance', 'GeM seller registration readiness review', 'GeM seller document organisation', 'GeM profile information update guidance', 'GeM onboarding follow-up checklist', 'GeM seller account compliance review', 'GeM registration process consultation'] },
  { slug: 'gem-oem-authorization', name: 'GeM OEM Authorization', summary: 'Documentation and process guidance for OEMs reviewing GeM brand, catalogue and authorisation requirements.', referenceService: 'gem-oem-code', topics: ['GeM OEM brand approval document checklist', 'GeM OEM authorisation evidence preparation', 'GeM brand ownership record review', 'GeM OEM category applicability review', 'GeM OEM catalogue readiness checklist', 'GeM manufacturer profile document preparation', 'GeM OEM product evidence checklist', 'GeM OEM process requirement mapping', 'GeM brand authorisation letter preparation', 'GeM OEM supporting declaration review', 'GeM OEM application information checklist', 'GeM OEM catalogue document organisation', 'GeM OEM process correction guidance', 'GeM OEM profile update checklist', 'GeM OEM brand and category review', 'GeM OEM bid authorisation document review', 'GeM OEM seller role guidance', 'GeM OEM application readiness review', 'GeM OEM evidence coordination', 'GeM OEM process consultation'] },
  { slug: 'gem-oem-code', name: 'GeM OEM Code Consultancy', summary: 'Guidance for understanding OEM-code and product-category documentation requests within the relevant GeM process.', referenceService: 'gem-oem-code', topics: ['GeM OEM code requirement review', 'GeM OEM code document checklist', 'GeM OEM code category mapping guidance', 'GeM OEM code product evidence review', 'GeM OEM code application preparation', 'GeM OEM code brand record checklist', 'GeM OEM code authorisation letter guidance', 'GeM OEM code catalogue linkage review', 'GeM OEM code manufacturer information checklist', 'GeM OEM code portal workflow preparation', 'GeM OEM code correction document guidance', 'GeM OEM code application status follow-up checklist', 'GeM OEM code supporting declaration review', 'GeM OEM code product-category evidence checklist', 'GeM OEM code profile update guidance', 'GeM OEM code bid documentation review', 'GeM OEM code registration readiness', 'GeM OEM code process document organisation', 'GeM OEM code seller applicability review', 'GeM OEM code consultancy support'] },
  { slug: 'msme-udyam', name: 'MSME / Udyam Consultancy', summary: 'Guidance for Udyam information, supporting records and tender-specific review of MSME-related documents.', referenceService: 'msme-udyam', topics: ['Udyam registration information checklist', 'Udyam application document preparation', 'Udyam business activity detail review', 'Udyam enterprise classification guidance', 'Udyam application correction checklist', 'Udyam certificate detail verification', 'Udyam business information update guidance', 'MSME tender document checklist', 'MSME bid eligibility document review', 'MSME tender declaration preparation', 'MSME EMD condition document review', 'MSME purchase preference evidence checklist', 'MSME tender exemption applicability review', 'MSME enterprise record organisation', 'Udyam registration readiness review', 'MSME tender credential mapping', 'MSME supporting document checklist', 'Udyam process guidance for businesses', 'MSME procurement compliance review', 'Udyam documentation consultancy'] },
  { slug: 'iso-general', name: 'ISO Certification Consultancy', summary: 'Management-system scope, documentation and readiness coordination for organisations considering ISO certification.', referenceService: 'iso-certification', topics: ['ISO standard applicability discussion', 'ISO certification scope preparation', 'ISO management-system document checklist', 'ISO implementation readiness review', 'ISO internal audit preparation guidance', 'ISO management review record checklist', 'ISO certification audit readiness', 'ISO process documentation coordination', 'ISO organisation context review', 'ISO scope and activity mapping', 'ISO certification process coordination', 'ISO nonconformity response preparation', 'ISO corrective action document guidance', 'ISO management-system evidence checklist', 'ISO supplier audit documentation guidance', 'ISO certification renewal preparation', 'ISO integrated management system planning', 'ISO organisation record checklist', 'ISO tender qualification document review', 'ISO consultancy process guidance'] },
  { slug: 'iso-9001', name: 'ISO 9001 Quality Management', summary: 'Quality-management-system readiness guidance based on the organisation’s activities and proposed scope.', referenceService: 'iso-9001', topics: ['ISO 9001 quality policy documentation', 'ISO 9001 process mapping preparation', 'ISO 9001 quality objective records', 'ISO 9001 internal audit checklist', 'ISO 9001 management review preparation', 'ISO 9001 nonconformity records guidance', 'ISO 9001 corrective action evidence', 'ISO 9001 customer feedback process review', 'ISO 9001 supplier evaluation records', 'ISO 9001 operational control documentation', 'ISO 9001 quality risk review', 'ISO 9001 scope statement preparation', 'ISO 9001 audit evidence organisation', 'ISO 9001 implementation readiness review', 'ISO 9001 tender qualification documentation', 'ISO 9001 process performance records', 'ISO 9001 document control checklist', 'ISO 9001 certification audit preparation', 'ISO 9001 quality system gap review', 'ISO 9001 consultancy support'] },
  { slug: 'iso-14001', name: 'ISO 14001 Environmental Management', summary: 'Environmental-management-system preparation and documentation coordination for the applicable organisation scope.', referenceService: 'iso-14001', topics: ['ISO 14001 environmental aspects register', 'ISO 14001 compliance obligation checklist', 'ISO 14001 environmental objective records', 'ISO 14001 operational control documentation', 'ISO 14001 emergency preparedness records', 'ISO 14001 internal audit preparation', 'ISO 14001 management review documentation', 'ISO 14001 environmental policy preparation', 'ISO 14001 environmental risk review', 'ISO 14001 monitoring record checklist', 'ISO 14001 contractor control documentation', 'ISO 14001 waste management process records', 'ISO 14001 scope and site review', 'ISO 14001 audit evidence organisation', 'ISO 14001 implementation readiness review', 'ISO 14001 tender qualification documentation', 'ISO 14001 corrective action guidance', 'ISO 14001 environmental performance records', 'ISO 14001 certification audit preparation', 'ISO 14001 consultancy support'] },
  { slug: 'iso-45001', name: 'ISO 45001 Occupational Health and Safety', summary: 'Occupational health and safety management-system readiness guidance aligned to an organisation’s stated activities.', referenceService: 'iso-45001', topics: ['ISO 45001 hazard identification records', 'ISO 45001 risk assessment documentation', 'ISO 45001 worker consultation records', 'ISO 45001 occupational health policy preparation', 'ISO 45001 legal requirement checklist', 'ISO 45001 emergency response documentation', 'ISO 45001 incident investigation records', 'ISO 45001 internal audit preparation', 'ISO 45001 management review records', 'ISO 45001 contractor safety documentation', 'ISO 45001 operational control checklist', 'ISO 45001 safety objective records', 'ISO 45001 corrective action evidence', 'ISO 45001 audit evidence organisation', 'ISO 45001 implementation readiness review', 'ISO 45001 tender qualification documentation', 'ISO 45001 scope and site review', 'ISO 45001 worker training record checklist', 'ISO 45001 certification audit preparation', 'ISO 45001 consultancy support'] },
  { slug: 'iso-27001', name: 'ISO/IEC 27001 Information Security', summary: 'Information-security management-system scope and readiness coordination for an organisation’s selected services and assets.', referenceService: 'iso-27001', topics: ['ISO 27001 information security scope review', 'ISO 27001 risk assessment documentation', 'ISO 27001 asset inventory preparation', 'ISO 27001 Statement of Applicability guidance', 'ISO 27001 access control evidence checklist', 'ISO 27001 information security policy records', 'ISO 27001 incident response documentation', 'ISO 27001 supplier security review records', 'ISO 27001 business continuity interface review', 'ISO 27001 internal audit preparation', 'ISO 27001 management review checklist', 'ISO 27001 corrective action evidence', 'ISO 27001 control evidence organisation', 'ISO 27001 implementation readiness review', 'ISO 27001 tender security qualification documents', 'ISO 27001 data handling process review', 'ISO 27001 risk treatment plan guidance', 'ISO 27001 audit evidence checklist', 'ISO 27001 certification audit preparation', 'ISO 27001 consultancy support'] },
  { slug: 'iso-22000', name: 'ISO 22000 Food Safety Management', summary: 'Food-safety management-system documentation and audit-readiness guidance for relevant food-chain activities.', referenceService: 'iso-22000', topics: ['ISO 22000 food safety policy records', 'ISO 22000 hazard analysis documentation', 'ISO 22000 prerequisite programme checklist', 'ISO 22000 traceability record preparation', 'ISO 22000 food safety team documentation', 'ISO 22000 supplier approval evidence', 'ISO 22000 emergency response records', 'ISO 22000 food safety objective checklist', 'ISO 22000 internal audit preparation', 'ISO 22000 management review documentation', 'ISO 22000 corrective action records', 'ISO 22000 product withdrawal process review', 'ISO 22000 food safety scope preparation', 'ISO 22000 audit evidence organisation', 'ISO 22000 implementation readiness review', 'ISO 22000 food tender qualification documents', 'ISO 22000 monitoring record checklist', 'ISO 22000 food safety documentation review', 'ISO 22000 certification audit preparation', 'ISO 22000 consultancy support'] },
  { slug: 'iso-13485', name: 'ISO 13485 Medical Device Quality Management', summary: 'Quality-management-system readiness guidance for organisations whose defined scope involves medical devices.', referenceService: 'iso-13485', topics: ['ISO 13485 medical device scope review', 'ISO 13485 quality manual preparation', 'ISO 13485 design control record checklist', 'ISO 13485 supplier control documentation', 'ISO 13485 traceability record preparation', 'ISO 13485 risk management interface review', 'ISO 13485 complaint handling records', 'ISO 13485 regulatory file coordination', 'ISO 13485 production control documentation', 'ISO 13485 internal audit preparation', 'ISO 13485 management review records', 'ISO 13485 corrective action documentation', 'ISO 13485 medical device record checklist', 'ISO 13485 audit evidence organisation', 'ISO 13485 implementation readiness review', 'ISO 13485 tender qualification documentation', 'ISO 13485 validation record guidance', 'ISO 13485 nonconformity process review', 'ISO 13485 certification audit preparation', 'ISO 13485 consultancy support'] },
  { slug: 'iso-50001', name: 'ISO 50001 Energy Management', summary: 'Energy-management-system documentation and readiness coordination for an organisation’s selected scope.', referenceService: 'iso-50001', topics: ['ISO 50001 energy review preparation', 'ISO 50001 energy baseline documentation', 'ISO 50001 energy performance indicator records', 'ISO 50001 significant energy use review', 'ISO 50001 energy objective checklist', 'ISO 50001 energy data collection records', 'ISO 50001 operational control documentation', 'ISO 50001 energy procurement process review', 'ISO 50001 monitoring and measurement records', 'ISO 50001 internal audit preparation', 'ISO 50001 management review documentation', 'ISO 50001 corrective action records', 'ISO 50001 energy policy preparation', 'ISO 50001 audit evidence organisation', 'ISO 50001 implementation readiness review', 'ISO 50001 tender qualification documentation', 'ISO 50001 energy performance review', 'ISO 50001 scope and boundary preparation', 'ISO 50001 certification audit preparation', 'ISO 50001 consultancy support'] },
  { slug: 'iso-37001', name: 'ISO 37001 Anti-Bribery Management', summary: 'Anti-bribery management-system scope, documentation and readiness support for an organisation.', referenceService: 'iso-37001', topics: ['ISO 37001 anti-bribery policy preparation', 'ISO 37001 bribery risk assessment records', 'ISO 37001 due diligence process checklist', 'ISO 37001 gifts and hospitality controls', 'ISO 37001 business associate review records', 'ISO 37001 financial control documentation', 'ISO 37001 reporting process preparation', 'ISO 37001 investigation procedure review', 'ISO 37001 compliance function records', 'ISO 37001 internal audit preparation', 'ISO 37001 management review checklist', 'ISO 37001 corrective action evidence', 'ISO 37001 training record preparation', 'ISO 37001 audit evidence organisation', 'ISO 37001 implementation readiness review', 'ISO 37001 tender integrity documentation', 'ISO 37001 anti-bribery control review', 'ISO 37001 scope and risk mapping', 'ISO 37001 certification audit preparation', 'ISO 37001 consultancy support'] },
  { slug: 'iso-22301', name: 'ISO 22301 Business Continuity', summary: 'Business continuity management-system documentation and readiness guidance for an organisation’s chosen scope.', referenceService: 'iso-22301', topics: ['ISO 22301 business impact analysis preparation', 'ISO 22301 continuity strategy documentation', 'ISO 22301 recovery objective review', 'ISO 22301 business continuity plan checklist', 'ISO 22301 crisis communication preparation', 'ISO 22301 exercise programme records', 'ISO 22301 disruption risk assessment', 'ISO 22301 continuity team role documentation', 'ISO 22301 supplier continuity review', 'ISO 22301 internal audit preparation', 'ISO 22301 management review records', 'ISO 22301 corrective action guidance', 'ISO 22301 continuity policy preparation', 'ISO 22301 audit evidence organisation', 'ISO 22301 implementation readiness review', 'ISO 22301 tender continuity documentation', 'ISO 22301 incident response process review', 'ISO 22301 scope and impact mapping', 'ISO 22301 certification audit preparation', 'ISO 22301 consultancy support'] },
  { slug: 'iso-21001', name: 'ISO 21001 Educational Organisation Management', summary: 'Management-system readiness guidance for educational organisations defining a relevant ISO 21001 scope.', referenceService: 'iso-21001', topics: ['ISO 21001 educational organisation scope review', 'ISO 21001 learner needs documentation', 'ISO 21001 educational policy preparation', 'ISO 21001 curriculum process checklist', 'ISO 21001 accessibility and inclusion records', 'ISO 21001 learner feedback process review', 'ISO 21001 educational service monitoring', 'ISO 21001 stakeholder requirement checklist', 'ISO 21001 educational objective records', 'ISO 21001 internal audit preparation', 'ISO 21001 management review documentation', 'ISO 21001 corrective action evidence', 'ISO 21001 learning support records', 'ISO 21001 audit evidence organisation', 'ISO 21001 implementation readiness review', 'ISO 21001 education tender qualification documents', 'ISO 21001 learner satisfaction records', 'ISO 21001 educational process mapping', 'ISO 21001 certification audit preparation', 'ISO 21001 consultancy support'] },
  { slug: 'iso-20000-1', name: 'ISO/IEC 20000-1 IT Service Management', summary: 'IT service-management-system scope and documentation coordination for relevant service providers.', referenceService: 'iso-20000-1', topics: ['ISO 20000-1 service management scope review', 'ISO 20000-1 service catalogue preparation', 'ISO 20000-1 service level record checklist', 'ISO 20000-1 incident management documentation', 'ISO 20000-1 change management process review', 'ISO 20000-1 configuration record preparation', 'ISO 20000-1 supplier service evidence', 'ISO 20000-1 service continuity planning', 'ISO 20000-1 service request workflow review', 'ISO 20000-1 internal audit preparation', 'ISO 20000-1 management review records', 'ISO 20000-1 corrective action documentation', 'ISO 20000-1 service reporting checklist', 'ISO 20000-1 audit evidence organisation', 'ISO 20000-1 implementation readiness review', 'ISO 20000-1 IT services tender documents', 'ISO 20000-1 service improvement records', 'ISO 20000-1 service desk process review', 'ISO 20000-1 certification audit preparation', 'ISO 20000-1 consultancy support'] },
  { slug: 'iso-42001', name: 'ISO/IEC 42001 AI Management System', summary: 'AI management-system scope and readiness coordination for organisations evaluating the standard’s applicability.', referenceService: 'iso-42001', topics: ['ISO 42001 AI management scope review', 'ISO 42001 AI policy documentation', 'ISO 42001 AI risk assessment preparation', 'ISO 42001 AI system inventory checklist', 'ISO 42001 impact assessment records', 'ISO 42001 AI lifecycle control documentation', 'ISO 42001 data governance evidence', 'ISO 42001 AI supplier review checklist', 'ISO 42001 responsible AI objective records', 'ISO 42001 internal audit preparation', 'ISO 42001 management review documentation', 'ISO 42001 corrective action guidance', 'ISO 42001 AI use case register preparation', 'ISO 42001 audit evidence organisation', 'ISO 42001 implementation readiness review', 'ISO 42001 AI procurement qualification documents', 'ISO 42001 AI system monitoring records', 'ISO 42001 AI governance process mapping', 'ISO 42001 certification audit preparation', 'ISO 42001 consultancy support'] },
  { slug: 'tender-document-preparation', name: 'Tender Document Preparation', summary: 'Assistance organising bidder-provided records and tender-specific forms in line with stated submission instructions.', referenceService: 'bid-documentation', topics: ['technical bid annexure preparation', 'tender declaration and undertaking checklist', 'bidder credential document organisation', 'tender form completion guidance', 'supporting evidence file checklist', 'tender document version control', 'prequalification document arrangement', 'past performance record preparation', 'financial credential document checklist', 'tender response file naming guidance', 'tender submission folder organisation', 'bid document completeness review', 'tender-specific affidavit coordination', 'bidder profile document preparation', 'tender document upload preparation', 'technical response evidence mapping', 'tender compliance matrix preparation', 'bid document final review checklist', 'procurement form and annexure guidance', 'tender documentation consultancy'] },
  { slug: 'eligibility-compliance', name: 'Tender Eligibility and Compliance', summary: 'A consultancy review comparing bidder-provided credentials with the conditions written in a specific tender.', referenceService: 'eligibility-compliance', topics: ['tender financial eligibility review', 'tender experience criteria evidence mapping', 'technical qualification checklist', 'bidder registration requirement review', 'tender certification condition checklist', 'similar work credential review', 'turnover and net worth evidence checklist', 'tender disqualification condition review', 'consortium and joint venture condition review', 'tender compliance matrix preparation', 'qualification document gap identification', 'statutory record requirement review', 'eligibility clarification preparation', 'bidder credential comparison checklist', 'technical responsiveness review', 'tender condition evidence mapping', 'prequalification criteria document review', 'tender submission compliance checklist', 'bidder eligibility document organisation', 'tender compliance consultancy'] },
  { slug: 'bid-submission', name: 'Online Bid Submission Support', summary: 'Portal and document preparation guidance for the bidder-led electronic tender submission process.', referenceService: 'online-bid-submission', topics: ['online tender portal readiness checklist', 'digital file format and upload preparation', 'tender portal account access guidance', 'bid cover upload sequence review', 'DSC mapping readiness for tender portal', 'technical document upload checklist', 'financial cover submission preparation', 'bid submission acknowledgement review', 'portal validation error troubleshooting guidance', 'pre-deadline submission checklist', 'e-procurement bidder profile preparation', 'tender document size and naming checklist', 'online bid signing process guidance', 'portal-specific bid workflow review', 'submission confirmation record checklist', 'tender response upload preparation', 'electronic bid document completeness review', 'bid submission process coordination', 'portal account readiness for contractors', 'online tender submission consultancy'] },
  { slug: 'emd-exemption', name: 'EMD and Bid Security Consultancy', summary: 'Tender-specific review of bid-security conditions and supporting records; applicability depends on the tender and governing rules.', referenceService: 'tender-bidding-consultancy', topics: ['EMD clause review for a tender', 'bid security document checklist', 'EMD exemption condition review', 'bid securing declaration preparation guidance', 'MSME bid security evidence checklist', 'startup bid security condition review', 'tender-specific EMD document mapping', 'bid security validity and format review', 'EMD submission instruction checklist', 'bid security declaration document review', 'tender EMD clarification preparation', 'exemption evidence organisation', 'bid security eligibility assessment', 'EMD condition compliance checklist', 'tender fee and bid security clause review', 'bid security supporting record checklist', 'EMD exemption applicability guidance', 'bid security upload preparation', 'tender security instrument format review', 'EMD consultancy for procurement bids'] },
  { slug: 'class-3-dsc', name: 'Class 3 DSC Tender Support', summary: 'Digital-signature requirement and readiness guidance based on the selected procurement portal and tender instructions.', referenceService: 'dsc-support', topics: ['Class 3 DSC tender requirement review', 'DSC token setup for e-procurement', 'DSC portal mapping readiness checklist', 'digital signature renewal preparation guidance', 'DSC signer and user role review', 'DSC driver installation readiness checklist', 'tender portal signing compatibility review', 'DSC document signing preparation', 'digital signature validity checklist for bids', 'Class 3 DSC bidder account guidance', 'DSC registration document checklist', 'token access troubleshooting preparation', 'DSC tender submission readiness review', 'digital certificate detail verification guidance', 'portal-specific DSC process checklist', 'DSC configuration for GeM bidding', 'DSC configuration for government tenders', 'bid signing process document checklist', 'DSC requirement and certificate coordination', 'digital signature consultancy for tender bids'] },
  { slug: 'vendor-registration', name: 'Government Vendor Registration', summary: 'Documentation and process guidance for vendor onboarding requirements published by procurement portals or authorities.', referenceService: 'gem-seller-registration', topics: ['government vendor onboarding document checklist', 'public-sector supplier registration guidance', 'state e-procurement vendor profile preparation', 'central procurement vendor information checklist', 'PSU vendor registration document review', 'vendor category and product information guidance', 'supplier bank and tax record checklist', 'vendor profile update document preparation', 'contractor enlistment requirement review', 'procurement portal account readiness', 'vendor registration credential organisation', 'supplier qualification record checklist', 'buyer-specific vendor document preparation', 'vendor registration application readiness', 'supplier compliance record review', 'vendor onboarding follow-up checklist', 'government supplier profile correction guidance', 'vendor declaration preparation for procurement', 'portal-based supplier registration review', 'government vendor consultancy support'] },
  { slug: 'make-in-india', name: 'Make in India Documentation Support', summary: 'Guidance organising origin and local-content information against the specific procurement notice and applicable policy requirements.', referenceService: 'tender-document-review', topics: ['local content declaration preparation guidance', 'Make in India tender clause review', 'country of origin record checklist', 'local supplier category evidence review', 'procurement preference document mapping', 'local content calculation record organisation', 'manufacturer origin document checklist', 'tender declaration format review for local content', 'Make in India bidder eligibility review', 'domestic value addition evidence checklist', 'procurement policy condition review', 'local-content supporting record preparation', 'tender preference claim document review', 'origin declaration compliance checklist', 'Make in India bid documentation preparation', 'supplier declaration and undertaking guidance', 'local-content clarification response preparation', 'procurement preference applicability review', 'tender-specific origin evidence organisation', 'Make in India consultancy for tender documents'] },
  { slug: 'oem-authorization', name: 'OEM Authorization Consultancy', summary: 'Guidance coordinating manufacturer authorisation evidence and tender-specific forms without implying an authority-issued approval.', referenceService: 'oem-authorization', topics: ['OEM authorisation letter document checklist', 'manufacturer authorisation form review', 'reseller authorisation evidence preparation', 'OEM brand and product evidence checklist', 'tender-specific MAF requirement review', 'OEM declaration format preparation', 'manufacturer relationship document organisation', 'OEM authorisation validity checklist', 'product-category authorisation mapping', 'OEM supporting certificate review', 'authorisation letter signer detail checklist', 'OEM bid document completeness review', 'manufacturer consent evidence preparation', 'OEM authorisation clause interpretation', 'reseller tender document checklist', 'OEM authorisation clarification preparation', 'brand ownership evidence organisation', 'tender MAF upload checklist', 'OEM requirement and supporting record review', 'OEM consultancy for procurement participation'] },
  { slug: 'gem-catalogue', name: 'GeM Product and Service Catalogue', summary: 'Guidance organising accurate product or service information and supporting evidence for the applicable GeM catalogue workflow.', referenceService: 'gem-product-catalogue', topics: ['GeM product listing information checklist', 'GeM service catalogue preparation guidance', 'GeM product specification evidence review', 'GeM catalogue document organisation', 'GeM category selection requirement review', 'GeM HSN and product detail coordination', 'GeM service offering profile checklist', 'GeM catalogue correction preparation', 'GeM product image and specification checklist', 'GeM manufacturer catalogue evidence review', 'GeM catalogue update process guidance', 'GeM product listing compliance review', 'GeM service listing document checklist', 'GeM catalogue onboarding readiness', 'GeM product data organisation for sellers', 'GeM catalogue validation requirement review', 'GeM product category evidence checklist', 'GeM catalogue bid-readiness review', 'GeM catalogue information correction guidance', 'GeM product listing consultancy support'] },
  { slug: 'post-bid-clarification', name: 'Tender Clarification and Post-Bid Support', summary: 'Document and response coordination for clarification requests, subject to the portal’s instructions and bidder approval.', referenceService: 'tender-bidding-consultancy', topics: ['tender clarification response document checklist', 'post-bid query requirement review', 'procurement clarification deadline checklist', 'bidder response evidence organisation', 'technical clarification preparation guidance', 'supporting certificate clarification review', 'tender deviation explanation document guidance', 'bid submission acknowledgement follow-up', 'portal clarification upload preparation', 'tender query response completeness review', 'additional document request checklist', 'post-bid representation document coordination', 'bidder clarification response format review', 'procurement correspondence record organisation', 'tender clarification compliance checklist', 'post-submission document request preparation', 'clarification evidence mapping to tender clauses', 'bid response revision instruction review', 'tender query and response tracking checklist', 'post-bid consultancy for tender participants'] },
];

const slugify = (value: string): string =>
  value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const fitDescription = (value: string): string => {
  const normalized = value.replace(/\s+/g, ' ').trim();
  if (normalized.length <= 160) return normalized;
  return `${normalized.slice(0, 157).replace(/\s+\S*$/, '')}...`;
};

const stateSlugFor = (stateName: string): string => {
  const state = STATES_DATA.find((item) => item.name.toLowerCase() === stateName.toLowerCase());
  return state?.id || slugify(stateName);
};

const canonicalFor = (path: string): string => `${CANONICAL_BASE}${path}`;

const buildPage = (input: Omit<SeoLandingPage, 'canonical' | 'ogTitle' | 'ogDescription' | 'pageType'>): SeoLandingPage => ({
  ...input,
  faqSchemaJson: input.faqItems?.length
    ? JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: input.faqItems.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      })
    : undefined,
  canonical: canonicalFor(input.path),
  ogTitle: input.title,
  ogDescription: input.description,
  pageType: 'service',
});

export function getCityServiceLandingPages(cityId?: string): SeoLandingPage[] {
  const pages: SeoLandingPage[] = [];
  const invalidRecords: string[] = [];

  for (const city of CITIES_DATA) {
    if (cityId && city?.id !== cityId) continue;
    if (!city || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(city.id) || !city.name || !city.state) {
      invalidRecords.push(JSON.stringify(city));
      continue;
    }
    const stateSlug = stateSlugFor(city.state);
    for (const service of CITY_SERVICES) {
      const path = `/locations/${stateSlug}/${city.id}/${service.slug}`;
      const stateBreadcrumbPath = STATES_DATA.some((state) => state.id === stateSlug)
        ? `/locations/${stateSlug}`
        : '/locations';
      const question = `What does ${service.shortName.toLowerCase()} in ${city.name} cover?`;
      const description = fitDescription(`${service.shortName} in ${city.name}, ${city.state}: ${service.scope[0]}. Requirements depend on the tender and portal.`);
      pages.push(buildPage({
        path,
        title: `${service.shortName} in ${city.name}, ${city.state} | BidTender4U`,
        description,
        keywords: `${service.shortName.toLowerCase()} ${city.name}, ${service.shortName.toLowerCase()} ${city.state}`,
        breadcrumbTitle: `${service.shortName} in ${city.name}`,
        h1: `${service.name} in ${city.name}, ${city.state}`,
        lead: `${service.intro} This page covers consultancy for businesses based in or working from ${city.name}, ${city.state}.`,
        keyPoints: [
          ...service.scope,
          `Location context: ${city.name}, ${city.state}${city.district ? ` (${city.district} district)` : ''}.`,
          `Relevant procurement context supplied for this city: ${city.portal}.`,
          `Local procurement authorities listed for ${city.name}: ${city.keyAuthorities.slice(0, 3).join(', ')}.`,
          `Business and procurement sectors listed for ${city.name}: ${city.topSectors.slice(0, 3).join(', ')}.`,
          'Requirements and eligibility are determined by the applicable authority and tender; no outcome is guaranteed.',
        ],
        relatedLinks: [
          { label: `${city.name} location overview`, path: `/locations/${city.id}`, desc: `Location information and consultancy context for ${city.name}.` },
          { label: `${service.shortName} service overview`, path: `/services/${service.referenceService}`, desc: `Learn about the related ${service.shortName.toLowerCase()} service.` },
          ...CITY_SERVICES.filter((other) => other.slug !== service.slug).slice(0, 2).map((other) => ({
            label: `${other.shortName} in ${city.name}`,
            path: `/locations/${stateSlug}/${city.id}/${other.slug}`,
            desc: `${other.shortName} consultancy information for ${city.name}.`,
          })),
          { label: 'Free tender summary tool', path: '/free-tender-summary', desc: 'Organise key details from a tender document for your review.' },
          { label: 'Contact BidTender4U', path: '/contact-us', desc: 'Discuss the documents and process relevant to your requirement.' },
        ],
        faqItems: [
          { question, answer: `${service.intro} The scope is discussed against the specific requirement in ${city.name}, ${city.state}; portal decisions remain with the relevant authority.` },
          { question: `Does ${service.shortName.toLowerCase()} in ${city.name} guarantee tender or registration approval?`, answer: 'No. BidTender4U provides consultancy and document-process guidance. Eligibility, acceptance, registration and award decisions are made by the relevant portal or authority.' },
        ],
        kind: 'city-service',
        breadcrumbItems: [
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations' },
          { name: city.state, path: stateBreadcrumbPath },
          { name: city.name, path: `/locations/${city.id}` },
          { name: service.shortName, path },
        ],
        serviceName: service.name,
      }));
    }
  }

  if (invalidRecords.length > 0) {
    console.error(`[SEO routes] Found ${invalidRecords.length} invalid city records:`, invalidRecords);
    throw new Error(`[SEO routes] Correct ${invalidRecords.length} invalid city records before generating landing pages.`);
  }
  const expectedCityCount = CITIES_DATA.filter((city) => city && city.id && city.name && city.state && (!cityId || city.id === cityId)).length;
  if (pages.length !== expectedCityCount * CITY_SERVICES.length) {
    throw new Error('[SEO routes] City-service route generation did not include every valid city/service combination.');
  }
  return pages;
}

export interface SeoKeywordCategory {
  slug: string;
  name: string;
  summary: string;
  referenceService: string;
  pagePaths: string[];
}

export function getSeoKeywordCategories(): SeoKeywordCategory[] {
  return KEYWORD_CLUSTERS.map((cluster) => ({
    slug: cluster.slug,
    name: cluster.name,
    summary: cluster.summary,
    referenceService: cluster.referenceService,
    pagePaths: cluster.topics.map((topic) => `/keywords/${slugify(`${cluster.slug}-${topic}`)}`),
  }));
}

export function getNationalKeywordLandingPages(keywordSlug?: string): SeoLandingPage[] {
  const pages: SeoLandingPage[] = [];
  for (const cluster of KEYWORD_CLUSTERS) {
    for (const topic of cluster.topics) {
      const slug = slugify(`${cluster.slug}-${topic}`);
      if (keywordSlug && keywordSlug !== slug) continue;
      const path = `/keywords/${slug}`;
      const formattedTopic = topic.replace(/\b\w/g, (letter) => letter.toUpperCase());
      const title = `${cluster.name}: ${formattedTopic} | BidTender4U`;
      const question = `What does ${topic.toLowerCase()} involve?`;
      pages.push(buildPage({
        path,
        title,
        description: fitDescription(`${topic}. ${cluster.summary} Requirements depend on the selected tender and applicable rules.`),
        keywords: `${topic}, ${cluster.name.toLowerCase()}, tender consultancy India`,
        breadcrumbTitle: formattedTopic,
        h1: `${cluster.name}: ${formattedTopic}`,
        lead: cluster.summary,
        keyPoints: [
          `Scope: ${topic}.`,
          'Review the actual tender, portal instructions and applicable current requirements before acting.',
          'Consultancy may include document checklists, process guidance and coordination based on information supplied by the business.',
          'The bidder or organisation remains responsible for the accuracy of its records and all final submissions.',
        ],
        relatedLinks: [
          { label: `${cluster.name} service overview`, path: `/services/${cluster.referenceService}`, desc: `Learn about ${cluster.name.toLowerCase()} consultancy.` },
          { label: 'Browse national keyword topics', path: `/keywords/category/${cluster.slug}`, desc: `Explore related ${cluster.name.toLowerCase()} guidance.` },
          ...(['tender-bidding', 'government-tender', 'gem-consultancy', 'tender-document-preparation', 'eligibility-compliance', 'bid-submission', 'emd-exemption', 'post-bid-clarification'].includes(cluster.slug)
            ? [{ label: 'Free tender summary tool', path: '/free-tender-summary', desc: 'Organise key details from a tender document for your review.' }]
            : []),
          { label: 'Tender consultancy by location', path: '/locations', desc: 'Browse existing city and state location information.' },
          { label: 'Contact BidTender4U', path: '/contact-us', desc: 'Discuss the documents and process relevant to your requirement.' },
        ],
        faqItems: [
          { question, answer: `${cluster.summary} The applicable checklist and work depend on the facts, source documents and requirements for the selected process.` },
          { question: 'Does BidTender4U guarantee approval, eligibility or a tender award?', answer: 'No. BidTender4U provides independent consultancy and process guidance. Decisions are made by the relevant portal, certifying body, buyer or authority.' },
        ],
        kind: 'national-keyword',
        breadcrumbItems: [
          { name: 'Home', path: '/' },
          { name: 'National consultancy topics', path: '/keywords' },
          { name: cluster.name, path: `/keywords/category/${cluster.slug}` },
          { name: title.replace(' | BidTender4U', ''), path },
        ],
        serviceName: cluster.name,
      }));
    }
  }
  return pages;
}

export function getKeywordDirectoryPages(): SeoLandingPage[] {
  const categories = getSeoKeywordCategories();

  const rootPath = '/keywords';
  const root: SeoLandingPage = buildPage({
    path: rootPath,
    title: 'Tender Consultancy and Procurement Support Topics | BidTender4U',
    description: 'Browse national consultancy topics for tender bidding, GeM, ISO, MSME/Udyam, bid documentation, eligibility review and submission support.',
    keywords: 'tender consultancy topics, GeM support, ISO consultancy, MSME Udyam, bid documentation',
    breadcrumbTitle: 'National consultancy topics',
    h1: 'Tender Consultancy and Procurement Support Topics',
    lead: 'Explore focused guidance about consultancy processes and documentation for public procurement, GeM, management systems and business registrations.',
    keyPoints: ['Each topic explains a consultancy process, not live tender listings.', 'Requirements depend on the selected portal, tender, standard and organisation.', 'Choose a subject area to view its focused guidance pages.'],
    relatedLinks: categories.map((category) => ({
      label: category.name,
      path: `/keywords/category/${category.slug}`,
      desc: category.summary,
    })).concat([
      { label: 'Tender consultancy services', path: '/services', desc: 'Browse the existing consultancy service pages.' },
      { label: 'City and state location hub', path: '/locations', desc: 'Explore consultancy information for existing locations.' },
    ]),
    faqItems: [
      { question: 'Does this directory provide live tender listings?', answer: 'No. It organises BidTender4U consultancy topics and process guidance; it is not a live tender listing or tender-information service.' },
      { question: 'Are registration, eligibility or tender outcomes guaranteed?', answer: 'No. Decisions are made by the applicable portal, buyer, certification body or authority based on its current requirements.' },
    ],
    kind: 'directory',
    breadcrumbItems: [{ name: 'Home', path: '/' }, { name: 'National consultancy topics', path: rootPath }],
    serviceName: 'Tender and procurement consultancy',
  });

  const categoryPages = categories.map((category): SeoLandingPage => {
    const cluster = KEYWORD_CLUSTERS.find((item) => item.slug === category.slug);
    if (!cluster) throw new Error(`[SEO routes] Missing keyword cluster: ${category.slug}`);
    const path = `/keywords/category/${category.slug}`;
    return buildPage({
      path,
      title: `${category.name} Guidance and Checklists | BidTender4U`,
      description: `${category.summary} Browse ${cluster.topics.length} focused guidance topics and discuss requirements with BidTender4U.`,
      keywords: `${category.name.toLowerCase()}, tender consultancy, process guidance`,
      breadcrumbTitle: category.name,
      h1: `${category.name}: Guidance and Checklists`,
      lead: category.summary,
      keyPoints: ['Topics provide consultancy-process information, not live tender listings.', 'Verify current requirements with the relevant authority, portal or standard.', 'The bidder or organisation remains responsible for all submitted information.'],
      relatedLinks: [
        { label: `${category.name} service overview`, path: `/services/${category.referenceService}`, desc: `Learn about the related ${category.name.toLowerCase()} consultancy service.` },
        { label: 'City and state location hub', path: '/locations', desc: 'Browse the existing location information.' },
        ...cluster.topics.map((topic) => ({
        label: topic.replace(/\b\w/g, (letter) => letter.toUpperCase()),
        path: `/keywords/${slugify(`${cluster.slug}-${topic}`)}`,
        desc: `${topic} guidance for ${category.name.toLowerCase()}.`,
        })),
      ],
      faqItems: [
        { question: `What does ${category.name.toLowerCase()} cover?`, answer: `${category.summary} The appropriate scope depends on the organisation’s documents and the applicable tender, portal or standard.` },
        { question: 'Does consultancy guarantee acceptance or certification?', answer: 'No. BidTender4U provides independent process and documentation guidance; decisions are made by the relevant authority or certification body.' },
      ],
      kind: 'keyword-category',
      breadcrumbItems: [{ name: 'Home', path: '/' }, { name: 'National consultancy topics', path: '/keywords' }, { name: category.name, path }],
      serviceName: category.name,
    });
  });
  return [root, ...categoryPages];
}

export function getAllSeoLandingPages(): SeoLandingPage[] {
  return [...getCityServiceLandingPages(), ...getNationalKeywordLandingPages(), ...getKeywordDirectoryPages()];
}

export function getSeoLandingPage(path: string): SeoLandingPage | undefined {
  const normalized = `/${path.replace(/^\/+|\/+$/g, '').toLowerCase()}`;
  const keywordCategoryMatch = normalized.match(/^\/keywords\/category\/([^/]+)$/);
  if (normalized === '/keywords' || keywordCategoryMatch) {
    return getKeywordDirectoryPages().find((page) => page.path === normalized);
  }

  if (normalized.startsWith('/keywords/')) {
    return getNationalKeywordLandingPages(normalized.split('/').pop()).find((page) => page.path === normalized);
  }
  const cityMatch = normalized.match(/^\/locations\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (cityMatch) {
    const [, stateSlug, cityId, serviceSlug] = cityMatch;
    const city = CITIES_DATA.find((item) => item.id === cityId);
    const service = CITY_SERVICES.find((item) => item.slug === serviceSlug);
    if (!city || !service || stateSlugFor(city.state) !== stateSlug) return undefined;
    return getCityServiceLandingPages(city.id).find((page) => page.path === normalized);
  }
  return undefined;
}

export function getCityServiceLandingPath(cityId: string, serviceSlug: string): string | undefined {
  const city = CITIES_DATA.find((item) => item.id === cityId);
  const service = CITY_SERVICES.find((item) => item.slug === serviceSlug);
  if (!city || !service) return undefined;
  return `/locations/${stateSlugFor(city.state)}/${city.id}/${service.slug}`;
}
