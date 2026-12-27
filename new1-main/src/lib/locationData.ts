import { CityLocationItem, StateLocationItem } from '../types/index';

export interface AllIndiaSummary {
  title: string;
  tagline: string;
  centralPortals: { name: string; code: string; coverage: string; dscRequired: string }[];
  keyNationalMinistries: string[];
  nationalSectors: string[];
  totalAnnualTenders: string;
  panIndiaBenefits: string[];
}

export const ALL_INDIA_SUMMARY: AllIndiaSummary = {
  title: 'Pan-India Central Government Tenders & PSUs',
  tagline: 'Comprehensive bidding support for 50+ Central Ministries, Defense, Railways & Navratna PSUs',
  centralPortals: [
    { name: 'Government e-Marketplace (GeM 4.0)', code: 'gem.gov.in', coverage: 'All Central Ministries, Autonomous Bodies, CPSEs & State Buyers', dscRequired: 'Class-3 Combo (Signing + Encryption)' },
    { name: 'Central Public Procurement Portal (CPPP)', code: 'eprocure.gov.in', coverage: 'All Central Ministries, CPWD, MES, AIIMS, IITs, NITs', dscRequired: 'Class-3 Combo with SHA-256' },
    { name: 'Indian Railways E-Procurement System (IREPS)', code: 'ireps.gov.in', coverage: '17 Railway Zones, Production Units, RDSO, Dedicated Freight Corridor', dscRequired: 'Class-3 Signing + Encryption Token' },
    { name: 'National Highways Authority of India (NHAI)', code: 'etenders.gov.in', coverage: 'National highway corridors, expressways, toll plazas & flyovers', dscRequired: 'Class-3 Combo Token' },
    { name: 'Central Public Works Department (CPWD)', code: 'cpwd.gov.in / CPPP', coverage: 'Central civil engineering, electrical works & government buildings', dscRequired: 'Class-3 Combo + Enlistment' },
    { name: 'Ministry of Defence (MoD / DefProc)', code: 'defproc.gov.in / GeM', coverage: 'Army, Navy, Air Force, Coast Guard, DRDO, Ordnance factories', dscRequired: 'Class-3 Combo with FIPS Token' },
    { name: 'Major Navratna / Maharatna PSUs', code: 'ONGC, NTPC, BHEL, IOCL, GAIL', coverage: 'Power plants, oil refineries, heavy engineering, pipeline tenders', dscRequired: 'Class-3 Combo Token' },
  ],
  keyNationalMinistries: [
    'Ministry of Defence (MoD)',
    'Ministry of Road Transport and Highways (MoRTH)',
    'Ministry of Railways',
    'Ministry of Health and Family Welfare (AIIMS)',
    'Ministry of Power & Renewable Energy (MNRE)',
    'Ministry of Housing and Urban Affairs (CPWD & Smart Cities)',
    'Ministry of Education (IITs, NITs, Central Universities)',
    'Ministry of Electronics and Information Technology (MeitY)',
  ],
  nationalSectors: [
    'Hospital & Medical ICU Equipment',
    'Civil Infrastructure, Roads & Bridges',
    'Electrical Substations & Solar EPC Projects',
    'Security Guard & Facility Manpower Services',
    'IT Hardware, CCTV Surveillance & Smart Systems',
    'Industrial Heavy Pumps, Motors & DG Sets',
  ],
  totalAnnualTenders: '4,50,000+ Tenders Published Yearly Across Central Portals',
  panIndiaBenefits: [
    'EMD exemption guidance subject to tender conditions under Rule 170 GFR 2017 for valid MSME / Udyam registered bidders',
    'Preference in procurement under Public Procurement (Preference to Make in India) Order',
    'Unified Class-3 combo token usable across GeM, CPPP, IREPS, and all state platforms',
    'Remote technical document review via AnyDesk / TeamViewer subject to document volume and deadline',
  ],
};

export const STATES_DATA: StateLocationItem[] = [
  {
    id: 'gujarat',
    name: 'Gujarat',
    code: 'GJ',
    region: 'West',
    portalName: 'Gujarat nProcure (tender.nprocure.com) & GeM',
    portalUrl: 'https://tender.nprocure.com',
    keyCities: ['Ahmedabad (Head Office)', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar', 'Bhavnagar', 'Jamnagar', 'Junagadh'],
    majorDepartments: ['GWSSB (Water Supply)', 'R&B Department (Roads & Buildings)', 'GSRTC', 'AMC & AUDA', 'SMC', 'GETCO & GUVNL', 'Gujarat Police Housing'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Our registered headquarters is located in Ahmedabad, Gujarat. We provide hands-on local support for nProcure PKI driver mapping, municipal corporations (AMC, SMC, RMC, VMC), and all Gujarat state departments.',
    emdExemptionNote: 'MSME registered in Gujarat eligible for tender fee and EMD exemption in state department tenders as per Gujarat Industrial Policy.',
    class3DscNote: 'Class-3 combo DSC with (n)Code Solutions or Capricorn crypto token required for nProcure portal bid lock.',
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    code: 'RJ',
    region: 'North',
    portalName: 'Rajasthan SPPP (sppp.rajasthan.gov.in) & eProc',
    portalUrl: 'https://sppp.rajasthan.gov.in',
    keyCities: ['Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bharatpur', 'Alwar', 'Bhilwara', 'Sikar', 'Pali', 'Sri Ganganagar', 'Hanumangarh', 'Churu', 'Jhunjhunu', 'Nagaur', 'Barmer', 'Jaisalmer', 'Jalore', 'Sirohi', 'Chittorgarh', 'Rajsamand', 'Dungarpur', 'Banswara', 'Pratapgarh', 'Dausa', 'Tonk', 'Sawai Madhopur', 'Karauli', 'Dholpur', 'Bundi', 'Baran', 'Jhalawar'],
    majorDepartments: ['PWD Rajasthan', 'JDA (Jaipur Development Authority)', 'PHED (Public Health Engineering)', 'Rajasthan DISCOMs (JVVNL, JdVVNL, AVVNL)', 'RSMM', 'RIICO'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Rajasthan State Public Procurement Portal (SPPP) mandates rigorous e-bidding compliance under the RTPP Act 2012. We support contractors across Jaipur, Jodhpur, Udaipur, and all DISCOM tenders.',
    emdExemptionNote: 'Concessional Bid Security (EMD) and tender document fees for Rajasthan-based MSMEs upon submission of Udyam with RTPP declarations.',
    class3DscNote: 'Class-3 Combo DSC required with proper Java runtime configuration for eproc.rajasthan.gov.in.',
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    code: 'MH',
    region: 'West',
    portalName: 'MahaTenders (mahatenders.gov.in) & BMC / MCGM',
    portalUrl: 'https://mahatenders.gov.in',
    keyCities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Navi Mumbai', 'Chhatrapati Sambhaji Nagar', 'Solapur'],
    majorDepartments: ['MCGM / BMC Mumbai', 'CIDCO', 'MSRDC', 'MahaVitaran (MSEDCL)', 'MMRDA', 'Maharashtra PWD', 'MIDC'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Largest state procurement volume in Western India. We assist civil contractors, suppliers, and facility management companies bidding on MahaTenders, MCGM portal, and CIDCO projects.',
    emdExemptionNote: 'State government GR permits EMD exemption for registered MSMEs for select supply and civil service tenders.',
    class3DscNote: 'Class-3 combo DSC required with NIC PKI components and browser compatibility configuration.',
  },
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR',
    code: 'DL',
    region: 'North',
    portalName: 'Delhi Tenders (govtprocurement.delhi.gov.in) & CPPP',
    portalUrl: 'https://govtprocurement.delhi.gov.in',
    keyCities: ["New Delhi (Connaught Place / Central)", "Old Delhi (Chandni Chowk / North)", "South Delhi (Saket / Hauz Khas / Nehru Place)", "Dwarka (South West)", "Rohini (North West)", "Shahdara / East Delhi", "Janakpuri / West Delhi"],
    majorDepartments: ['CPWD Headquarters', 'DDA (Delhi Development Authority)', 'MCD (Municipal Corp of Delhi)', 'Delhi Jal Board', 'DTC', 'NDMC', 'YEIDA / NOIDA Authority'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Central hub for central ministries, CPWD tenders, defense procurement, and Delhi government tenders. We support suppliers across New Delhi, Gurugram, and Noida.',
    emdExemptionNote: 'GFR 2017 Rule 170 strictly followed by all Central Ministries and Delhi government departments for EMD exemption guidance subject to tender conditions.',
    class3DscNote: 'Class-3 signing and encryption certificate with ePass2003 or ProxKey token mandatory.',
  },
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    code: 'UP',
    region: 'North',
    portalName: 'UP e-Procurement (etender.up.nic.in)',
    portalUrl: 'https://etender.up.nic.in',
    keyCities: ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Prayagraj', 'Meerut', 'Ghaziabad', 'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur', 'Saharanpur', 'Jhansi', 'Mathura-Vrindavan', 'Firozabad', 'Ayodhya', 'Shahjahanpur', 'Noida', 'Ambedkar Nagar (Akbarpur)', 'Amethi (Gauriganj)', 'Amroha', 'Auraiya', 'Azamgarh', 'Baghpat', 'Bahraich', 'Ballia', 'Balrampur', 'Banda', 'Barabanki', 'Basti', 'Bhadohi (Gyanpur)', 'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot (Karwi)', 'Deoria', 'Etah', 'Etawah', 'Farrukhabad (Fatehgarh)', 'Fatehpur', 'Ghazipur', 'Gonda', 'Hamirpur', 'Hapur', 'Hardoi', 'Hathras', 'Jalaun (Orai)', 'Jaunpur', 'Kannauj', 'Kanpur Dehat (Akbarpur)', 'Kasganj', 'Kaushambi (Manjhanpur)', 'Kheri (Lakhimpur)', 'Kushinagar (Padrauna)', 'Lalitpur', 'Maharajganj', 'Mahoba', 'Mainpuri', 'Mau', 'Mirzapur', 'Muzaffarnagar', 'Pilibhit', 'Pratapgarh', 'Raebareli', 'Rampur', 'Sambhal', 'Sant Kabir Nagar (Khalilabad)', 'Shamli', 'Shravasti (Bhinga)', 'Siddharthnagar (Naugarh)', 'Sitapur', 'Sonbhadra (Robertsganj)', 'Sultanpur', 'Unnao'],
    majorDepartments: ['UP PWD', 'UP Jal Nigam', 'UP Power Corporation (UPPCL)', 'LDA (Lucknow Development Authority)', 'UP State Highway Authority (UPSHA)', 'UP Medical Supplies Corp'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Major infrastructure push across expressways, water pipelines under Jal Jeevan Mission, and power discoms. We support contractors bidding on etender.up.nic.in and GeM.',
    emdExemptionNote: 'UP MSME procurement policy allows exemption in EMD for manufacturing and service MSMEs with state registration.',
    class3DscNote: 'Class-3 combo DSC token with valid cryptographic hardware token required.',
  },
  {
    id: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    code: 'MP',
    region: 'Central',
    portalName: 'MP Tenders (mptenders.gov.in)',
    portalUrl: 'https://mptenders.gov.in',
    keyCities: ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Katni', 'Singrauli (Waidhan)', 'Burhanpur', 'Khandwa', 'Morena', 'Chhindwara', 'Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind', 'Chhatarpur', 'Damoh', 'Datia', 'Dhar', 'Dindori', 'Guna', 'Harda', 'Jhabua', 'Khargone', 'Maihar', 'Mandla', 'Mandsaur', 'Mauganj', 'Narmadapuram (Hoshangabad)', 'Narsinghpur', 'Neemuch', 'Niwari', 'Pandhurna', 'Panna', 'Raisen', 'Rajgarh', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Tikamgarh', 'Umaria', 'Vidisha'],
    majorDepartments: ['MP PWD', 'MP Poorv Kshetra Vidyut Vitaran (DISCOMs)', 'MP Urban Development (MPUDC)', 'Indore Smart City', 'MP Jal Nigam', 'MPWRD (Water Resources)'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'MP e-tendering system operates on the NIC portal. High volume of civil works, agricultural machinery, transformer supplies, and smart city infrastructure.',
    emdExemptionNote: 'MP Store Purchase Rules provide exemption in earnest money deposit for registered MP units and valid Udyam certificates.',
    class3DscNote: 'Class-3 digital signature certificate with dual keys (Signing + Encryption) mandatory.',
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    code: 'KA',
    region: 'South',
    portalName: 'Karnataka Public Procurement Portal (kppp.karnataka.gov.in)',
    portalUrl: 'https://kppp.karnataka.gov.in',
    keyCities: ['Bengaluru', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru', 'Belagavi', 'Kalaburagi', 'Ballari', 'Davangere', 'Shivamogga', 'Tumakuru', 'Vijayapura', 'Udupi'],
    majorDepartments: ['BBMP (Bruhat Bengaluru Mahanagara Palike)', 'BWSSB', 'BESCOM', 'KPCL (Power)', 'Karnataka PWD', 'KUIDFC', 'Health & Family Welfare'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'KPPP 2.0 system covers all state departments. Key opportunities in IT solutions, aerospace manufacturing supplies, urban infrastructure, and healthcare.',
    emdExemptionNote: 'KTPP Act provides specific exemptions and concessions for registered small scale industries and SC/ST contractors.',
    class3DscNote: 'Class-3 DSC combo with modern PKI client installed on Windows 10/11 required for KPPP 2.0.',
  },
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu',
    code: 'TN',
    region: 'South',
    portalName: 'TN Tenders (tntenders.gov.in)',
    portalUrl: 'https://tntenders.gov.in',
    keyCities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Tiruppur', 'Erode', 'Vellore', 'Thoothukudi', 'Thanjavur', 'Hosur'],
    majorDepartments: ['Greater Chennai Corporation (GCC)', 'TANGEDCO / TANTRANSCO', 'TWAD Board', 'Tamil Nadu Highway Dept', 'TNSCB', 'Tamil Nadu Medical Services Corp (TNMSC)'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'High standards of technical qualification in automotive, textile, solar energy, water treatment, and civil works. We guide bidders through TNTenders and GeM.',
    emdExemptionNote: 'Tamil Nadu Transparency in Tenders Act gives EMD exemptions to SSI units holding permanent registration certificates.',
    class3DscNote: 'Class-3 signing and encryption certificate with valid USB token.',
  },
  {
    id: 'telangana',
    name: 'Telangana',
    code: 'TG',
    region: 'South',
    portalName: 'Telangana eProcurement (tender.telangana.gov.in)',
    portalUrl: 'https://tender.telangana.gov.in',
    keyCities: ['Hyderabad', 'Secunderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Ramagundam', 'Mahabubnagar', 'Nalgonda', 'Adilabad', 'Sangareddy', 'Siddipet'],
    majorDepartments: ['GHMC (Greater Hyderabad)', 'HMDA', 'TSIIC (Industrial Infrastructure)', 'TSSPDCL & TSNPDCL', 'Irrigation & CAD Dept', 'Telangana Medical Services (TSMSIDC)'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Hyderabad is a major center for defense PSUs (BDL, MIDHANI), IT infrastructure, pharma supply tenders, and civic development.',
    emdExemptionNote: 'Telangana procurement rules support local micro and small enterprises with EMD waivers.',
    class3DscNote: 'Class-3 DSC with eProcurement portal mapping.',
  },
  {
    id: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    code: 'AP',
    region: 'South',
    portalName: 'AP eProcurement (apeprocurement.gov.in)',
    portalUrl: 'https://apeprocurement.gov.in',
    keyCities: ['Amaravati', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Kakinada', 'Rajahmundry', 'Nellore', 'Kurnool', 'Kadapa', 'Anantapur', 'Eluru'],
    majorDepartments: ['APCRDA', 'AP Transco & DISCOMs', 'AP PWD (R&B)', 'VMRDA (Visakhapatnam)', 'AP Medical Services (APMSIDC)', 'AP Port Authority'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Port infrastructure, industrial corridors, solar plants, and medical college equipment bids across Coastal Andhra and Rayalaseema.',
    emdExemptionNote: 'Local MSME units eligible for tender fee and EMD exemptions under AP Industrial Development Policy.',
    class3DscNote: 'Class-3 combo DSC with Java cryptographic extensions.',
  },
  {
    id: 'west-bengal',
    name: 'West Bengal',
    code: 'WB',
    region: 'East',
    portalName: 'WB Tenders (wbtenders.gov.in)',
    portalUrl: 'https://wbtenders.gov.in',
    keyCities: ['Kolkata', 'Howrah', 'Asansol (Paschim Bardhaman)', 'Durgapur (Paschim Bardhaman)', 'Siliguri (Darjeeling / Jalpaiguri)', 'Bardhaman (Purba Bardhaman)', 'Bidhannagar (Salt Lake)', 'Barasat (North 24 Parganas)', 'Alipore (South 24 Parganas)', 'Chinsurah / Hooghly', 'Krishnanagar (Nadia)', 'Baharampur / Berhampore (Murshidabad)', 'English Bazar / Malda', 'Raiganj (Uttar Dinajpur)', 'Balurghat (Dakshin Dinajpur)', 'Jalpaiguri', 'Darjeeling', 'Kalimpong', 'Cooch Behar', 'Alipurduar', 'Suri (Birbhum)', 'Bankura', 'Purulia', 'Medinipur / Midnapore (Paschim Medinipur)', 'Tamluk (Purba Medinipur)', 'Jhargram'],
    majorDepartments: ['KMDA (Kolkata Metropolitan)', 'KMC (Kolkata Municipal)', 'WBSEDCL (Electricity)', 'WB PWD', 'Irrigation & Waterways', 'West Bengal Medical Services (WBMSCL)'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Major eastern hub for railway production (Chittaranjan, Metro Railway), Haldia port works, KMDA infrastructure, and healthcare procurement.',
    emdExemptionNote: 'Finance Department notification provides EMD exemption for registered SSI / MSME units of West Bengal.',
    class3DscNote: 'Class-3 DSC signing + encryption with ePass2003 token.',
  },
  {
    id: 'bihar',
    name: 'Bihar',
    code: 'BR',
    region: 'East',
    portalName: 'Bihar eProc 2.0 (eproc2.bihar.gov.in)',
    portalUrl: 'https://eproc2.bihar.gov.in',
    keyCities: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia', 'Bihar Sharif (Nalanda)', 'Arrah (Bhojpur)', 'Begusarai', 'Katihar', 'Munger', 'Chapra (Saran)', 'Bettiah (West Champaran)', 'Motihari (East Champaran)', 'Saharsa', 'Sasaram (Rohtas)', 'Madhubani', 'Samastipur', 'Sitamarhi', 'Araria', 'Arwal', 'Aurangabad', 'Banka', 'Buxar', 'Gopalganj', 'Hajipur (Vaishali)', 'Jamui', 'Jehanabad', 'Kaimur (Bhabua)', 'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Nawada', 'Sheikhpura', 'Sheohar', 'Siwan', 'Supaul'],
    majorDepartments: ['Road Construction Dept (RCD)', 'BSRDC', 'PHED Bihar (Har Ghar Nal Ka Jal)', 'Bihar State Power Holding (BSPHCL)', 'BMSICL (Medical Supplies)', 'Patna Municipal Corp'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'High volume of rural road development, bridge construction, piped water supply, and hospital equipment procurement.',
    emdExemptionNote: 'Bihar Industrial Investment Promotion policy offers EMD concessions for local registered MSMEs.',
    class3DscNote: 'Class-3 combo DSC token configured for Bihar eProc 2.0 system.',
  },
  {
    id: 'haryana',
    name: 'Haryana',
    code: 'HR',
    region: 'North',
    portalName: 'Haryana eTenders (etenders.hry.nic.in)',
    portalUrl: 'https://etenders.hry.nic.in',
    keyCities: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula', 'Manesar', 'Bhiwani', 'Charkhi Dadri', 'Fatehabad', 'Jhajjar', 'Jind', 'Kaithal', 'Kurukshetra (Thanesar)', 'Mahendragarh (Narnaul)', 'Nuh (Mewat)', 'Palwal', 'Rewari', 'Sirsa'],
    majorDepartments: ['HSVP (Haryana Shehri Vikas Pradhikaran)', 'GMDA (Gurugram Metropolitan)', 'Haryana PWD (B&R)', 'UHBVN & DHBVN (DISCOMs)', 'Haryana Police Housing Corp'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Automotive corridor, industrial zones, Gurugram high-tech infrastructure, and highway networks. High contractor competition.',
    emdExemptionNote: 'Haryana State Policy on Procurement provides preferential treatment and EMD concessions to Haryana MSMEs.',
    class3DscNote: 'Class-3 DSC Combo with NIC token integration.',
  },
  {
    id: 'punjab',
    name: 'Punjab',
    code: 'PB',
    region: 'North',
    portalName: 'Punjab eProc (eproc.punjab.gov.in)',
    portalUrl: 'https://eproc.punjab.gov.in',
    keyCities: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali (SAS Nagar)', 'Pathankot', 'Hoshiarpur', 'Batala', 'Moga', 'Abohar', 'Kapurthala', 'Phagwara', 'Barnala', 'Faridkot', 'Fatehgarh Sahib (Sirhind)', 'Fazilka', 'Firozpur', 'Gurdaspur', 'Malerkotla', 'Mansa', 'Muktsar (Sri Muktsar Sahib)', 'Rupnagar (Ropar)', 'Sangrur', 'SBS Nagar (Nawanshahr)', 'Tarn Taran'],
    majorDepartments: ['PSPCL & PSTCL (Power)', 'PUDA / GMADA', 'Punjab PWD (B&R)', 'Punjab Water Supply & Sanitation', 'Punjab Police Housing Corp'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Major agricultural equipment, hosiery, hand tools, industrial engineering, and urban road network tenders across Punjab & Mohali.',
    emdExemptionNote: 'Punjab MSME procurement guidelines grant EMD relief for registered manufacturing units.',
    class3DscNote: 'Class-3 combo DSC token required.',
  },
  {
    id: 'odisha',
    name: 'Odisha',
    code: 'OD',
    region: 'East',
    portalName: 'Tenders Odisha (tendersodisha.gov.in)',
    portalUrl: 'https://tendersodisha.gov.in',
    keyCities: ['Bhubaneswar', 'Cuttack', 'Rourkela (Sundargarh)', 'Berhampur (Ganjam)', 'Sambalpur', 'Puri', 'Angul', 'Balangir', 'Balasore (Baleshwar)', 'Bargarh', 'Bhadrak', 'Boudh', 'Chhatrapur (Ganjam)', 'Deogarh', 'Dhenkanal', 'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Bhawanipatna (Kalahandi)', 'Phulbani (Kandhamal)', 'Kendrapara', 'Kendujhar (Keonjhar)', 'Koraput', 'Malkangiri', 'Baripada (Mayurbhanj)', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Paralakhemundi (Gajapati)', 'Rayagada', 'Sonepur (Subarnapur)', 'Sundargarh'],
    majorDepartments: ['Odisha Works Department', 'Rural Development Dept', 'OPTCL & GRIDCO (Power)', 'BMC Bhubaneswar', 'Odisha Mining Corp (OMC)', 'OSMCL (Medical)'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Mining equipment, power transmission, coastal infrastructure, disaster-resilient civil construction, and healthcare bids.',
    emdExemptionNote: 'Odisha MSME Development Policy waives EMD for registered units participating in state procurement.',
    class3DscNote: 'Class-3 Combo DSC with Capricorn or ePass crypto token.',
  },
  {
    id: 'chhattisgarh',
    name: 'Chhattisgarh',
    code: 'CG',
    region: 'Central',
    portalName: 'CG eProc (eproc.cgstate.gov.in)',
    portalUrl: 'https://eproc.cgstate.gov.in',
    keyCities: ['Raipur', 'Bhilai (Durg)', 'Bilaspur', 'Korba', 'Durg', 'Rajnandgaon', 'Raigarh', 'Jagdalpur (Bastar)', 'Ambikapur (Surguja)', 'Dhamtari', 'Chirmiri (MCB)', 'Risali', 'Birgaon', 'Bhilai-Charoda', 'Balod', 'Baloda Bazar', 'Balrampur', 'Bemetara', 'Bijapur', 'Dantewada', 'Gariaband', 'Gaurela-Pendra-Marwahi', 'Janjgir-Champa', 'Jashpur Nagar', 'Kabirdham (Kawardha)', 'Kanker (Uttar Bastar)', 'Khairagarh-Chhuikhadan-Gandai', 'Kondagaon', 'Mahasamund', 'Manendragarh-Chirmiri-Bharatpur', 'Mohla-Manpur-Ambagarh Chowki', 'Mungeli', 'Narayanpur', 'Sakti', 'Sarangarh-Bilaigarh', 'Sukma', 'Surajpur', 'Baikunthpur (Korea)'],
    majorDepartments: ['CG PWD', 'CSPDCL (Power Discom)', 'CG Housing Board', 'Nava Raipur Development Authority (NRDA)', 'CG Medical Services Corp (CGMSC)'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Steel, mineral transport, power plant maintenance, smart city Nava Raipur, and tribal welfare department tenders.',
    emdExemptionNote: 'Chhattisgarh store purchase rules allow EMD exemption for registered state MSMEs.',
    class3DscNote: 'Class-3 combo DSC with PKI token.',
  },
  {
    id: 'jharkhand',
    name: 'Jharkhand',
    code: 'JH',
    region: 'East',
    portalName: 'Jharkhand Tenders (jharkhandtenders.gov.in)',
    portalUrl: 'https://jharkhandtenders.gov.in',
    keyCities: ['Ranchi', 'Dhanbad', 'Jamshedpur (East Singhbhum)', 'Bokaro Steel City', 'Deoghar', 'Hazaribagh', 'Giridih', 'Medininagar (Palamu)', 'Adityapur (Seraikela Kharsawan)', 'Chas', 'Mango', 'Chaibasa (West Singhbhum)', 'Chatra', 'Dumka', 'Garhwa', 'Godda', 'Gumla', 'Jamtara', 'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Ramgarh', 'Sahibganj', 'Seraikela', 'Simdega'],
    majorDepartments: ['Jharkhand PWD', 'JUIDCO (Urban Infrastructure)', 'JBVNL (Power)', 'Drinking Water & Sanitation Dept', 'Ranchi Smart City Corp'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Coal mining contractors, industrial supplies for steel hubs, drinking water schemes, and road connectivity projects.',
    emdExemptionNote: 'Jharkhand Procurement Policy provides EMD and security deposit concessions for local micro and small enterprises.',
    class3DscNote: 'Class-3 combo DSC token.',
  },
  {
    id: 'assam-northeast',
    name: 'Assam & North East',
    code: 'AS',
    region: 'North East',
    portalName: 'Assam eTenders (assamtenders.gov.in)',
    portalUrl: 'https://assamtenders.gov.in',
    keyCities: ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Tezpur', 'Nagaon'],
    majorDepartments: ['Assam PWD (Roads & Building)', 'APDCL (Power Distribution)', 'GMDA (Guwahati Metropolitan)', 'Water Resources Dept', 'National Health Mission Assam'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Gateway to North-East India. Significant central funding for flood protection, highway expansion (NHIDCL), tea garden infrastructure, and healthcare.',
    emdExemptionNote: 'Special North East Industrial development concessions and MSME EMD exemptions applied.',
    class3DscNote: 'Class-3 combo DSC token required.',
  },
  {
    id: 'kerala',
    name: 'Kerala',
    code: 'KL',
    region: 'South',
    portalName: 'Kerala e-Tenders (etenders.kerala.gov.in)',
    portalUrl: 'https://etenders.kerala.gov.in',
    keyCities: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Kannur', 'Alappuzha', 'Palakkad', 'Kottayam', 'Malappuram', 'Kasaragod', 'Pathanamthitta'],
    majorDepartments: ['Kerala PWD', 'KSEB (Electricity Board)', 'Kerala Water Authority (KWA)', 'Kochi Smart City', 'KMSCL (Medical Services)', 'KSRTC'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Port infrastructure, solar installations, medical hospital supplies, high-standard municipal civil works, and water authority pipelines.',
    emdExemptionNote: 'Kerala MSME units registered with DIC obtain EMD exemptions in state tenders.',
    class3DscNote: 'Class-3 DSC combo token.',
  },
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    code: 'UK',
    region: 'North',
    portalName: 'Uttarakhand e-Tenders (uktenders.gov.in)',
    portalUrl: 'https://uktenders.gov.in',
    keyCities: ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur', 'Rishikesh', 'Nainital'],
    majorDepartments: ['Uttarakhand PWD', 'UPCL & UJVNL (Power)', 'Uttarakhand Peyjal Nigam', 'Tourism Development Board', 'State Disaster Management Authority'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Char Dham road project, hilly terrain construction, disaster management equipment, pharmaceutical supplies from SIDCUL, and hydro power projects.',
    emdExemptionNote: 'Uttarakhand MSME policy gives preferential purchase and EMD relief to hilly and plain area registered MSMEs.',
    class3DscNote: 'Class-3 combo DSC token.',
  },
  {
    id: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    code: 'HP',
    region: 'North',
    portalName: 'HP Tenders (hptenders.gov.in)',
    portalUrl: 'https://hptenders.gov.in',
    keyCities: ['Shimla', 'Dharamshala', 'Mandi', 'Solan', 'Palampur', 'Bilaspur', 'Chamba', 'Hamirpur', 'Keylong', 'Kullu', 'Nahan', 'Reckong Peo', 'Una'],
    majorDepartments: ['HP PWD', 'HPSEBL (State Electricity)', 'HP Jal Shakti Vibhag', 'HPTDC', 'Baddi Barotiwala Nalagarh Dev Authority (BBNDA)'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Baddi pharmaceutical industrial hub, apple cold storage infrastructure, tunnel construction, and mountain road engineering contracts.',
    emdExemptionNote: 'HP Store Purchase Rules provide EMD exemptions for local manufacturing units.',
    class3DscNote: 'Class-3 combo DSC token.',
  },
  {
    id: 'jammu-kashmir',
    name: 'Jammu & Kashmir',
    code: 'JK',
    region: 'North',
    portalName: 'J&K e-Tenders (jktenders.gov.in)',
    portalUrl: 'https://jktenders.gov.in',
    keyCities: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur', 'Kathua', 'Budgam', 'Bandipora', 'Doda', 'Ganderbal', 'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch', 'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba', 'Shopian'],
    majorDepartments: ['J&K PWD (R&B)', 'Jal Shakti Department', 'J&K Power Development Dept (JKPDD)', 'Jammu Smart City', 'Srinagar Smart City', 'JKMSCL'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Massive infrastructure investments, defense cantonments, smart city projects, cold weather equipment, and healthcare tenders.',
    emdExemptionNote: 'Industrial policy guidelines grant EMD relief and local vendor purchase preferences.',
    class3DscNote: 'Class-3 combo DSC token.',
  },
  {
    id: 'goa',
    name: 'Goa',
    code: 'GA',
    region: 'West',
    portalName: 'Goa eProcurement (eprocure.goa.gov.in)',
    portalUrl: 'https://eprocure.goa.gov.in',
    keyCities: ["Panaji", "Vasco da Gama", "Margao", "Mapusa", "Ponda", "Bicholim", "Curchorem"],
    majorDepartments: ['Goa PWD', 'Electricity Department', 'Goa State Infrastructure Dev Corp (GSIDC)', 'WRD Goa', 'Tourism Dept'],
    tenderVolume: 'Varies by portal and procurement cycle',
    overview: 'Maritime supplies, bridge infrastructure, beach cleaning services, solar energy, and municipal waste management contracts.',
    emdExemptionNote: 'Goa MSME policy exempts registered local units from earnest money deposit.',
    class3DscNote: 'Class-3 combo DSC token.',
  },
  {
    id: "assam", name: "Assam", code: "AS", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon", "Barpeta", "Karimganj", "Sivasagar", "Goalpara"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Guwahati, Silchar, Dibrugarh, Jorhat and district headquarters across Assam. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },
  {
    id: "arunachal-pradesh", name: "Arunachal Pradesh", code: "AR", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro", "Aalo (Along)", "Tezu", "Roing", "Bomdila", "Changlang"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Itanagar, Naharlagun, Pasighat and district headquarters across Arunachal Pradesh. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },
  {
    id: "manipur", name: "Manipur", code: "MN", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Imphal", "Thoubal", "Churachandpur", "Bishnupur", "Ukhrul", "Senapati", "Moirang"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Imphal, Thoubal, Churachandpur and district headquarters across Manipur. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },
  {
    id: "meghalaya", name: "Meghalaya", code: "ML", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Shillong", "Tura", "Jowai", "Nongpoh", "Nongstoin", "Williamnagar", "Ampati"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Shillong, Tura, Jowai and district headquarters across Meghalaya. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },
  {
    id: "mizoram", name: "Mizoram", code: "MZ", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Aizawl", "Lunglei", "Champhai", "Kolasib", "Siaha", "Serchhip"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Aizawl, Lunglei, Champhai and district headquarters across Mizoram. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },
  {
    id: "nagaland", name: "Nagaland", code: "NL", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Kohima", "Dimapur", "Mokokchung", "Tuensang", "Chümoukedima", "Wokha"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Kohima, Dimapur, Mokokchung and district headquarters across Nagaland. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },
  {
    id: "sikkim", name: "Sikkim", code: "SK", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Gangtok", "Namchi", "Geyzing (Gyalshing)", "Mangan", "Rangpo", "Jorethang"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Gangtok, Namchi, Geyzing and district headquarters across Sikkim. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },
  {
    id: "tripura", name: "Tripura", code: "TR", region: "North East",
    portalName: 'GeM and applicable state / department e-procurement portals',
    portalUrl: 'https://gem.gov.in',
    keyCities: ["Agartala", "Dharmanagar", "Udaipur", "Ambassa", "Kailashahar", "Belonia", "Khowai"],
    majorDepartments: ['State government departments', 'Public Works and infrastructure departments', 'Urban local bodies and municipal authorities', 'Health, education and public-sector procurement entities'],
    tenderVolume: 'Not stated',
    overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and state / department procurement opportunities. Agartala, Dharmanagar, Udaipur and district headquarters across Tripura. No local office is implied.",
    emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current state procurement rules; verify each notice.',
    class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.'
  },

  // Union Territory coverage added from the user-supplied location directory.
  { id: "ladakh", name: "Ladakh", code: "LA", region: "North", portalName: "GeM and applicable Ladakh UT / department procurement portals", portalUrl: 'https://gem.gov.in', keyCities: ["Leh", "Kargil", "Nubra (Diskit)", "Zanskar (Padum)"], majorDepartments: ['UT administration', 'Public Works / infrastructure departments', 'Urban and island local authorities', 'Health and education procurement entities'], tenderVolume: 'Not stated', overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and department procurement opportunities. No local office is implied.", emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current procurement rules; verify each notice.', class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.' },
  { id: "puducherry", name: "Puducherry (UT)", code: "PY", region: "South", portalName: "GeM and applicable Puducherry UT procurement portals", portalUrl: 'https://gem.gov.in', keyCities: ["Puducherry (Pondicherry)", "Karaikal", "Mahe", "Yanam", "Villianur / Ozhukarai"], majorDepartments: ['UT administration', 'Public Works / infrastructure departments', 'Urban and island local authorities', 'Health and education procurement entities'], tenderVolume: 'Not stated', overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and department procurement opportunities. No local office is implied.", emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current procurement rules; verify each notice.', class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.' },
  { id: "andaman-nicobar", name: "Andaman and Nicobar Islands", code: "AN", region: "South", portalName: "GeM and Andaman & Nicobar Administration procurement portals", portalUrl: 'https://gem.gov.in', keyCities: ["Sri Vijaya Puram (Port Blair)", "Rangat", "Mayabunder", "Diglipur", "Car Nicobar"], majorDepartments: ['UT administration', 'Public Works / infrastructure departments', 'Urban and island local authorities', 'Health and education procurement entities'], tenderVolume: 'Not stated', overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and department procurement opportunities. No local office is implied.", emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current procurement rules; verify each notice.', class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.' },
  { id: "dadra-daman-diu", name: "Dadra and Nagar Haveli and Daman and Diu", code: "DN", region: "West", portalName: "GeM and applicable UT / department procurement portals", portalUrl: 'https://gem.gov.in', keyCities: ["Daman", "Diu", "Silvassa", "Vapi Border / Naroli"], majorDepartments: ['UT administration', 'Public Works / infrastructure departments', 'Urban and island local authorities', 'Health and education procurement entities'], tenderVolume: 'Not stated', overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and department procurement opportunities. No local office is implied.", emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current procurement rules; verify each notice.', class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.' },
  { id: "lakshadweep", name: "Lakshadweep", code: "LD", region: "South", portalName: "GeM and Lakshadweep Administration procurement portals", portalUrl: 'https://gem.gov.in', keyCities: ["Kavaratti", "Agatti", "Minicoy", "Andrott", "Amini"], majorDepartments: ['UT administration', 'Public Works / infrastructure departments', 'Urban and island local authorities', 'Health and education procurement entities'], tenderVolume: 'Not stated', overview: "BidTender4U provides remote pan-India tender consultancy for eligible GeM and department procurement opportunities. No local office is implied.", emdExemptionNote: 'EMD and tender-fee exemptions depend on the applicable tender conditions and current procurement rules; verify each notice.', class3DscNote: 'DSC class, token and portal configuration requirements vary by procurement portal and tender; verify the bid notice.' },
];

export const CITIES_DATA: CityLocationItem[] = [
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    region: 'West',
    isHeadquarters: true,
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Gujarat nProcure (tender.nprocure.com) & GeM 4.0',
    keyAuthorities: [
      'Ahmedabad Municipal Corporation (AMC)',
      'Ahmedabad Urban Development Authority (AUDA)',
      'Gujarat Water Supply and Sewerage Board (GWSSB)',
      'Gujarat State Road Transport Corp (GSRTC Central Stores)',
      'Western Railway Division (Ahmedabad)',
      'Sardar Vallabhbhai Patel Institute / Civil Hospital',
    ],
    topSectors: [
      'Civil Roads, Drainage & AMC Municipal Works',
      'Hospital ICU Equipment & Medical Device Supplies',
      'Textile, Uniforms & Police Fabric Supplies',
      'Chemicals, Water Treatment Plants & STP Maintenance',
      'Electrical Infrastructure & Solar Rooftop EPC',
      'Security Manpower & Facility Management Services',
    ],
    localSeoKeywords: [
      'Tender consultant Ahmedabad',
      'Tender bidding agency Ahmedabad Gujarat',
      'GeM portal consultant Ahmedabad',
      'AMC tender bidding support',
      'nProcure tender submission service Ahmedabad',
      'Class 3 DSC token in Isanpur Ahmedabad',
      'ISO certification consultant in Ahmedabad',
      'Western Railway tender consultant Ahmedabad',
    ],
    addressSnippet: 'Murlidhar 3, Near Jay Bholenath Sales, Isanpur, Ahmedabad, Gujarat 382440',
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM (Walk-in & Remote Support)',
    faqs: [
      {
        q: 'Can I visit your office in Ahmedabad for urgent tender document review?',
        a: 'Yes! Our registered head office is located in Isanpur, Ahmedabad. You can bring your tender NIT document or schedule an AnyDesk review. Our senior consultants review tender eligibility subject to document volume and deadline.',
      },
      {
        q: 'Do you provide Class-3 DSC in Ahmedabad on the subject to provider availability and verification?',
        a: 'Yes, we provide assistance with Class-3 Combo (Signing + Encryption) DSC issuance with ePass2003 / ProxKey cryptographic USB tokens directly at our Ahmedabad office or with door-to-door courier delivery.',
      },
      {
        q: 'How do you assist with AMC and AUDA e-tenders on nProcure?',
        a: 'We provide comprehensive technical evaluation, BOQ pricing analysis, tender fee payment verification, and secure portal bid locking before the submission deadline.',
      },
    ],
  },
  {
    id: 'surat',
    name: 'Surat',
    state: 'Gujarat',
    region: 'West',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Surat Municipal Corp Portal, nProcure & GeM',
    keyAuthorities: [
      'Surat Municipal Corporation (SMC)',
      'Surat Urban Development Authority (SUDA)',
      'Hazira Port & Industrial Corridor Authorities',
      'DGVCL (Dakshin Gujarat Vij Company Ltd)',
      'New Civil Hospital Surat & SMIMER',
    ],
    topSectors: [
      'Textile & Fabric Supply Tenders',
      'SMC Municipal Infrastructure & Flyovers',
      'Industrial Chemical & Water Effluent Projects',
      'Solar Street Lighting & DGVCL EPC Works',
      'Hospital Consumables & Lab Equipment',
    ],
    localSeoKeywords: [
      'Tender consultant Surat',
      'SMC tender bidding agency Surat',
      'GeM registration service in Surat',
      'nProcure consultant Surat Varachha Ring Road',
      'Class 3 DSC Surat subject to provider availability and verification delivery',
      'ISO 9001 certification in Surat',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you help contractors bidding on SMC (Surat Municipal Corporation) tenders?',
        a: 'Yes, SMC has stringent prequalification terms and automated evaluation. We verify contractor turnover, work completion certificates, and prepare error-free technical bids on nProcure and SMC procurement portals.',
      },
      {
        q: 'Can Surat textile manufacturers supply on GeM portal?',
        a: 'Surat textile mills and garment manufacturers can register as GeM OEMs. We provide OEM brand approval, catalog creation in Quadrant 1, and custom bid participation for defense and police uniforms.',
      },
    ],
  },
  {
    id: 'vadodara',
    name: 'Vadodara',
    state: 'Gujarat',
    region: 'West',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'VMC Portal, nProcure & GeM 4.0',
    keyAuthorities: [
      'Vadodara Municipal Corporation (VMC)',
      'Vadodara Urban Development Authority (VUDA)',
      'MGVCL (Madhya Gujarat Vij Company Ltd)',
      'IOCL Gujarat Refinery Vadodara',
      'ONGC Vadodara Asset & GSFC',
    ],
    topSectors: [
      'Heavy Electrical Equipment & Transformer Tenders',
      'Engineering Machinery, Pumps & Piping',
      'Petrochemical Refinery Maintenance Contracts',
      'Civil Drainage & Smart City Roads',
      'Security & Housekeeping Manpower Outsourcing',
    ],
    localSeoKeywords: [
      'Tender consultant Vadodara',
      'VMC tender bidding agency Vadodara',
      'GeM bidding consultant Makarpura GIDC Vadodara',
      'Class 3 DSC token in Vadodara',
      'ISO 9001 14001 certification Vadodara',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'How do you support engineering units in Makarpura GIDC Vadodara?',
        a: 'We help heavy electrical, pump, and transformer manufacturers enroll as approved vendors for MGVCL, GETCO, IOCL, and GeM custom bids with complete technical drawing compliance.',
      },
    ],
  },
  {
    id: 'rajkot',
    name: 'Rajkot',
    state: 'Gujarat',
    region: 'West',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'RMC Portal, nProcure & GeM',
    keyAuthorities: [
      'Rajkot Municipal Corporation (RMC)',
      'Rajkot Urban Development Authority (RUDA)',
      'PGVCL (Paschim Gujarat Vij Company Ltd)',
      'AIIMS Rajkot Hospital',
      'Gujarat Water Infrastructure Ltd (GWIL)',
    ],
    topSectors: [
      'Submersible Pumps & Agricultural Machinery',
      'Automotive Components & Diesel Engines',
      'AIIMS Rajkot Hospital Medical Consumables',
      'RMC Smart Road & Water Pipeline Civil Works',
      'Hardware, Kitchenware & Casting Products',
    ],
    localSeoKeywords: [
      'Tender consultant Rajkot',
      'RMC tender bidding help Rajkot',
      'PGVCL tender consultant Rajkot',
      'GeM vendor registration Aji GIDC Rajkot',
      'Class 3 digital signature Rajkot',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Can Rajkot submersible pump manufacturers get ISO and GeM OEM authorization?',
        a: 'Yes, we issue ISO 9001:2015 certificates with IAF accreditation and process GeM OEM brand approvals, trademark verification, and catalog pairing for pump manufacturers.',
      },
    ],
  },
  {
    id: 'gandhinagar',
    name: 'Gandhinagar',
    state: 'Gujarat',
    region: 'West',
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Gujarat nProcure & GeM 4.0',
    keyAuthorities: [
      'Gujarat State Secretariat (Sachivalaya Departments)',
      'Gandhinagar Municipal Corporation (GMC)',
      'Gujarat Informatics Ltd (GIL)',
      'GUVNL & GETCO Corporate Headquarters',
      'Gujarat Forensic Sciences / Police Housing',
    ],
    topSectors: [
      'IT Hardware, Software & Cloud Services',
      'Secretariat Stationary & Government Printing',
      'Solar Power & High Voltage Substation Works',
      'Catering Services & Government Canteen Tenders',
      'Security Manpower for Government Buildings',
    ],
    localSeoKeywords: [
      'Tender consultant Gandhinagar',
      'GIL IT tender consultant Gandhinagar',
      'GMC tender bidding assistance',
      'GeM consultant Infocity Gandhinagar',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you assist with Gujarat Informatics Limited (GIL) IT tenders?',
        a: 'Yes, we prepare technical compliance matrices, CMMI / ISO 27001 checklists, and RFP bid documentation for state government IT procurement.',
      },
    ],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Rajasthan SPPP (sppp.rajasthan.gov.in) & eProc',
    keyAuthorities: [
      'Jaipur Development Authority (JDA)',
      'Jaipur Nagar Nigam (Greater & Heritage)',
      'Rajasthan PWD Headquarters',
      'JVVNL (Jaipur Vidyut Vitran Nigam Ltd)',
      'SMS Hospital / RUHS Medical College',
      'RIICO Corporate Office',
    ],
    topSectors: [
      'JDA Urban Roads, Flyovers & Civil Works',
      'DISCOM Electrical Transformers & Energy Meters',
      'SMS Hospital Medical Equipment & Pharma Supplies',
      'Water Supply Pipelines under PHED Rajasthan',
      'School Furniture & Uniform Supplies for Education Dept',
    ],
    localSeoKeywords: [
      'Tender consultant Jaipur',
      'Tender bidding agency Jaipur Rajasthan',
      'SPPP Rajasthan tender consultant Jaipur',
      'JDA tender bidding assistance Jaipur',
      'Class 3 DSC token Jaipur Mansarovar Sitapura',
      'GeM registration agency Jaipur',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'How does SPPP bidding work for contractors in Jaipur?',
        a: 'Rajasthan SPPP requires strict compliance with the Rajasthan Transparency in Public Procurement (RTPP) Act 2012. We verify declarations, Annexure A/B/C/D, EMD affidavits, and upload bids securely onto eproc.rajasthan.gov.in.',
      },
      {
        q: 'Can MSMEs in Jaipur get EMD exemption guidance subject to tender conditions in SPPP tenders?',
        a: 'Yes, as per Rajasthan procurement rules, valid Udyam-registered enterprises are entitled to concessional tender fee and bid security waivers when certified declarations are submitted.',
      },
    ],
  },
  {
    id: 'jodhpur',
    name: 'Jodhpur',
    state: 'Rajasthan',
    region: 'North',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Rajasthan SPPP & GeM 4.0',
    keyAuthorities: [
      'Jodhpur Development Authority (JDA Jodhpur)',
      'Jodhpur Nagar Nigam',
      'JdVVNL (Jodhpur Vidyut Vitran Nigam Ltd)',
      'AIIMS Jodhpur Medical Procurement',
      'Indian Army / Air Force Cantonment Jodhpur',
      'North Western Railway Division',
    ],
    topSectors: [
      'Solar EPC & Rooftop Solar for Thar Corridor',
      'AIIMS Jodhpur ICU & Medical Device Supplies',
      'Defense Military Engineer Services (MES) Works',
      'JDA Civil Works & PWD Highway Maintenance',
      'Stone & Mining Heavy Machinery Supplies',
    ],
    localSeoKeywords: [
      'Tender consultant Jodhpur',
      'AIIMS Jodhpur tender bidding agency',
      'JdVVNL tender consultant Jodhpur',
      'MES defense tender consultant Jodhpur',
      'SPPP Rajasthan consultant Jodhpur',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you help contractors bid on AIIMS Jodhpur and Defense tenders?',
        a: 'Yes, we specialize in high-value medical device bidding on GeM for AIIMS Jodhpur and defense MES engineering tenders on the defense procurement portal.',
      },
    ],
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    region: 'West',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'MahaTenders (mahatenders.gov.in) & MCGM Portal',
    keyAuthorities: [
      'Municipal Corporation of Greater Mumbai (MCGM / BMC)',
      'MMRDA (Mumbai Metropolitan Region Development Authority)',
      'MSRDC (Maharashtra State Road Development Corp)',
      'Central Railway & Western Railway Headquarters',
      'Jawaharlal Nehru Port Authority (JNPA)',
      'Maharashtra Police Housing & CIDCO',
    ],
    topSectors: [
      'BMC Civil Road Works, Bridges & Stormwater Drainage',
      'Metro Line Infrastructure & Railway Station EPC',
      'Hospital Equipment for KEM, Sion & Nair Hospitals',
      'Security Guards & Facility Housekeeping Contracts',
      'Port Maritime Supplies & Heavy Crane Maintenance',
      'IT Software, Smart City Command Centers & CCTV',
    ],
    localSeoKeywords: [
      'Tender consultant Mumbai',
      'BMC tender bidding consultant Mumbai',
      'MahaTenders consultant Mumbai Maharashtra',
      'GeM portal agency Mumbai Andheri BKC',
      'Class 3 DSC token Mumbai subject to provider availability and verification',
      'ISO certification consultant Mumbai',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you assist contractors with the BMC / MCGM SAP portal bidding?',
        a: 'Yes, BMC tenders have specialized document qualification clauses and packet submissions (Packet A, Packet B, Packet C). We inspect all documents, financial audit ratios, and ensure flawless compliance.',
      },
    ],
  },
  {
    id: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    region: 'West',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'MahaTenders & PCMC / PMC Portals',
    keyAuthorities: [
      'Pune Municipal Corporation (PMC)',
      'Pimpri Chinchwad Municipal Corporation (PCMC)',
      'MIDC (Maharashtra Industrial Development Corporation)',
      'MSEDCL (MahaVitaran Pune Zone)',
      'Southern Command Indian Army Pune',
      'COEP / Savitribai Phule Pune University',
    ],
    topSectors: [
      'Automotive Engineering & Component Supplies',
      'PCMC & PMC Smart City Infrastructure',
      'Defense Southern Command Procurement',
      'IT Hardware, Data Centers & Networking Tenders',
      'Industrial Waste Treatment & Solid Waste Management',
    ],
    localSeoKeywords: [
      'Tender consultant Pune',
      'PCMC PMC tender bidding agency Pune',
      'MahaTenders consultant Pune Pimpri Chinchwad',
      'GeM consultant Pune Hinjawadi Bhosari MIDC',
      'Class 3 DSC Pune issuance',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'How do you support Bhosari and Chakan MIDC manufacturers on GeM?',
        a: 'We provide end-to-end GeM OEM registration, brand approval, product upload in OEM quadrants, and custom bid preparation for automotive and engineering units.',
      },
    ],
  },
  {
    id: 'new-delhi',
    name: 'New Delhi & NCR',
    state: 'Delhi NCR',
    region: 'North',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'CPPP (eprocure.gov.in), GeM 4.0 & Delhi Tenders',
    keyAuthorities: [
      'Central Public Works Department (CPWD Headquarters)',
      'Ministry of Defence (Army, Navy, Air Force Headquarters)',
      'Delhi Development Authority (DDA)',
      'Municipal Corporation of Delhi (MCD)',
      'AIIMS New Delhi Central Procurement',
      'Northern Railway Headquarters (Baroda House)',
      'Delhi Metro Rail Corporation (DMRC)',
    ],
    topSectors: [
      'Central Government CPWD Civil & Electrical Tenders',
      'Defense Military Equipment, Uniforms & Vehicles',
      'AIIMS Medical Diagnostic Instruments & ICU Setup',
      'Smart City CCTV, Data Analytics & Enterprise IT',
      'Facility Management & High-Security Manpower',
      'Government Printing, Secretarial Supplies & Stationery',
    ],
    localSeoKeywords: [
      'Tender consultant Delhi NCR',
      'CPWD tender bidding agency New Delhi',
      'GeM portal bidding consultant Delhi',
      'Defense tender consultant New Delhi',
      'DDA tender consultant Delhi',
      'Class 3 DSC token New Delhi Connaught Place Nehru Place',
      'ISO certification agency Delhi',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you handle Central Ministry and CPWD tenders on CPPP?',
        a: 'Yes, CPPP is the largest central portal in India. We review NITs under GFR 2017, verify MSME Rule 170 EMD exemption eligibility, check CPWD enlistment categories, and manage the entire bid submission process.',
      },
    ],
  },
  {
    id: 'noida',
    name: 'Noida & Greater Noida',
    state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', mainPincode: '201301', directoryCategory: 'Major City / NCR',
    region: 'North',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: [
      'New Okhla Industrial Development Authority (NOIDA)',
      'Greater Noida Industrial Development Authority (GNIDA)',
      'Yamuna Expressway Industrial Dev Authority (YEIDA)',
      'Noida Metro Rail Corporation (NMRC)',
      'Noida International Airport (Jewar) Ancillary Works',
    ],
    topSectors: [
      'YEIDA / NOIDA Civil Highway & Infrastructure Works',
      'IT Electronics & Solar Street Light Supplies',
      'Jewar Airport Allied Construction Tenders',
      'Solid Waste Collection & Green Belt Maintenance',
      'Surveillance Systems & Smart Traffic Management',
    ],
    localSeoKeywords: [
      'Tender consultant Noida',
      'NOIDA Authority tender consultant Greater Noida',
      'YEIDA tender bidding agency',
      'GeM consultant Noida Sector 62 Sector 18',
      'Class 3 DSC token in Noida',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Can you assist with NOIDA and Greater Noida Authority tenders?',
        a: 'Yes, we prepare technical packets and financial bids for NOIDA Authority, GNIDA, and YEIDA infrastructure and maintenance tenders.',
      },
    ],
  },
  {
    id: 'gurugram',
    name: 'Gurugram',
    state: 'Haryana', district: 'Gurugram', mainPincode: '122001', directoryCategory: 'Major City / Municipal Corp.',
    region: 'North',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: [
      'Gurugram Metropolitan Development Authority (GMDA)',
      'Municipal Corporation of Gurugram (MCG)',
      'HSVP (Haryana Shehri Vikas Pradhikaran Gurugram)',
      'DHBVN (Dakshin Haryana Bijli Vitran Nigam)',
      'Haryana Police Headquarters',
    ],
    topSectors: [
      'GMDA Master Road & Stormwater Drainage Tenders',
      'Smart Traffic Management & CCTV Analytics',
      'Corporate Manpower, Security & Facility Services',
      'Electrical Substation & Power Distribution Cables',
      'Commercial Vehicle Fleet Hiring Contracts',
    ],
    localSeoKeywords: [
      'Tender consultant Gurugram',
      'GMDA tender bidding agency Gurgaon',
      'Haryana etenders consultant Gurugram',
      'GeM consultant Gurgaon Cyber City Udyog Vihar',
      'Class 3 DSC Gurugram',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you help contractors with GMDA and MCG tenders?',
        a: 'Yes, we guide civil contractors and IT system integrators through Haryana e-Procurement qualification standards.',
      },
    ],
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    state: 'Uttar Pradesh', district: 'Lucknow', mainPincode: '226001', directoryCategory: 'Capital / Municipal Corp.',
    region: 'North',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: [
      'UP PWD Headquarters Lucknow',
      'UP Jal Nigam Head Office',
      'Lucknow Development Authority (LDA)',
      'Lucknow Municipal Corporation (LMC)',
      'KGMU & SGPGI Hospital Medical Procurement',
      'UP State Highway Authority (UPSHA)',
    ],
    topSectors: [
      'Jal Jeevan Mission Rural Water Supply Schemes',
      'UP PWD State Highway & Bridge Construction',
      'KGMU & SGPGI Medical Devices & Hospital Beds',
      'Police Modernization & Security Equipment',
      'School Desks, Stationary & Mid-Day Meal Utensils',
    ],
    localSeoKeywords: [
      'Tender consultant Lucknow',
      'UP eProcurement tender consultant Lucknow',
      'UP Jal Nigam tender bidding agency Lucknow',
      'GeM portal registration Lucknow Hazratganj Gomti Nagar',
      'Class 3 digital signature Lucknow',
      'ISO certificate consultant in Lucknow',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'How do you help contractors in UP Jal Nigam tenders?',
        a: 'Jal Nigam tenders have stringent pipe manufacturing specifications, third-party inspection (TPI) clauses, and bank guarantee requirements. We verify every statutory clause to ensure technical qualification review.',
      },
    ],
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    region: 'South',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Karnataka KPPP 2.0 (kppp.karnataka.gov.in) & GeM',
    keyAuthorities: [
      'Bruhat Bengaluru Mahanagara Palike (BBMP)',
      'Bangalore Water Supply and Sewerage Board (BWSSB)',
      'Bangalore Electricity Supply Company (BESCOM)',
      'Bangalore Development Authority (BDA)',
      'Karnataka State Police Housing Corp',
      'HAL, ISRO & DRDO Defense Labs Procurement',
    ],
    topSectors: [
      'Defense Aerospace Precision Machining Supplies',
      'IT Software Solutions, AI Systems & Data Centers',
      'BBMP White-Topping Roads & Flyovers',
      'BESCOM Electrical Grid & Substation Automation',
      'Hospital & Biotechnology Laboratory Instruments',
    ],
    localSeoKeywords: [
      'Tender consultant Bengaluru Bangalore',
      'KPPP portal tender consultant Bangalore',
      'BBMP tender bidding agency Bengaluru',
      'GeM portal consultant Bangalore Peenya Whitefield',
      'Class 3 DSC token Bangalore',
      'ISO certification consultant Bangalore',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you help vendors participate in KPPP 2.0 Karnataka tenders?',
        a: 'Yes, we assist vendors across Peenya, Whitefield, and Electronic City in registering on KPPP 2.0, uploading technical schedules, and securing BBMP, BWSSB, and BESCOM contracts.',
      },
    ],
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    region: 'South',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Telangana eProcurement (tender.telangana.gov.in) & GeM',
    keyAuthorities: [
      'Greater Hyderabad Municipal Corporation (GHMC)',
      'Hyderabad Metropolitan Development Authority (HMDA)',
      'TSSPDCL (Southern Power Distribution)',
      'TSIIC (Telangana State Industrial Infrastructure Corp)',
      'BDL, MIDHANI & DRDO Defense Units Hyderabad',
      'NIMS Hospital & Osmania General Hospital',
    ],
    topSectors: [
      'Pharmaceutical Products & Hospital Equipment',
      'Defense Missile & Heavy Alloy Manufacturing Supplies',
      'GHMC Strategic Road Development Plan (SRDP) Civil Works',
      'IT Cloud Infrastructure & Smart City Networking',
      'Solar Power & Electric Vehicle Charging Stations',
    ],
    localSeoKeywords: [
      'Tender consultant Hyderabad',
      'Telangana eProcurement consultant Hyderabad',
      'GHMC tender bidding agency Hyderabad Secunderabad',
      'GeM consultant Hyderabad Gachibowli Madhapur',
      'Class 3 DSC Hyderabad',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Can Hyderabad pharma manufacturers supply medicines on GeM?',
        a: 'Yes, Hyderabad is the pharma capital of India. We set up GeM OEM registrations with WHO-GMP and ISO 9001 validations to qualify for central CGHS, ESIC, and defense hospital medicine tenders.',
      },
    ],
  },
  {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'TN Tenders (tntenders.gov.in) & GeM 4.0',
    keyAuthorities: [
      'Greater Chennai Corporation (GCC)',
      'Chennai Metropolitan Water Supply (CMWSSB)',
      'TANGEDCO (Tamil Nadu Generation & Distribution)',
      'Chennai Port Authority & Kamarajar Port',
      'Southern Railway Headquarters Chennai',
      'Integral Coach Factory (ICF Perambur)',
    ],
    topSectors: [
      'Automotive Component & Electric Bus Supplies',
      'ICF Railway Coach Ancillary Parts & Fabrication',
      'GCC Stormwater Drains & Coastal Civil Construction',
      'Medical Devices for Rajiv Gandhi Govt General Hospital',
      'Port Handling Equipment & Marine Logistics',
    ],
    localSeoKeywords: [
      'Tender consultant Chennai',
      'TNTenders consultant Chennai Tamil Nadu',
      'GCC tender bidding agency Chennai',
      'ICF railway tender consultant Chennai',
      'GeM registration consultant Chennai Guindy Ambattur',
      'Class 3 DSC token Chennai',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you help suppliers bid on Integral Coach Factory (ICF) and Southern Railway tenders on IREPS?',
        a: 'Yes, IREPS railway bidding requires Class-3 DSC, vendor directory approval, and RDSO specification compliance. We handle the entire documentation and bidding process.',
      },
    ],
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    region: 'East',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'WB Tenders (wbtenders.gov.in) & GeM 4.0',
    keyAuthorities: [
      'Kolkata Municipal Corporation (KMC)',
      'Kolkata Metropolitan Development Authority (KMDA)',
      'WBSEDCL (State Electricity Distribution)',
      'Eastern Railway & South Eastern Railway Headquarters',
      'Syama Prasad Mookerjee Port Kolkata',
      'Garden Reach Shipbuilders & Engineers (GRSE)',
    ],
    topSectors: [
      'Shipbuilding Ancillary & Defense Marine Supplies',
      'KMC Water Supply & Road Restoration Projects',
      'Eastern Railway Rolling Stock & Track Maintenance',
      'Textile Jute Bags & Food Grain Packaging',
      'Hospital Medical Supplies & Nursing College Equipment',
    ],
    localSeoKeywords: [
      'Tender consultant Kolkata',
      'WBTenders consultant Kolkata West Bengal',
      'KMC tender bidding agency Kolkata',
      'Railway IREPS consultant Kolkata',
      'GeM consultant Kolkata Salt Lake Howrah',
      'Class 3 DSC token Kolkata',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you support defense suppliers for GRSE and Eastern Railway tenders?',
        a: 'Yes, we prepare specialized technical bids for marine engineering units, defense dockyards, and railway wagon suppliers across Kolkata and Howrah.',
      },
    ],
  },
  {
    id: 'indore',
    name: 'Indore',
    state: 'Madhya Pradesh', district: 'Indore', mainPincode: '452001', directoryCategory: 'Major City / Municipal Corp.',
    region: 'Central',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'MP Tenders (mptenders.gov.in) & GeM',
    keyAuthorities: [
      'Indore Municipal Corporation (IMC)',
      'Indore Development Authority (IDA)',
      'MPIDC (MP Industrial Development Corp Pithampur)',
      'MPPKVVCL (Indore Discom)',
      'Indore Smart City Development Ltd',
      'MY Hospital / MGM Medical College',
    ],
    topSectors: [
      'Solid Waste Management, Sweeping Machines & IMC Works',
      'Pithampur Automobile & Heavy Engineering Supplies',
      'Pharmaceutical Formulations & Medical Consumables',
      'Smart Road EPC & Metro Ancillary Civil Works',
      'Agricultural Equipment & Grain Storage Silos',
    ],
    localSeoKeywords: [
      'Tender consultant Indore',
      'IMC Indore tender bidding agency',
      'MP Tenders consultant Indore Madhya Pradesh',
      'GeM consultant Indore Pithampur Sanwer Road',
      'Class 3 DSC token Indore',
      'ISO 9001 certification Indore',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you assist with Indore Municipal Corporation (IMC) cleanliness and civil tenders?',
        a: 'Indore is ranked India’s cleanest city and operates state-of-the-art waste management and civil contracts. We review IMC qualification guidelines, EMD requirements, and submit error-free bids.',
      },
    ],
  },
  {
    id: 'bhopal',
    name: 'Bhopal',
    state: 'Madhya Pradesh', district: 'Bhopal', mainPincode: '462001', directoryCategory: 'Capital / Municipal Corp.',
    region: 'Central',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'MP Tenders (mptenders.gov.in) & GeM',
    keyAuthorities: [
      'Bhopal Municipal Corporation (BMC Bhopal)',
      'Bhopal Smart City Development Corp',
      'MP PWD Headquarters Bhopal',
      'MPMKVVCL (Central Discom)',
      'AIIMS Bhopal Central Medical Stores',
      'BHEL Bhopal Heavy Electrical Plant',
    ],
    topSectors: [
      'Heavy Electrical Turbine & Boiler Ancillary Supplies for BHEL',
      'AIIMS Bhopal Medical Devices & ICU Monitors',
      'MP PWD State Highway Construction',
      'Solar Rooftop Installations for Government Buildings',
      'Drinking Water Supply & Overhead Tanks',
    ],
    localSeoKeywords: [
      'Tender consultant Bhopal',
      'AIIMS Bhopal tender bidding agency',
      'BHEL Bhopal vendor enlistment tender consultant',
      'MP Tenders consultant Bhopal',
      'GeM consultant Bhopal MP Nagar Govindpura',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Can Govindpura industrial area suppliers get BHEL and AIIMS tender assistance?',
        a: 'Yes, we assist Bhopal engineering and medical supply units with vendor code enrollment, technical compliance, and GeM / MP Tenders bid filing.',
      },
    ],
  },
  {
    id: 'patna',
    name: 'Patna',
    state: 'Bihar',
    region: 'East',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: [
      'Road Construction Department Bihar (RCD)',
      'Bihar State Road Development Corp (BSRDC)',
      'PHED Bihar (Public Health Engineering Dept)',
      'Patna Municipal Corporation (PMC)',
      'AIIMS Patna & PMCH Hospital',
      'Bihar State Power Holding Company (BSPHCL)',
    ],
    topSectors: [
      'Rural & State Road Works, Bridges & Culverts',
      'Piped Drinking Water Schemes (Har Ghar Jal)',
      'Hospital Beds, Oxygen Plants & Diagnostic Equipment',
      'School Uniforms, Bags & Educational Books',
      'Power Transmission Towers & Distribution Lines',
    ],
    localSeoKeywords: [
      'Tender consultant Patna',
      'Bihar eProc 2 tender consultant Patna',
      'PHED Bihar tender bidding agency Patna',
      'GeM portal consultant Patna Fraser Road Bailey Road',
      'Class 3 DSC token Patna',
      'ISO certification Patna',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'How does Bihar eProc 2.0 bidding work for contractors in Patna?',
        a: 'Bihar eProc 2.0 requires active Class-3 DSC registration, proper tender document encryption, and meeting BSRDC / RCD turnover criteria. We assist contractors across Bihar with complete paperwork.',
      },
    ],
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    state: 'Chandigarh (UT)',
    district: 'Chandigarh', mainPincode: '160001', directoryCategory: 'Capital (UT)',
    region: 'North',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Chandigarh Administration eProc, Punjab & Haryana Tenders',
    keyAuthorities: [
      'Chandigarh Municipal Corporation (MCC)',
      'Chandigarh Administration Engineering Dept',
      'PGIMER Chandigarh Central Medical Stores',
      'Punjab PWD & Haryana PWD Headquarters',
      'Western Command Indian Army Chandimandir',
    ],
    topSectors: [
      'PGIMER Hospital Advanced ICU Equipment',
      'Western Command Defense Military Contracts',
      'Smart City Surveillance & Urban Civil Maintenance',
      'Institutional Furniture & Laboratory Supplies',
      'Electrical Discom Transformers & Substation EPC',
    ],
    localSeoKeywords: [
      'Tender consultant Chandigarh',
      'PGIMER tender bidding agency Chandigarh',
      'Chandigarh Municipal Corporation tender consultant',
      'GeM consultant Chandigarh Sector 17 Sector 34 Mohali Panchkula',
      'Class 3 DSC token Chandigarh',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you help vendors bid on PGIMER medical tenders and Western Command defense bids?',
        a: 'Yes, PGIMER is one of northern India’s premier institutions. We help manufacturers qualify their medical equipment specifications and handle defense tender security protocols.',
      },
    ],
  },
  {
    id: 'guwahati',
    name: 'Guwahati',
    state: 'Assam & North East',
    region: 'North East',
    isMajorHub: true,
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Assam eTenders (assamtenders.gov.in) & GeM',
    keyAuthorities: [
      'Guwahati Municipal Corporation (GMC)',
      'Guwahati Metropolitan Development Authority (GMDA)',
      'Assam PWD (Roads & NH Division)',
      'APDCL (Assam Power Distribution)',
      'AIIMS Guwahati & Gauhati Medical College',
      'Northeast Frontier Railway (NFR Maligaon)',
    ],
    topSectors: [
      'Hill Roads, Bridges & Flood Embankment Civil Works',
      'NF Railway Track Renewal & Rolling Stock Supplies',
      'AIIMS Guwahati Healthcare Consumables',
      'Tea Processing Machinery & Agro Supplies',
      'Solar Mini-Grids & Rural Electrification',
    ],
    localSeoKeywords: [
      'Tender consultant Guwahati Assam',
      'Assam eTenders bidding agency Guwahati',
      'NFR railway tender consultant Guwahati',
      'GeM portal consultant Guwahati GS Road Paltan Bazaar',
      'Class 3 DSC Guwahati',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Can Northeast contractors participate in NF Railway and Assam PWD tenders through your consultancy?',
        a: 'Yes, we provide complete online and remote guidance for contractors across Assam, Meghalaya, Arunachal, and Nagaland with portal mapping, Class-3 DSC, and bid preparation.',
      },
    ],
  },
  {
    id: 'ranchi',
    name: 'Ranchi',
    state: 'Jharkhand',
    region: 'East',
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM',
    keyAuthorities: [
      'Jharkhand PWD',
      'JUIDCO (Jharkhand Urban Infrastructure Dev Co)',
      'Ranchi Municipal Corporation (RMC)',
      'Central Coalfields Ltd (CCL Headquarters)',
      'RIMS Hospital Ranchi',
      'MECON & SAIL Ranchi Offices',
    ],
    topSectors: [
      'Coal Mining Equipment, Dumper Hiring & Conveyors',
      'Urban Road & Water Treatment Projects',
      'Hospital Medical Devices for RIMS',
      'Security Guards for Public Sector Mines',
    ],
    localSeoKeywords: [
      'Tender consultant Ranchi',
      'CCL Coalfields tender consultant Ranchi',
      'Jharkhand tenders bidding agency Ranchi',
      'GeM consultant Ranchi Main Road',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you help contractors with Central Coalfields Limited (CCL) mining tenders?',
        a: 'Yes, we assist mining contractors, logistics firms, and earthmoving machinery suppliers with Coal India / CCL e-tendering standards.',
      },
    ],
  },
  {
    id: 'bhubaneswar',
    name: 'Bhubaneswar',
    state: 'Odisha',
    region: 'East',
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: [
      'Bhubaneswar Municipal Corporation (BMC)',
      'Bhubaneswar Development Authority (BDA)',
      'Odisha Mining Corporation (OMC)',
      'AIIMS Bhubaneswar',
      'OPTCL & GRIDCO (Power Transmission)',
      'East Coast Railway Headquarters (Bhubaneswar)',
    ],
    topSectors: [
      'Mining Equipment, Spares & Mineral Haulage',
      'AIIMS Bhubaneswar Medical Instruments',
      'East Coast Railway Track Equipment & Signalling',
      'Disaster-Resilient Coastal Civil Structures',
    ],
    localSeoKeywords: [
      'Tender consultant Bhubaneswar',
      'Tenders Odisha consultant Bhubaneswar',
      'AIIMS Bhubaneswar tender agency',
      'GeM consultant Bhubaneswar Saheed Nagar Nayapalli',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'How do you support contractors in Odisha Mining Corp and AIIMS tenders?',
        a: 'We review specific qualifying requirements, EMD exemptions, and financial solvency criteria for smooth bid qualification.',
      },
    ],
  },
  {
    id: 'dehradun',
    name: 'Dehradun',
    state: 'Uttarakhand',
    region: 'North',
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'Uttarakhand e-Tenders (uktenders.gov.in) & GeM',
    keyAuthorities: [
      'Uttarakhand PWD Headquarters',
      'Dehradun Municipal Corporation (Nagar Nigam)',
      'AIIMS Rishikesh Medical Procurement',
      'ONGC Central Corporate Office Dehradun',
      'Uttarakhand Peyjal Nigam',
    ],
    topSectors: [
      'Hilly Mountain Road Civil Construction & Bridges',
      'AIIMS Rishikesh Hospital Consumables',
      'Peyjal Nigam Gravity Water Schemes',
      'Forest & Eco-Tourism Infrastructure',
    ],
    localSeoKeywords: [
      'Tender consultant Dehradun',
      'AIIMS Rishikesh tender bidding agency',
      'Uttarakhand eTenders consultant Dehradun Rajpur Road',
      'GeM consultant Dehradun',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Do you assist with AIIMS Rishikesh and Uttarakhand PWD mountain road tenders?',
        a: 'Yes, we prepare bids matching hill terrain technical requirements, high-altitude equipment specifications, and AIIMS medical procurement norms.',
      },
    ],
  },
  {
    id: 'raipur',
    name: 'Raipur',
    state: 'Chhattisgarh',
    region: 'Central',
    activeTendersEstimate: 'Check the relevant live procurement portal for current opportunities',
    portal: 'CG eProc (eproc.cgstate.gov.in) & GeM',
    keyAuthorities: [
      'Raipur Municipal Corporation (RMC)',
      'Nava Raipur Atal Nagar Vikas Pradhikaran (NRDA)',
      'Chhattisgarh State Power Distribution (CSPDCL)',
      'AIIMS Raipur Central Stores',
      'Chhattisgarh PWD',
    ],
    topSectors: [
      'Nava Raipur Smart City Civil & Electrical EPC',
      'CSPDCL Transformers & Power Cabling',
      'AIIMS Raipur Healthcare Devices & Beds',
      'Heavy Earthmoving Spares for Mineral Transport',
    ],
    localSeoKeywords: [
      'Tender consultant Raipur Chhattisgarh',
      'CG eProc tender consultant Raipur',
      'AIIMS Raipur tender bidding agency',
      'GeM consultant Raipur Pandri Telibandha',
    ],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      {
        q: 'Can Chhattisgarh contractors get remote bid assistance from Ahmedabad headquarters?',
        a: 'Yes, 95% of e-tendering is managed through secure cloud encryption and AnyDesk. We have assisted numerous contractors in Raipur and Bhilai in winning lucrative tenders.',
      },
    ],
  },
  {
    id: 'bhavnagar', name: 'Bhavnagar', state: 'Gujarat', district: 'Bhavnagar', mainPincode: '364001', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bhavnagar', 'Tender bidding consultancy Bhavnagar Gujarat', 'GeM tender consultant Bhavnagar', 'Gujarat e-tender bid assistance Bhavnagar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bhavnagar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bhavnagar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bhavnagar is not claimed.' }
    ]
  },
  {
    id: 'jamnagar', name: 'Jamnagar', state: 'Gujarat', district: 'Jamnagar', mainPincode: '361001', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Jamnagar', 'Tender bidding consultancy Jamnagar Gujarat', 'GeM tender consultant Jamnagar', 'Gujarat e-tender bid assistance Jamnagar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Jamnagar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Jamnagar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Jamnagar is not claimed.' }
    ]
  },
  {
    id: 'junagadh', name: 'Junagadh', state: 'Gujarat', district: 'Junagadh', mainPincode: '362001', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Junagadh', 'Tender bidding consultancy Junagadh Gujarat', 'GeM tender consultant Junagadh', 'Gujarat e-tender bid assistance Junagadh'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Junagadh?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Junagadh?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Junagadh is not claimed.' }
    ]
  },
  {
    id: 'anand', name: 'Anand', state: 'Gujarat', district: 'Anand', mainPincode: '388001', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Anand', 'Tender bidding consultancy Anand Gujarat', 'GeM tender consultant Anand', 'Gujarat e-tender bid assistance Anand'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Anand?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Anand?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Anand is not claimed.' }
    ]
  },
  {
    id: 'gandhidham', name: 'Gandhidham', state: 'Gujarat', district: 'Kutch', mainPincode: '370201', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Gandhidham', 'Tender bidding consultancy Gandhidham Gujarat', 'GeM tender consultant Gandhidham', 'Gujarat e-tender bid assistance Gandhidham'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Gandhidham?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Gandhidham?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Gandhidham is not claimed.' }
    ]
  },
  {
    id: 'mehsana', name: 'Mehsana', state: 'Gujarat', district: 'Mehsana', mainPincode: '384001', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Mehsana', 'Tender bidding consultancy Mehsana Gujarat', 'GeM tender consultant Mehsana', 'Gujarat e-tender bid assistance Mehsana'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Mehsana?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Mehsana?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Mehsana is not claimed.' }
    ]
  },
  {
    id: 'morbi', name: 'Morbi', state: 'Gujarat', district: 'Morbi', mainPincode: '363641', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Morbi', 'Tender bidding consultancy Morbi Gujarat', 'GeM tender consultant Morbi', 'Gujarat e-tender bid assistance Morbi'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Morbi?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Morbi?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Morbi is not claimed.' }
    ]
  },
  {
    id: 'nadiad', name: 'Nadiad', state: 'Gujarat', district: 'Kheda', mainPincode: '387001', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Nadiad', 'Tender bidding consultancy Nadiad Gujarat', 'GeM tender consultant Nadiad', 'Gujarat e-tender bid assistance Nadiad'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Nadiad?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Nadiad?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Nadiad is not claimed.' }
    ]
  },
  {
    id: 'navsari', name: 'Navsari', state: 'Gujarat', district: 'Navsari', mainPincode: '396445', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Navsari', 'Tender bidding consultancy Navsari Gujarat', 'GeM tender consultant Navsari', 'Gujarat e-tender bid assistance Navsari'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Navsari?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Navsari?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Navsari is not claimed.' }
    ]
  },
  {
    id: 'porbandar', name: 'Porbandar', state: 'Gujarat', district: 'Porbandar', mainPincode: '360575', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Porbandar', 'Tender bidding consultancy Porbandar Gujarat', 'GeM tender consultant Porbandar', 'Gujarat e-tender bid assistance Porbandar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Porbandar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Porbandar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Porbandar is not claimed.' }
    ]
  },
  {
    id: 'surendranagar', name: 'Surendranagar', state: 'Gujarat', district: 'Surendranagar', mainPincode: '363001', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Surendranagar', 'Tender bidding consultancy Surendranagar Gujarat', 'GeM tender consultant Surendranagar', 'Gujarat e-tender bid assistance Surendranagar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Surendranagar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Surendranagar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Surendranagar is not claimed.' }
    ]
  },
  {
    id: 'vapi', name: 'Vapi', state: 'Gujarat', district: 'Valsad', mainPincode: '396191', directoryCategory: 'Municipal Corp.', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Vapi', 'Tender bidding consultancy Vapi Gujarat', 'GeM tender consultant Vapi', 'Gujarat e-tender bid assistance Vapi'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Vapi?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Vapi?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Vapi is not claimed.' }
    ]
  },
  {
    id: 'ahwa', name: 'Ahwa', state: 'Gujarat', district: 'Dang', mainPincode: '394710', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Ahwa', 'Tender bidding consultancy Ahwa Gujarat', 'GeM tender consultant Ahwa', 'Gujarat e-tender bid assistance Ahwa'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Ahwa?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Ahwa?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Ahwa is not claimed.' }
    ]
  },
  {
    id: 'amreli', name: 'Amreli', state: 'Gujarat', district: 'Amreli', mainPincode: '365601', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Amreli', 'Tender bidding consultancy Amreli Gujarat', 'GeM tender consultant Amreli', 'Gujarat e-tender bid assistance Amreli'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Amreli?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Amreli?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Amreli is not claimed.' }
    ]
  },
  {
    id: 'bharuch', name: 'Bharuch', state: 'Gujarat', district: 'Bharuch', mainPincode: '392001', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bharuch', 'Tender bidding consultancy Bharuch Gujarat', 'GeM tender consultant Bharuch', 'Gujarat e-tender bid assistance Bharuch'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bharuch?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bharuch?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bharuch is not claimed.' }
    ]
  },
  {
    id: 'bhuj', name: 'Bhuj', state: 'Gujarat', district: 'Kutch', mainPincode: '370001', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bhuj', 'Tender bidding consultancy Bhuj Gujarat', 'GeM tender consultant Bhuj', 'Gujarat e-tender bid assistance Bhuj'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bhuj?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bhuj?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bhuj is not claimed.' }
    ]
  },
  {
    id: 'botad', name: 'Botad', state: 'Gujarat', district: 'Botad', mainPincode: '364710', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Botad', 'Tender bidding consultancy Botad Gujarat', 'GeM tender consultant Botad', 'Gujarat e-tender bid assistance Botad'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Botad?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Botad?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Botad is not claimed.' }
    ]
  },
  {
    id: 'chhota-udepur', name: 'Chhota Udepur', state: 'Gujarat', district: 'Chhota Udepur', mainPincode: '391165', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Chhota Udepur', 'Tender bidding consultancy Chhota Udepur Gujarat', 'GeM tender consultant Chhota Udepur', 'Gujarat e-tender bid assistance Chhota Udepur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Chhota Udepur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Chhota Udepur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Chhota Udepur is not claimed.' }
    ]
  },
  {
    id: 'dahod', name: 'Dahod', state: 'Gujarat', district: 'Dahod', mainPincode: '389151', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Dahod', 'Tender bidding consultancy Dahod Gujarat', 'GeM tender consultant Dahod', 'Gujarat e-tender bid assistance Dahod'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Dahod?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Dahod?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Dahod is not claimed.' }
    ]
  },
  {
    id: 'godhra', name: 'Godhra', state: 'Gujarat', district: 'Panchmahal', mainPincode: '389001', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Godhra', 'Tender bidding consultancy Godhra Gujarat', 'GeM tender consultant Godhra', 'Gujarat e-tender bid assistance Godhra'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Godhra?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Godhra?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Godhra is not claimed.' }
    ]
  },
  {
    id: 'himmatnagar', name: 'Himmatnagar', state: 'Gujarat', district: 'Sabarkantha', mainPincode: '383001', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Himmatnagar', 'Tender bidding consultancy Himmatnagar Gujarat', 'GeM tender consultant Himmatnagar', 'Gujarat e-tender bid assistance Himmatnagar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Himmatnagar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Himmatnagar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Himmatnagar is not claimed.' }
    ]
  },
  {
    id: 'khambhaliya', name: 'Khambhaliya', state: 'Gujarat', district: 'Devbhumi Dwarka', mainPincode: '361305', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Khambhaliya', 'Tender bidding consultancy Khambhaliya Gujarat', 'GeM tender consultant Khambhaliya', 'Gujarat e-tender bid assistance Khambhaliya'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Khambhaliya?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Khambhaliya?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Khambhaliya is not claimed.' }
    ]
  },
  {
    id: 'lunawada', name: 'Lunawada', state: 'Gujarat', district: 'Mahisagar', mainPincode: '389230', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Lunawada', 'Tender bidding consultancy Lunawada Gujarat', 'GeM tender consultant Lunawada', 'Gujarat e-tender bid assistance Lunawada'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Lunawada?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Lunawada?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Lunawada is not claimed.' }
    ]
  },
  {
    id: 'modasa', name: 'Modasa', state: 'Gujarat', district: 'Aravalli', mainPincode: '383315', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Modasa', 'Tender bidding consultancy Modasa Gujarat', 'GeM tender consultant Modasa', 'Gujarat e-tender bid assistance Modasa'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Modasa?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Modasa?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Modasa is not claimed.' }
    ]
  },
  {
    id: 'palanpur', name: 'Palanpur', state: 'Gujarat', district: 'Banaskantha', mainPincode: '385001', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Palanpur', 'Tender bidding consultancy Palanpur Gujarat', 'GeM tender consultant Palanpur', 'Gujarat e-tender bid assistance Palanpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Palanpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Palanpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Palanpur is not claimed.' }
    ]
  },
  {
    id: 'patan', name: 'Patan', state: 'Gujarat', district: 'Patan', mainPincode: '384265', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Patan', 'Tender bidding consultancy Patan Gujarat', 'GeM tender consultant Patan', 'Gujarat e-tender bid assistance Patan'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Patan?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Patan?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Patan is not claimed.' }
    ]
  },
  {
    id: 'rajpipla', name: 'Rajpipla', state: 'Gujarat', district: 'Narmada', mainPincode: '393145', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Rajpipla', 'Tender bidding consultancy Rajpipla Gujarat', 'GeM tender consultant Rajpipla', 'Gujarat e-tender bid assistance Rajpipla'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Rajpipla?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Rajpipla?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Rajpipla is not claimed.' }
    ]
  },
  {
    id: 'tharad', name: 'Tharad', state: 'Gujarat', district: 'Vav-Tharad', mainPincode: '385565', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Tharad', 'Tender bidding consultancy Tharad Gujarat', 'GeM tender consultant Tharad', 'Gujarat e-tender bid assistance Tharad'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Tharad?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Tharad?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Tharad is not claimed.' }
    ]
  },
  {
    id: 'valsad', name: 'Valsad', state: 'Gujarat', district: 'Valsad', mainPincode: '396001', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Valsad', 'Tender bidding consultancy Valsad Gujarat', 'GeM tender consultant Valsad', 'Gujarat e-tender bid assistance Valsad'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Valsad?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Valsad?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Valsad is not claimed.' }
    ]
  },
  {
    id: 'veraval', name: 'Veraval', state: 'Gujarat', district: 'Gir Somnath', mainPincode: '362265', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Veraval', 'Tender bidding consultancy Veraval Gujarat', 'GeM tender consultant Veraval', 'Gujarat e-tender bid assistance Veraval'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Veraval?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Veraval?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Veraval is not claimed.' }
    ]
  },
  {
    id: 'vyara', name: 'Vyara', state: 'Gujarat', district: 'Tapi', mainPincode: '394650', directoryCategory: 'District HQ', region: 'West',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Gujarat nProcure & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Gujarat state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Vyara', 'Tender bidding consultancy Vyara Gujarat', 'GeM tender consultant Vyara', 'Gujarat e-tender bid assistance Vyara'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Vyara?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Vyara?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Vyara is not claimed.' }
    ]
  },
  {
    id: 'kota', name: 'Kota', state: 'Rajasthan', district: 'Kota', mainPincode: '324001', directoryCategory: 'Major City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Kota', 'Tender bidding consultancy Kota Rajasthan', 'GeM tender consultant Kota', 'Rajasthan e-tender bid assistance Kota'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Kota?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Kota?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Kota is not claimed.' }
    ]
  },
  {
    id: 'bikaner', name: 'Bikaner', state: 'Rajasthan', district: 'Bikaner', mainPincode: '334001', directoryCategory: 'Major City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bikaner', 'Tender bidding consultancy Bikaner Rajasthan', 'GeM tender consultant Bikaner', 'Rajasthan e-tender bid assistance Bikaner'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bikaner?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bikaner?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bikaner is not claimed.' }
    ]
  },
  {
    id: 'ajmer', name: 'Ajmer', state: 'Rajasthan', district: 'Ajmer', mainPincode: '305001', directoryCategory: 'Major City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Ajmer', 'Tender bidding consultancy Ajmer Rajasthan', 'GeM tender consultant Ajmer', 'Rajasthan e-tender bid assistance Ajmer'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Ajmer?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Ajmer?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Ajmer is not claimed.' }
    ]
  },
  {
    id: 'udaipur', name: 'Udaipur', state: 'Rajasthan', district: 'Udaipur', mainPincode: '313001', directoryCategory: 'Major City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Udaipur', 'Tender bidding consultancy Udaipur Rajasthan', 'GeM tender consultant Udaipur', 'Rajasthan e-tender bid assistance Udaipur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Udaipur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Udaipur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Udaipur is not claimed.' }
    ]
  },
  {
    id: 'bharatpur', name: 'Bharatpur', state: 'Rajasthan', district: 'Bharatpur', mainPincode: '321001', directoryCategory: 'Major City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bharatpur', 'Tender bidding consultancy Bharatpur Rajasthan', 'GeM tender consultant Bharatpur', 'Rajasthan e-tender bid assistance Bharatpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bharatpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bharatpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bharatpur is not claimed.' }
    ]
  },
  {
    id: 'alwar', name: 'Alwar', state: 'Rajasthan', district: 'Alwar', mainPincode: '301001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Alwar', 'Tender bidding consultancy Alwar Rajasthan', 'GeM tender consultant Alwar', 'Rajasthan e-tender bid assistance Alwar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Alwar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Alwar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Alwar is not claimed.' }
    ]
  },
  {
    id: 'bhilwara', name: 'Bhilwara', state: 'Rajasthan', district: 'Bhilwara', mainPincode: '311001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bhilwara', 'Tender bidding consultancy Bhilwara Rajasthan', 'GeM tender consultant Bhilwara', 'Rajasthan e-tender bid assistance Bhilwara'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bhilwara?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bhilwara?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bhilwara is not claimed.' }
    ]
  },
  {
    id: 'sikar', name: 'Sikar', state: 'Rajasthan', district: 'Sikar', mainPincode: '332001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sikar', 'Tender bidding consultancy Sikar Rajasthan', 'GeM tender consultant Sikar', 'Rajasthan e-tender bid assistance Sikar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sikar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sikar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sikar is not claimed.' }
    ]
  },
  {
    id: 'pali', name: 'Pali', state: 'Rajasthan', district: 'Pali', mainPincode: '306401', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Pali', 'Tender bidding consultancy Pali Rajasthan', 'GeM tender consultant Pali', 'Rajasthan e-tender bid assistance Pali'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Pali?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Pali?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Pali is not claimed.' }
    ]
  },
  {
    id: 'sri-ganganagar', name: 'Sri Ganganagar', state: 'Rajasthan', district: 'Sri Ganganagar', mainPincode: '335001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sri Ganganagar', 'Tender bidding consultancy Sri Ganganagar Rajasthan', 'GeM tender consultant Sri Ganganagar', 'Rajasthan e-tender bid assistance Sri Ganganagar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sri Ganganagar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sri Ganganagar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sri Ganganagar is not claimed.' }
    ]
  },
  {
    id: 'hanumangarh', name: 'Hanumangarh', state: 'Rajasthan', district: 'Hanumangarh', mainPincode: '335513', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Hanumangarh', 'Tender bidding consultancy Hanumangarh Rajasthan', 'GeM tender consultant Hanumangarh', 'Rajasthan e-tender bid assistance Hanumangarh'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Hanumangarh?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Hanumangarh?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Hanumangarh is not claimed.' }
    ]
  },
  {
    id: 'churu', name: 'Churu', state: 'Rajasthan', district: 'Churu', mainPincode: '331001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Churu', 'Tender bidding consultancy Churu Rajasthan', 'GeM tender consultant Churu', 'Rajasthan e-tender bid assistance Churu'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Churu?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Churu?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Churu is not claimed.' }
    ]
  },
  {
    id: 'jhunjhunu', name: 'Jhunjhunu', state: 'Rajasthan', district: 'Jhunjhunu', mainPincode: '333001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Jhunjhunu', 'Tender bidding consultancy Jhunjhunu Rajasthan', 'GeM tender consultant Jhunjhunu', 'Rajasthan e-tender bid assistance Jhunjhunu'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Jhunjhunu?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Jhunjhunu?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Jhunjhunu is not claimed.' }
    ]
  },
  {
    id: 'nagaur', name: 'Nagaur', state: 'Rajasthan', district: 'Nagaur', mainPincode: '341001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Nagaur', 'Tender bidding consultancy Nagaur Rajasthan', 'GeM tender consultant Nagaur', 'Rajasthan e-tender bid assistance Nagaur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Nagaur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Nagaur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Nagaur is not claimed.' }
    ]
  },
  {
    id: 'barmer', name: 'Barmer', state: 'Rajasthan', district: 'Barmer', mainPincode: '344001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Barmer', 'Tender bidding consultancy Barmer Rajasthan', 'GeM tender consultant Barmer', 'Rajasthan e-tender bid assistance Barmer'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Barmer?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Barmer?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Barmer is not claimed.' }
    ]
  },
  {
    id: 'jaisalmer', name: 'Jaisalmer', state: 'Rajasthan', district: 'Jaisalmer', mainPincode: '345001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Jaisalmer', 'Tender bidding consultancy Jaisalmer Rajasthan', 'GeM tender consultant Jaisalmer', 'Rajasthan e-tender bid assistance Jaisalmer'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Jaisalmer?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Jaisalmer?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Jaisalmer is not claimed.' }
    ]
  },
  {
    id: 'jalore', name: 'Jalore', state: 'Rajasthan', district: 'Jalore', mainPincode: '343001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Jalore', 'Tender bidding consultancy Jalore Rajasthan', 'GeM tender consultant Jalore', 'Rajasthan e-tender bid assistance Jalore'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Jalore?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Jalore?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Jalore is not claimed.' }
    ]
  },
  {
    id: 'sirohi', name: 'Sirohi', state: 'Rajasthan', district: 'Sirohi', mainPincode: '307001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sirohi', 'Tender bidding consultancy Sirohi Rajasthan', 'GeM tender consultant Sirohi', 'Rajasthan e-tender bid assistance Sirohi'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sirohi?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sirohi?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sirohi is not claimed.' }
    ]
  },
  {
    id: 'chittorgarh', name: 'Chittorgarh', state: 'Rajasthan', district: 'Chittorgarh', mainPincode: '312001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Chittorgarh', 'Tender bidding consultancy Chittorgarh Rajasthan', 'GeM tender consultant Chittorgarh', 'Rajasthan e-tender bid assistance Chittorgarh'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Chittorgarh?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Chittorgarh?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Chittorgarh is not claimed.' }
    ]
  },
  {
    id: 'rajsamand', name: 'Rajsamand', state: 'Rajasthan', district: 'Rajsamand', mainPincode: '313324', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Rajsamand', 'Tender bidding consultancy Rajsamand Rajasthan', 'GeM tender consultant Rajsamand', 'Rajasthan e-tender bid assistance Rajsamand'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Rajsamand?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Rajsamand?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Rajsamand is not claimed.' }
    ]
  },
  {
    id: 'dungarpur', name: 'Dungarpur', state: 'Rajasthan', district: 'Dungarpur', mainPincode: '314001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Dungarpur', 'Tender bidding consultancy Dungarpur Rajasthan', 'GeM tender consultant Dungarpur', 'Rajasthan e-tender bid assistance Dungarpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Dungarpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Dungarpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Dungarpur is not claimed.' }
    ]
  },
  {
    id: 'banswara', name: 'Banswara', state: 'Rajasthan', district: 'Banswara', mainPincode: '327001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Banswara', 'Tender bidding consultancy Banswara Rajasthan', 'GeM tender consultant Banswara', 'Rajasthan e-tender bid assistance Banswara'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Banswara?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Banswara?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Banswara is not claimed.' }
    ]
  },
  {
    id: 'pratapgarh', name: 'Pratapgarh', state: 'Rajasthan', district: 'Pratapgarh', mainPincode: '312605', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Pratapgarh', 'Tender bidding consultancy Pratapgarh Rajasthan', 'GeM tender consultant Pratapgarh', 'Rajasthan e-tender bid assistance Pratapgarh'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Pratapgarh?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Pratapgarh?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Pratapgarh is not claimed.' }
    ]
  },
  {
    id: 'dausa', name: 'Dausa', state: 'Rajasthan', district: 'Dausa', mainPincode: '303303', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Dausa', 'Tender bidding consultancy Dausa Rajasthan', 'GeM tender consultant Dausa', 'Rajasthan e-tender bid assistance Dausa'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Dausa?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Dausa?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Dausa is not claimed.' }
    ]
  },
  {
    id: 'tonk', name: 'Tonk', state: 'Rajasthan', district: 'Tonk', mainPincode: '304001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Tonk', 'Tender bidding consultancy Tonk Rajasthan', 'GeM tender consultant Tonk', 'Rajasthan e-tender bid assistance Tonk'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Tonk?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Tonk?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Tonk is not claimed.' }
    ]
  },
  {
    id: 'sawai-madhopur', name: 'Sawai Madhopur', state: 'Rajasthan', district: 'Sawai Madhopur', mainPincode: '322001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sawai Madhopur', 'Tender bidding consultancy Sawai Madhopur Rajasthan', 'GeM tender consultant Sawai Madhopur', 'Rajasthan e-tender bid assistance Sawai Madhopur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sawai Madhopur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sawai Madhopur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sawai Madhopur is not claimed.' }
    ]
  },
  {
    id: 'karauli', name: 'Karauli', state: 'Rajasthan', district: 'Karauli', mainPincode: '322241', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Karauli', 'Tender bidding consultancy Karauli Rajasthan', 'GeM tender consultant Karauli', 'Rajasthan e-tender bid assistance Karauli'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Karauli?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Karauli?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Karauli is not claimed.' }
    ]
  },
  {
    id: 'dholpur', name: 'Dholpur', state: 'Rajasthan', district: 'Dholpur', mainPincode: '328001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Dholpur', 'Tender bidding consultancy Dholpur Rajasthan', 'GeM tender consultant Dholpur', 'Rajasthan e-tender bid assistance Dholpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Dholpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Dholpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Dholpur is not claimed.' }
    ]
  },
  {
    id: 'bundi', name: 'Bundi', state: 'Rajasthan', district: 'Bundi', mainPincode: '323001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bundi', 'Tender bidding consultancy Bundi Rajasthan', 'GeM tender consultant Bundi', 'Rajasthan e-tender bid assistance Bundi'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bundi?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bundi?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bundi is not claimed.' }
    ]
  },
  {
    id: 'baran', name: 'Baran', state: 'Rajasthan', district: 'Baran', mainPincode: '325205', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Baran', 'Tender bidding consultancy Baran Rajasthan', 'GeM tender consultant Baran', 'Rajasthan e-tender bid assistance Baran'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Baran?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Baran?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Baran is not claimed.' }
    ]
  },
  {
    id: 'jhalawar', name: 'Jhalawar', state: 'Rajasthan', district: 'Jhalawar', mainPincode: '326001', directoryCategory: 'District HQ / City', region: 'North',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Rajasthan SPPP / eProc & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Rajasthan state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Jhalawar', 'Tender bidding consultancy Jhalawar Rajasthan', 'GeM tender consultant Jhalawar', 'Rajasthan e-tender bid assistance Jhalawar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Jhalawar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Jhalawar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Jhalawar is not claimed.' }
    ]
  },
  {
    id: 'jabalpur', name: 'Jabalpur', state: 'Madhya Pradesh', district: 'Jabalpur', mainPincode: '482001', directoryCategory: 'Major City / Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Jabalpur', 'Tender bidding consultancy Jabalpur Madhya Pradesh', 'GeM tender consultant Jabalpur', 'Madhya Pradesh e-tender bid assistance Jabalpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Jabalpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Jabalpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Jabalpur is not claimed.' }
    ]
  },
  {
    id: 'gwalior', name: 'Gwalior', state: 'Madhya Pradesh', district: 'Gwalior', mainPincode: '474001', directoryCategory: 'Major City / Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Gwalior', 'Tender bidding consultancy Gwalior Madhya Pradesh', 'GeM tender consultant Gwalior', 'Madhya Pradesh e-tender bid assistance Gwalior'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Gwalior?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Gwalior?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Gwalior is not claimed.' }
    ]
  },
  {
    id: 'ujjain', name: 'Ujjain', state: 'Madhya Pradesh', district: 'Ujjain', mainPincode: '456001', directoryCategory: 'Major City / Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Ujjain', 'Tender bidding consultancy Ujjain Madhya Pradesh', 'GeM tender consultant Ujjain', 'Madhya Pradesh e-tender bid assistance Ujjain'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Ujjain?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Ujjain?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Ujjain is not claimed.' }
    ]
  },
  {
    id: 'sagar', name: 'Sagar', state: 'Madhya Pradesh', district: 'Sagar', mainPincode: '470001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sagar', 'Tender bidding consultancy Sagar Madhya Pradesh', 'GeM tender consultant Sagar', 'Madhya Pradesh e-tender bid assistance Sagar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sagar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sagar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sagar is not claimed.' }
    ]
  },
  {
    id: 'dewas', name: 'Dewas', state: 'Madhya Pradesh', district: 'Dewas', mainPincode: '455001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Dewas', 'Tender bidding consultancy Dewas Madhya Pradesh', 'GeM tender consultant Dewas', 'Madhya Pradesh e-tender bid assistance Dewas'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Dewas?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Dewas?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Dewas is not claimed.' }
    ]
  },
  {
    id: 'satna', name: 'Satna', state: 'Madhya Pradesh', district: 'Satna', mainPincode: '485001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Satna', 'Tender bidding consultancy Satna Madhya Pradesh', 'GeM tender consultant Satna', 'Madhya Pradesh e-tender bid assistance Satna'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Satna?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Satna?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Satna is not claimed.' }
    ]
  },
  {
    id: 'ratlam', name: 'Ratlam', state: 'Madhya Pradesh', district: 'Ratlam', mainPincode: '457001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Ratlam', 'Tender bidding consultancy Ratlam Madhya Pradesh', 'GeM tender consultant Ratlam', 'Madhya Pradesh e-tender bid assistance Ratlam'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Ratlam?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Ratlam?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Ratlam is not claimed.' }
    ]
  },
  {
    id: 'rewa', name: 'Rewa', state: 'Madhya Pradesh', district: 'Rewa', mainPincode: '486001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Rewa', 'Tender bidding consultancy Rewa Madhya Pradesh', 'GeM tender consultant Rewa', 'Madhya Pradesh e-tender bid assistance Rewa'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Rewa?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Rewa?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Rewa is not claimed.' }
    ]
  },
  {
    id: 'katni', name: 'Katni', state: 'Madhya Pradesh', district: 'Katni', mainPincode: '483501', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Katni', 'Tender bidding consultancy Katni Madhya Pradesh', 'GeM tender consultant Katni', 'Madhya Pradesh e-tender bid assistance Katni'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Katni?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Katni?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Katni is not claimed.' }
    ]
  },
  {
    id: 'singrauli-waidhan', name: 'Singrauli (Waidhan)', state: 'Madhya Pradesh', district: 'Singrauli (Waidhan)', mainPincode: '486886', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Singrauli (Waidhan)', 'Tender bidding consultancy Singrauli (Waidhan) Madhya Pradesh', 'GeM tender consultant Singrauli (Waidhan)', 'Madhya Pradesh e-tender bid assistance Singrauli (Waidhan)'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Singrauli (Waidhan)?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Singrauli (Waidhan)?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Singrauli (Waidhan) is not claimed.' }
    ]
  },
  {
    id: 'burhanpur', name: 'Burhanpur', state: 'Madhya Pradesh', district: 'Burhanpur', mainPincode: '450331', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Burhanpur', 'Tender bidding consultancy Burhanpur Madhya Pradesh', 'GeM tender consultant Burhanpur', 'Madhya Pradesh e-tender bid assistance Burhanpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Burhanpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Burhanpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Burhanpur is not claimed.' }
    ]
  },
  {
    id: 'khandwa', name: 'Khandwa', state: 'Madhya Pradesh', district: 'Khandwa', mainPincode: '450001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Khandwa', 'Tender bidding consultancy Khandwa Madhya Pradesh', 'GeM tender consultant Khandwa', 'Madhya Pradesh e-tender bid assistance Khandwa'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Khandwa?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Khandwa?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Khandwa is not claimed.' }
    ]
  },
  {
    id: 'morena', name: 'Morena', state: 'Madhya Pradesh', district: 'Morena', mainPincode: '476001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Morena', 'Tender bidding consultancy Morena Madhya Pradesh', 'GeM tender consultant Morena', 'Madhya Pradesh e-tender bid assistance Morena'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Morena?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Morena?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Morena is not claimed.' }
    ]
  },
  {
    id: 'chhindwara', name: 'Chhindwara', state: 'Madhya Pradesh', district: 'Chhindwara', mainPincode: '480001', directoryCategory: 'Municipal Corp.', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Chhindwara', 'Tender bidding consultancy Chhindwara Madhya Pradesh', 'GeM tender consultant Chhindwara', 'Madhya Pradesh e-tender bid assistance Chhindwara'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Chhindwara?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Chhindwara?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Chhindwara is not claimed.' }
    ]
  },
  {
    id: 'agar-malwa', name: 'Agar Malwa', state: 'Madhya Pradesh', district: 'Agar Malwa', mainPincode: '465441', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Agar Malwa', 'Tender bidding consultancy Agar Malwa Madhya Pradesh', 'GeM tender consultant Agar Malwa', 'Madhya Pradesh e-tender bid assistance Agar Malwa'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Agar Malwa?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Agar Malwa?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Agar Malwa is not claimed.' }
    ]
  },
  {
    id: 'alirajpur', name: 'Alirajpur', state: 'Madhya Pradesh', district: 'Alirajpur', mainPincode: '457887', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Alirajpur', 'Tender bidding consultancy Alirajpur Madhya Pradesh', 'GeM tender consultant Alirajpur', 'Madhya Pradesh e-tender bid assistance Alirajpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Alirajpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Alirajpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Alirajpur is not claimed.' }
    ]
  },
  {
    id: 'anuppur', name: 'Anuppur', state: 'Madhya Pradesh', district: 'Anuppur', mainPincode: '484224', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Anuppur', 'Tender bidding consultancy Anuppur Madhya Pradesh', 'GeM tender consultant Anuppur', 'Madhya Pradesh e-tender bid assistance Anuppur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Anuppur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Anuppur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Anuppur is not claimed.' }
    ]
  },
  {
    id: 'ashoknagar', name: 'Ashoknagar', state: 'Madhya Pradesh', district: 'Ashoknagar', mainPincode: '473331', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Ashoknagar', 'Tender bidding consultancy Ashoknagar Madhya Pradesh', 'GeM tender consultant Ashoknagar', 'Madhya Pradesh e-tender bid assistance Ashoknagar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Ashoknagar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Ashoknagar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Ashoknagar is not claimed.' }
    ]
  },
  {
    id: 'balaghat', name: 'Balaghat', state: 'Madhya Pradesh', district: 'Balaghat', mainPincode: '481001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Balaghat', 'Tender bidding consultancy Balaghat Madhya Pradesh', 'GeM tender consultant Balaghat', 'Madhya Pradesh e-tender bid assistance Balaghat'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Balaghat?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Balaghat?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Balaghat is not claimed.' }
    ]
  },
  {
    id: 'barwani', name: 'Barwani', state: 'Madhya Pradesh', district: 'Barwani', mainPincode: '451551', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Barwani', 'Tender bidding consultancy Barwani Madhya Pradesh', 'GeM tender consultant Barwani', 'Madhya Pradesh e-tender bid assistance Barwani'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Barwani?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Barwani?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Barwani is not claimed.' }
    ]
  },
  {
    id: 'betul', name: 'Betul', state: 'Madhya Pradesh', district: 'Betul', mainPincode: '460001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Betul', 'Tender bidding consultancy Betul Madhya Pradesh', 'GeM tender consultant Betul', 'Madhya Pradesh e-tender bid assistance Betul'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Betul?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Betul?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Betul is not claimed.' }
    ]
  },
  {
    id: 'bhind', name: 'Bhind', state: 'Madhya Pradesh', district: 'Bhind', mainPincode: '477001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Bhind', 'Tender bidding consultancy Bhind Madhya Pradesh', 'GeM tender consultant Bhind', 'Madhya Pradesh e-tender bid assistance Bhind'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Bhind?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Bhind?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Bhind is not claimed.' }
    ]
  },
  {
    id: 'chhatarpur', name: 'Chhatarpur', state: 'Madhya Pradesh', district: 'Chhatarpur', mainPincode: '471001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Chhatarpur', 'Tender bidding consultancy Chhatarpur Madhya Pradesh', 'GeM tender consultant Chhatarpur', 'Madhya Pradesh e-tender bid assistance Chhatarpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Chhatarpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Chhatarpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Chhatarpur is not claimed.' }
    ]
  },
  {
    id: 'damoh', name: 'Damoh', state: 'Madhya Pradesh', district: 'Damoh', mainPincode: '470661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Damoh', 'Tender bidding consultancy Damoh Madhya Pradesh', 'GeM tender consultant Damoh', 'Madhya Pradesh e-tender bid assistance Damoh'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Damoh?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Damoh?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Damoh is not claimed.' }
    ]
  },
  {
    id: 'datia', name: 'Datia', state: 'Madhya Pradesh', district: 'Datia', mainPincode: '475661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Datia', 'Tender bidding consultancy Datia Madhya Pradesh', 'GeM tender consultant Datia', 'Madhya Pradesh e-tender bid assistance Datia'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Datia?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Datia?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Datia is not claimed.' }
    ]
  },
  {
    id: 'dhar', name: 'Dhar', state: 'Madhya Pradesh', district: 'Dhar', mainPincode: '454001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Dhar', 'Tender bidding consultancy Dhar Madhya Pradesh', 'GeM tender consultant Dhar', 'Madhya Pradesh e-tender bid assistance Dhar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Dhar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Dhar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Dhar is not claimed.' }
    ]
  },
  {
    id: 'dindori', name: 'Dindori', state: 'Madhya Pradesh', district: 'Dindori', mainPincode: '481880', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Dindori', 'Tender bidding consultancy Dindori Madhya Pradesh', 'GeM tender consultant Dindori', 'Madhya Pradesh e-tender bid assistance Dindori'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Dindori?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Dindori?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Dindori is not claimed.' }
    ]
  },
  {
    id: 'guna', name: 'Guna', state: 'Madhya Pradesh', district: 'Guna', mainPincode: '473001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Guna', 'Tender bidding consultancy Guna Madhya Pradesh', 'GeM tender consultant Guna', 'Madhya Pradesh e-tender bid assistance Guna'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Guna?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Guna?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Guna is not claimed.' }
    ]
  },
  {
    id: 'harda', name: 'Harda', state: 'Madhya Pradesh', district: 'Harda', mainPincode: '461331', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Harda', 'Tender bidding consultancy Harda Madhya Pradesh', 'GeM tender consultant Harda', 'Madhya Pradesh e-tender bid assistance Harda'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Harda?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Harda?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Harda is not claimed.' }
    ]
  },
  {
    id: 'jhabua', name: 'Jhabua', state: 'Madhya Pradesh', district: 'Jhabua', mainPincode: '457661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Jhabua', 'Tender bidding consultancy Jhabua Madhya Pradesh', 'GeM tender consultant Jhabua', 'Madhya Pradesh e-tender bid assistance Jhabua'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Jhabua?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Jhabua?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Jhabua is not claimed.' }
    ]
  },
  {
    id: 'khargone', name: 'Khargone', state: 'Madhya Pradesh', district: 'Khargone', mainPincode: '451001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Khargone', 'Tender bidding consultancy Khargone Madhya Pradesh', 'GeM tender consultant Khargone', 'Madhya Pradesh e-tender bid assistance Khargone'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Khargone?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Khargone?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Khargone is not claimed.' }
    ]
  },
  {
    id: 'maihar', name: 'Maihar', state: 'Madhya Pradesh', district: 'Maihar', mainPincode: '485771', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Maihar', 'Tender bidding consultancy Maihar Madhya Pradesh', 'GeM tender consultant Maihar', 'Madhya Pradesh e-tender bid assistance Maihar'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Maihar?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Maihar?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Maihar is not claimed.' }
    ]
  },
  {
    id: 'mandla', name: 'Mandla', state: 'Madhya Pradesh', district: 'Mandla', mainPincode: '481661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Mandla', 'Tender bidding consultancy Mandla Madhya Pradesh', 'GeM tender consultant Mandla', 'Madhya Pradesh e-tender bid assistance Mandla'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Mandla?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Mandla?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Mandla is not claimed.' }
    ]
  },
  {
    id: 'mandsaur', name: 'Mandsaur', state: 'Madhya Pradesh', district: 'Mandsaur', mainPincode: '458001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Mandsaur', 'Tender bidding consultancy Mandsaur Madhya Pradesh', 'GeM tender consultant Mandsaur', 'Madhya Pradesh e-tender bid assistance Mandsaur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Mandsaur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Mandsaur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Mandsaur is not claimed.' }
    ]
  },
  {
    id: 'mauganj', name: 'Mauganj', state: 'Madhya Pradesh', district: 'Mauganj', mainPincode: '486331', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Mauganj', 'Tender bidding consultancy Mauganj Madhya Pradesh', 'GeM tender consultant Mauganj', 'Madhya Pradesh e-tender bid assistance Mauganj'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Mauganj?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Mauganj?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Mauganj is not claimed.' }
    ]
  },
  {
    id: 'narmadapuram-hoshangabad', name: 'Narmadapuram (Hoshangabad)', state: 'Madhya Pradesh', district: 'Narmadapuram (Hoshangabad)', mainPincode: '461001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Narmadapuram (Hoshangabad)', 'Tender bidding consultancy Narmadapuram (Hoshangabad) Madhya Pradesh', 'GeM tender consultant Narmadapuram (Hoshangabad)', 'Madhya Pradesh e-tender bid assistance Narmadapuram (Hoshangabad)'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Narmadapuram (Hoshangabad)?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Narmadapuram (Hoshangabad)?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Narmadapuram (Hoshangabad) is not claimed.' }
    ]
  },
  {
    id: 'narsinghpur', name: 'Narsinghpur', state: 'Madhya Pradesh', district: 'Narsinghpur', mainPincode: '487001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Narsinghpur', 'Tender bidding consultancy Narsinghpur Madhya Pradesh', 'GeM tender consultant Narsinghpur', 'Madhya Pradesh e-tender bid assistance Narsinghpur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Narsinghpur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Narsinghpur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Narsinghpur is not claimed.' }
    ]
  },
  {
    id: 'neemuch', name: 'Neemuch', state: 'Madhya Pradesh', district: 'Neemuch', mainPincode: '458441', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Neemuch', 'Tender bidding consultancy Neemuch Madhya Pradesh', 'GeM tender consultant Neemuch', 'Madhya Pradesh e-tender bid assistance Neemuch'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Neemuch?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Neemuch?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Neemuch is not claimed.' }
    ]
  },
  {
    id: 'niwari', name: 'Niwari', state: 'Madhya Pradesh', district: 'Niwari', mainPincode: '472442', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Niwari', 'Tender bidding consultancy Niwari Madhya Pradesh', 'GeM tender consultant Niwari', 'Madhya Pradesh e-tender bid assistance Niwari'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Niwari?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Niwari?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Niwari is not claimed.' }
    ]
  },
  {
    id: 'pandhurna', name: 'Pandhurna', state: 'Madhya Pradesh', district: 'Pandhurna', mainPincode: '480334', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Pandhurna', 'Tender bidding consultancy Pandhurna Madhya Pradesh', 'GeM tender consultant Pandhurna', 'Madhya Pradesh e-tender bid assistance Pandhurna'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Pandhurna?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Pandhurna?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Pandhurna is not claimed.' }
    ]
  },
  {
    id: 'panna', name: 'Panna', state: 'Madhya Pradesh', district: 'Panna', mainPincode: '488001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Panna', 'Tender bidding consultancy Panna Madhya Pradesh', 'GeM tender consultant Panna', 'Madhya Pradesh e-tender bid assistance Panna'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Panna?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Panna?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Panna is not claimed.' }
    ]
  },
  {
    id: 'raisen', name: 'Raisen', state: 'Madhya Pradesh', district: 'Raisen', mainPincode: '464551', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Raisen', 'Tender bidding consultancy Raisen Madhya Pradesh', 'GeM tender consultant Raisen', 'Madhya Pradesh e-tender bid assistance Raisen'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Raisen?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Raisen?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Raisen is not claimed.' }
    ]
  },
  {
    id: 'rajgarh', name: 'Rajgarh', state: 'Madhya Pradesh', district: 'Rajgarh', mainPincode: '465661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Rajgarh', 'Tender bidding consultancy Rajgarh Madhya Pradesh', 'GeM tender consultant Rajgarh', 'Madhya Pradesh e-tender bid assistance Rajgarh'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Rajgarh?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Rajgarh?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Rajgarh is not claimed.' }
    ]
  },
  {
    id: 'sehore', name: 'Sehore', state: 'Madhya Pradesh', district: 'Sehore', mainPincode: '466001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sehore', 'Tender bidding consultancy Sehore Madhya Pradesh', 'GeM tender consultant Sehore', 'Madhya Pradesh e-tender bid assistance Sehore'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sehore?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sehore?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sehore is not claimed.' }
    ]
  },
  {
    id: 'seoni', name: 'Seoni', state: 'Madhya Pradesh', district: 'Seoni', mainPincode: '480661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Seoni', 'Tender bidding consultancy Seoni Madhya Pradesh', 'GeM tender consultant Seoni', 'Madhya Pradesh e-tender bid assistance Seoni'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Seoni?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Seoni?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Seoni is not claimed.' }
    ]
  },
  {
    id: 'shahdol', name: 'Shahdol', state: 'Madhya Pradesh', district: 'Shahdol', mainPincode: '484001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Shahdol', 'Tender bidding consultancy Shahdol Madhya Pradesh', 'GeM tender consultant Shahdol', 'Madhya Pradesh e-tender bid assistance Shahdol'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Shahdol?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Shahdol?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Shahdol is not claimed.' }
    ]
  },
  {
    id: 'shajapur', name: 'Shajapur', state: 'Madhya Pradesh', district: 'Shajapur', mainPincode: '465001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Shajapur', 'Tender bidding consultancy Shajapur Madhya Pradesh', 'GeM tender consultant Shajapur', 'Madhya Pradesh e-tender bid assistance Shajapur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Shajapur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Shajapur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Shajapur is not claimed.' }
    ]
  },
  {
    id: 'sheopur', name: 'Sheopur', state: 'Madhya Pradesh', district: 'Sheopur', mainPincode: '476337', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sheopur', 'Tender bidding consultancy Sheopur Madhya Pradesh', 'GeM tender consultant Sheopur', 'Madhya Pradesh e-tender bid assistance Sheopur'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sheopur?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sheopur?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sheopur is not claimed.' }
    ]
  },
  {
    id: 'shivpuri', name: 'Shivpuri', state: 'Madhya Pradesh', district: 'Shivpuri', mainPincode: '473551', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Shivpuri', 'Tender bidding consultancy Shivpuri Madhya Pradesh', 'GeM tender consultant Shivpuri', 'Madhya Pradesh e-tender bid assistance Shivpuri'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Shivpuri?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Shivpuri?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Shivpuri is not claimed.' }
    ]
  },
  {
    id: 'sidhi', name: 'Sidhi', state: 'Madhya Pradesh', district: 'Sidhi', mainPincode: '486661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Sidhi', 'Tender bidding consultancy Sidhi Madhya Pradesh', 'GeM tender consultant Sidhi', 'Madhya Pradesh e-tender bid assistance Sidhi'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Sidhi?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Sidhi?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Sidhi is not claimed.' }
    ]
  },
  {
    id: 'tikamgarh', name: 'Tikamgarh', state: 'Madhya Pradesh', district: 'Tikamgarh', mainPincode: '472001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Tikamgarh', 'Tender bidding consultancy Tikamgarh Madhya Pradesh', 'GeM tender consultant Tikamgarh', 'Madhya Pradesh e-tender bid assistance Tikamgarh'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Tikamgarh?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Tikamgarh?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Tikamgarh is not claimed.' }
    ]
  },
  {
    id: 'umaria', name: 'Umaria', state: 'Madhya Pradesh', district: 'Umaria', mainPincode: '484661', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Umaria', 'Tender bidding consultancy Umaria Madhya Pradesh', 'GeM tender consultant Umaria', 'Madhya Pradesh e-tender bid assistance Umaria'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Umaria?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Umaria?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Umaria is not claimed.' }
    ]
  },
  {
    id: 'vidisha', name: 'Vidisha', state: 'Madhya Pradesh', district: 'Vidisha', mainPincode: '464001', directoryCategory: 'District HQ', region: 'Central',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'MP e-Tender (mptenders.gov.in) & GeM (check the relevant tender notice for the applicable portal)',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Madhya Pradesh state departments'],
    topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Manpower and facility services', 'Equipment and maintenance services'],
    localSeoKeywords: ['Tender consultant Vidisha', 'Tender bidding consultancy Vidisha Madhya Pradesh', 'GeM tender consultant Vidisha', 'Madhya Pradesh e-tender bid assistance Vidisha'],
    supportHours: 'Remote consultancy support across India; contact BidTender4U for availability',
    faqs: [
      { q: 'Does BidTender4U provide tender bidding consultancy in Vidisha?', a: 'Yes. BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and online bid submission support for eligible GeM and other e-tenders. Service is delivered remotely from its Ahmedabad headquarters.' },
      { q: 'Does BidTender4U have a physical office in Vidisha?', a: 'BidTender4U is headquartered in Ahmedabad, Gujarat and provides consultancy remotely across India. A local office in Vidisha is not claimed.' }
    ]
  },
  {
    id: 'kanpur', name: 'Kanpur', state: 'Uttar Pradesh', district: 'Kanpur Nagar', mainPincode: '208001', directoryCategory: 'Major City / Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kanpur', 'Tender bidding support Kanpur Uttar Pradesh', 'GeM tender consultant Kanpur', 'UP e-Procurement bid assistance Kanpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kanpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'agra', name: 'Agra', state: 'Uttar Pradesh', district: 'Agra', mainPincode: '282001', directoryCategory: 'Major City / Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Agra', 'Tender bidding support Agra Uttar Pradesh', 'GeM tender consultant Agra', 'UP e-Procurement bid assistance Agra'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Agra?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', district: 'Varanasi', mainPincode: '221001', directoryCategory: 'Major City / Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Varanasi', 'Tender bidding support Varanasi Uttar Pradesh', 'GeM tender consultant Varanasi', 'UP e-Procurement bid assistance Varanasi'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Varanasi?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'prayagraj', name: 'Prayagraj', state: 'Uttar Pradesh', district: 'Prayagraj', mainPincode: '211001', directoryCategory: 'Major City / Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Prayagraj', 'Tender bidding support Prayagraj Uttar Pradesh', 'GeM tender consultant Prayagraj', 'UP e-Procurement bid assistance Prayagraj'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Prayagraj?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'meerut', name: 'Meerut', state: 'Uttar Pradesh', district: 'Meerut', mainPincode: '250001', directoryCategory: 'Major City / Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Meerut', 'Tender bidding support Meerut Uttar Pradesh', 'GeM tender consultant Meerut', 'UP e-Procurement bid assistance Meerut'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Meerut?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'ghaziabad', name: 'Ghaziabad', state: 'Uttar Pradesh', district: 'Ghaziabad', mainPincode: '201001', directoryCategory: 'Major City / Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Ghaziabad', 'Tender bidding support Ghaziabad Uttar Pradesh', 'GeM tender consultant Ghaziabad', 'UP e-Procurement bid assistance Ghaziabad'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Ghaziabad?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'bareilly', name: 'Bareilly', state: 'Uttar Pradesh', district: 'Bareilly', mainPincode: '243001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bareilly', 'Tender bidding support Bareilly Uttar Pradesh', 'GeM tender consultant Bareilly', 'UP e-Procurement bid assistance Bareilly'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bareilly?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'aligarh', name: 'Aligarh', state: 'Uttar Pradesh', district: 'Aligarh', mainPincode: '202001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Aligarh', 'Tender bidding support Aligarh Uttar Pradesh', 'GeM tender consultant Aligarh', 'UP e-Procurement bid assistance Aligarh'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Aligarh?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'moradabad', name: 'Moradabad', state: 'Uttar Pradesh', district: 'Moradabad', mainPincode: '244001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Moradabad', 'Tender bidding support Moradabad Uttar Pradesh', 'GeM tender consultant Moradabad', 'UP e-Procurement bid assistance Moradabad'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Moradabad?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'gorakhpur', name: 'Gorakhpur', state: 'Uttar Pradesh', district: 'Gorakhpur', mainPincode: '273001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Gorakhpur', 'Tender bidding support Gorakhpur Uttar Pradesh', 'GeM tender consultant Gorakhpur', 'UP e-Procurement bid assistance Gorakhpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Gorakhpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'saharanpur', name: 'Saharanpur', state: 'Uttar Pradesh', district: 'Saharanpur', mainPincode: '247001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Saharanpur', 'Tender bidding support Saharanpur Uttar Pradesh', 'GeM tender consultant Saharanpur', 'UP e-Procurement bid assistance Saharanpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Saharanpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'jhansi', name: 'Jhansi', state: 'Uttar Pradesh', district: 'Jhansi', mainPincode: '284001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Jhansi', 'Tender bidding support Jhansi Uttar Pradesh', 'GeM tender consultant Jhansi', 'UP e-Procurement bid assistance Jhansi'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Jhansi?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'mathura-vrindavan', name: 'Mathura-Vrindavan', state: 'Uttar Pradesh', district: 'Mathura', mainPincode: '281001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Mathura-Vrindavan', 'Tender bidding support Mathura-Vrindavan Uttar Pradesh', 'GeM tender consultant Mathura-Vrindavan', 'UP e-Procurement bid assistance Mathura-Vrindavan'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Mathura-Vrindavan?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'firozabad', name: 'Firozabad', state: 'Uttar Pradesh', district: 'Firozabad', mainPincode: '283203', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Firozabad', 'Tender bidding support Firozabad Uttar Pradesh', 'GeM tender consultant Firozabad', 'UP e-Procurement bid assistance Firozabad'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Firozabad?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'ayodhya', name: 'Ayodhya', state: 'Uttar Pradesh', district: 'Ayodhya', mainPincode: '224123', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Ayodhya', 'Tender bidding support Ayodhya Uttar Pradesh', 'GeM tender consultant Ayodhya', 'UP e-Procurement bid assistance Ayodhya'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Ayodhya?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'shahjahanpur', name: 'Shahjahanpur', state: 'Uttar Pradesh', district: 'Shahjahanpur', mainPincode: '242001', directoryCategory: 'Municipal Corp.', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Shahjahanpur', 'Tender bidding support Shahjahanpur Uttar Pradesh', 'GeM tender consultant Shahjahanpur', 'UP e-Procurement bid assistance Shahjahanpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Shahjahanpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'ambedkar-nagar-akbarpur', name: 'Ambedkar Nagar (Akbarpur)', state: 'Uttar Pradesh', district: 'Ambedkar Nagar', mainPincode: '224122', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Ambedkar Nagar (Akbarpur)', 'Tender bidding support Ambedkar Nagar (Akbarpur) Uttar Pradesh', 'GeM tender consultant Ambedkar Nagar (Akbarpur)', 'UP e-Procurement bid assistance Ambedkar Nagar (Akbarpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Ambedkar Nagar (Akbarpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'amethi-gauriganj', name: 'Amethi (Gauriganj)', state: 'Uttar Pradesh', district: 'Amethi', mainPincode: '227409', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Amethi (Gauriganj)', 'Tender bidding support Amethi (Gauriganj) Uttar Pradesh', 'GeM tender consultant Amethi (Gauriganj)', 'UP e-Procurement bid assistance Amethi (Gauriganj)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Amethi (Gauriganj)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'amroha', name: 'Amroha', state: 'Uttar Pradesh', district: 'Amroha', mainPincode: '244221', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Amroha', 'Tender bidding support Amroha Uttar Pradesh', 'GeM tender consultant Amroha', 'UP e-Procurement bid assistance Amroha'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Amroha?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'auraiya', name: 'Auraiya', state: 'Uttar Pradesh', district: 'Auraiya', mainPincode: '206122', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Auraiya', 'Tender bidding support Auraiya Uttar Pradesh', 'GeM tender consultant Auraiya', 'UP e-Procurement bid assistance Auraiya'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Auraiya?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'azamgarh', name: 'Azamgarh', state: 'Uttar Pradesh', district: 'Azamgarh', mainPincode: '276001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Azamgarh', 'Tender bidding support Azamgarh Uttar Pradesh', 'GeM tender consultant Azamgarh', 'UP e-Procurement bid assistance Azamgarh'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Azamgarh?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'baghpat', name: 'Baghpat', state: 'Uttar Pradesh', district: 'Baghpat', mainPincode: '250609', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Baghpat', 'Tender bidding support Baghpat Uttar Pradesh', 'GeM tender consultant Baghpat', 'UP e-Procurement bid assistance Baghpat'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Baghpat?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'bahraich', name: 'Bahraich', state: 'Uttar Pradesh', district: 'Bahraich', mainPincode: '271801', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bahraich', 'Tender bidding support Bahraich Uttar Pradesh', 'GeM tender consultant Bahraich', 'UP e-Procurement bid assistance Bahraich'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bahraich?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'ballia', name: 'Ballia', state: 'Uttar Pradesh', district: 'Ballia', mainPincode: '277001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Ballia', 'Tender bidding support Ballia Uttar Pradesh', 'GeM tender consultant Ballia', 'UP e-Procurement bid assistance Ballia'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Ballia?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'balrampur', name: 'Balrampur', state: 'Uttar Pradesh', district: 'Balrampur', mainPincode: '271201', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Balrampur', 'Tender bidding support Balrampur Uttar Pradesh', 'GeM tender consultant Balrampur', 'UP e-Procurement bid assistance Balrampur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Balrampur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'banda', name: 'Banda', state: 'Uttar Pradesh', district: 'Banda', mainPincode: '210001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Banda', 'Tender bidding support Banda Uttar Pradesh', 'GeM tender consultant Banda', 'UP e-Procurement bid assistance Banda'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Banda?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'barabanki', name: 'Barabanki', state: 'Uttar Pradesh', district: 'Barabanki', mainPincode: '225001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Barabanki', 'Tender bidding support Barabanki Uttar Pradesh', 'GeM tender consultant Barabanki', 'UP e-Procurement bid assistance Barabanki'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Barabanki?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'basti', name: 'Basti', state: 'Uttar Pradesh', district: 'Basti', mainPincode: '272001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Basti', 'Tender bidding support Basti Uttar Pradesh', 'GeM tender consultant Basti', 'UP e-Procurement bid assistance Basti'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Basti?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'bhadohi-gyanpur', name: 'Bhadohi (Gyanpur)', state: 'Uttar Pradesh', district: 'Bhadohi', mainPincode: '221304', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bhadohi (Gyanpur)', 'Tender bidding support Bhadohi (Gyanpur) Uttar Pradesh', 'GeM tender consultant Bhadohi (Gyanpur)', 'UP e-Procurement bid assistance Bhadohi (Gyanpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bhadohi (Gyanpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'bijnor', name: 'Bijnor', state: 'Uttar Pradesh', district: 'Bijnor', mainPincode: '246701', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bijnor', 'Tender bidding support Bijnor Uttar Pradesh', 'GeM tender consultant Bijnor', 'UP e-Procurement bid assistance Bijnor'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bijnor?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'budaun', name: 'Budaun', state: 'Uttar Pradesh', district: 'Budaun', mainPincode: '243601', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Budaun', 'Tender bidding support Budaun Uttar Pradesh', 'GeM tender consultant Budaun', 'UP e-Procurement bid assistance Budaun'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Budaun?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'bulandshahr', name: 'Bulandshahr', state: 'Uttar Pradesh', district: 'Bulandshahr', mainPincode: '203001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bulandshahr', 'Tender bidding support Bulandshahr Uttar Pradesh', 'GeM tender consultant Bulandshahr', 'UP e-Procurement bid assistance Bulandshahr'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bulandshahr?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'chandauli', name: 'Chandauli', state: 'Uttar Pradesh', district: 'Chandauli', mainPincode: '232104', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Chandauli', 'Tender bidding support Chandauli Uttar Pradesh', 'GeM tender consultant Chandauli', 'UP e-Procurement bid assistance Chandauli'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Chandauli?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'chitrakoot-karwi', name: 'Chitrakoot (Karwi)', state: 'Uttar Pradesh', district: 'Chitrakoot', mainPincode: '210205', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Chitrakoot (Karwi)', 'Tender bidding support Chitrakoot (Karwi) Uttar Pradesh', 'GeM tender consultant Chitrakoot (Karwi)', 'UP e-Procurement bid assistance Chitrakoot (Karwi)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Chitrakoot (Karwi)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'deoria', name: 'Deoria', state: 'Uttar Pradesh', district: 'Deoria', mainPincode: '274001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Deoria', 'Tender bidding support Deoria Uttar Pradesh', 'GeM tender consultant Deoria', 'UP e-Procurement bid assistance Deoria'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Deoria?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'etah', name: 'Etah', state: 'Uttar Pradesh', district: 'Etah', mainPincode: '207001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Etah', 'Tender bidding support Etah Uttar Pradesh', 'GeM tender consultant Etah', 'UP e-Procurement bid assistance Etah'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Etah?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'etawah', name: 'Etawah', state: 'Uttar Pradesh', district: 'Etawah', mainPincode: '206001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Etawah', 'Tender bidding support Etawah Uttar Pradesh', 'GeM tender consultant Etawah', 'UP e-Procurement bid assistance Etawah'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Etawah?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'farrukhabad-fatehgarh', name: 'Farrukhabad (Fatehgarh)', state: 'Uttar Pradesh', district: 'Farrukhabad', mainPincode: '209601', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Farrukhabad (Fatehgarh)', 'Tender bidding support Farrukhabad (Fatehgarh) Uttar Pradesh', 'GeM tender consultant Farrukhabad (Fatehgarh)', 'UP e-Procurement bid assistance Farrukhabad (Fatehgarh)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Farrukhabad (Fatehgarh)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'fatehpur', name: 'Fatehpur', state: 'Uttar Pradesh', district: 'Fatehpur', mainPincode: '212601', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Fatehpur', 'Tender bidding support Fatehpur Uttar Pradesh', 'GeM tender consultant Fatehpur', 'UP e-Procurement bid assistance Fatehpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Fatehpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'ghazipur', name: 'Ghazipur', state: 'Uttar Pradesh', district: 'Ghazipur', mainPincode: '233001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Ghazipur', 'Tender bidding support Ghazipur Uttar Pradesh', 'GeM tender consultant Ghazipur', 'UP e-Procurement bid assistance Ghazipur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Ghazipur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'gonda', name: 'Gonda', state: 'Uttar Pradesh', district: 'Gonda', mainPincode: '271001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Gonda', 'Tender bidding support Gonda Uttar Pradesh', 'GeM tender consultant Gonda', 'UP e-Procurement bid assistance Gonda'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Gonda?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'hamirpur', name: 'Hamirpur', state: 'Uttar Pradesh', district: 'Hamirpur', mainPincode: '210301', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Hamirpur', 'Tender bidding support Hamirpur Uttar Pradesh', 'GeM tender consultant Hamirpur', 'UP e-Procurement bid assistance Hamirpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Hamirpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'hapur', name: 'Hapur', state: 'Uttar Pradesh', district: 'Hapur', mainPincode: '245101', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Hapur', 'Tender bidding support Hapur Uttar Pradesh', 'GeM tender consultant Hapur', 'UP e-Procurement bid assistance Hapur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Hapur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'hardoi', name: 'Hardoi', state: 'Uttar Pradesh', district: 'Hardoi', mainPincode: '241001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Hardoi', 'Tender bidding support Hardoi Uttar Pradesh', 'GeM tender consultant Hardoi', 'UP e-Procurement bid assistance Hardoi'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Hardoi?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'hathras', name: 'Hathras', state: 'Uttar Pradesh', district: 'Hathras', mainPincode: '204101', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Hathras', 'Tender bidding support Hathras Uttar Pradesh', 'GeM tender consultant Hathras', 'UP e-Procurement bid assistance Hathras'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Hathras?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'jalaun-orai', name: 'Jalaun (Orai)', state: 'Uttar Pradesh', district: 'Jalaun', mainPincode: '285001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Jalaun (Orai)', 'Tender bidding support Jalaun (Orai) Uttar Pradesh', 'GeM tender consultant Jalaun (Orai)', 'UP e-Procurement bid assistance Jalaun (Orai)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Jalaun (Orai)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'jaunpur', name: 'Jaunpur', state: 'Uttar Pradesh', district: 'Jaunpur', mainPincode: '222001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Jaunpur', 'Tender bidding support Jaunpur Uttar Pradesh', 'GeM tender consultant Jaunpur', 'UP e-Procurement bid assistance Jaunpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Jaunpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'kannauj', name: 'Kannauj', state: 'Uttar Pradesh', district: 'Kannauj', mainPincode: '209725', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kannauj', 'Tender bidding support Kannauj Uttar Pradesh', 'GeM tender consultant Kannauj', 'UP e-Procurement bid assistance Kannauj'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kannauj?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'kanpur-dehat-akbarpur', name: 'Kanpur Dehat (Akbarpur)', state: 'Uttar Pradesh', district: 'Kanpur Dehat', mainPincode: '209101', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kanpur Dehat (Akbarpur)', 'Tender bidding support Kanpur Dehat (Akbarpur) Uttar Pradesh', 'GeM tender consultant Kanpur Dehat (Akbarpur)', 'UP e-Procurement bid assistance Kanpur Dehat (Akbarpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kanpur Dehat (Akbarpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'kasganj', name: 'Kasganj', state: 'Uttar Pradesh', district: 'Kasganj', mainPincode: '207123', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kasganj', 'Tender bidding support Kasganj Uttar Pradesh', 'GeM tender consultant Kasganj', 'UP e-Procurement bid assistance Kasganj'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kasganj?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'kaushambi-manjhanpur', name: 'Kaushambi (Manjhanpur)', state: 'Uttar Pradesh', district: 'Kaushambi', mainPincode: '212207', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kaushambi (Manjhanpur)', 'Tender bidding support Kaushambi (Manjhanpur) Uttar Pradesh', 'GeM tender consultant Kaushambi (Manjhanpur)', 'UP e-Procurement bid assistance Kaushambi (Manjhanpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kaushambi (Manjhanpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'kheri-lakhimpur', name: 'Kheri (Lakhimpur)', state: 'Uttar Pradesh', district: 'Kheri', mainPincode: '262701', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kheri (Lakhimpur)', 'Tender bidding support Kheri (Lakhimpur) Uttar Pradesh', 'GeM tender consultant Kheri (Lakhimpur)', 'UP e-Procurement bid assistance Kheri (Lakhimpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kheri (Lakhimpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'kushinagar-padrauna', name: 'Kushinagar (Padrauna)', state: 'Uttar Pradesh', district: 'Kushinagar', mainPincode: '274304', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kushinagar (Padrauna)', 'Tender bidding support Kushinagar (Padrauna) Uttar Pradesh', 'GeM tender consultant Kushinagar (Padrauna)', 'UP e-Procurement bid assistance Kushinagar (Padrauna)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kushinagar (Padrauna)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'lalitpur', name: 'Lalitpur', state: 'Uttar Pradesh', district: 'Lalitpur', mainPincode: '284403', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Lalitpur', 'Tender bidding support Lalitpur Uttar Pradesh', 'GeM tender consultant Lalitpur', 'UP e-Procurement bid assistance Lalitpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Lalitpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'maharajganj', name: 'Maharajganj', state: 'Uttar Pradesh', district: 'Maharajganj', mainPincode: '273303', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Maharajganj', 'Tender bidding support Maharajganj Uttar Pradesh', 'GeM tender consultant Maharajganj', 'UP e-Procurement bid assistance Maharajganj'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Maharajganj?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'mahoba', name: 'Mahoba', state: 'Uttar Pradesh', district: 'Mahoba', mainPincode: '210427', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Mahoba', 'Tender bidding support Mahoba Uttar Pradesh', 'GeM tender consultant Mahoba', 'UP e-Procurement bid assistance Mahoba'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Mahoba?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'mainpuri', name: 'Mainpuri', state: 'Uttar Pradesh', district: 'Mainpuri', mainPincode: '205001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Mainpuri', 'Tender bidding support Mainpuri Uttar Pradesh', 'GeM tender consultant Mainpuri', 'UP e-Procurement bid assistance Mainpuri'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Mainpuri?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'mau', name: 'Mau', state: 'Uttar Pradesh', district: 'Mau', mainPincode: '275101', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Mau', 'Tender bidding support Mau Uttar Pradesh', 'GeM tender consultant Mau', 'UP e-Procurement bid assistance Mau'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Mau?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'mirzapur', name: 'Mirzapur', state: 'Uttar Pradesh', district: 'Mirzapur', mainPincode: '231001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Mirzapur', 'Tender bidding support Mirzapur Uttar Pradesh', 'GeM tender consultant Mirzapur', 'UP e-Procurement bid assistance Mirzapur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Mirzapur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'muzaffarnagar', name: 'Muzaffarnagar', state: 'Uttar Pradesh', district: 'Muzaffarnagar', mainPincode: '251001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Muzaffarnagar', 'Tender bidding support Muzaffarnagar Uttar Pradesh', 'GeM tender consultant Muzaffarnagar', 'UP e-Procurement bid assistance Muzaffarnagar'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Muzaffarnagar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'pilibhit', name: 'Pilibhit', state: 'Uttar Pradesh', district: 'Pilibhit', mainPincode: '262001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Pilibhit', 'Tender bidding support Pilibhit Uttar Pradesh', 'GeM tender consultant Pilibhit', 'UP e-Procurement bid assistance Pilibhit'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Pilibhit?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'pratapgarh-uttar-pradesh', name: 'Pratapgarh', state: 'Uttar Pradesh', district: 'Pratapgarh', mainPincode: '230001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Pratapgarh', 'Tender bidding support Pratapgarh Uttar Pradesh', 'GeM tender consultant Pratapgarh', 'UP e-Procurement bid assistance Pratapgarh'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Pratapgarh?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'raebareli', name: 'Raebareli', state: 'Uttar Pradesh', district: 'Raebareli', mainPincode: '229001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Raebareli', 'Tender bidding support Raebareli Uttar Pradesh', 'GeM tender consultant Raebareli', 'UP e-Procurement bid assistance Raebareli'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Raebareli?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'rampur', name: 'Rampur', state: 'Uttar Pradesh', district: 'Rampur', mainPincode: '244901', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Rampur', 'Tender bidding support Rampur Uttar Pradesh', 'GeM tender consultant Rampur', 'UP e-Procurement bid assistance Rampur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Rampur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'sambhal', name: 'Sambhal', state: 'Uttar Pradesh', district: 'Sambhal', mainPincode: '244302', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sambhal', 'Tender bidding support Sambhal Uttar Pradesh', 'GeM tender consultant Sambhal', 'UP e-Procurement bid assistance Sambhal'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sambhal?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'sant-kabir-nagar-khalilabad', name: 'Sant Kabir Nagar (Khalilabad)', state: 'Uttar Pradesh', district: 'Sant Kabir Nagar', mainPincode: '272175', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sant Kabir Nagar (Khalilabad)', 'Tender bidding support Sant Kabir Nagar (Khalilabad) Uttar Pradesh', 'GeM tender consultant Sant Kabir Nagar (Khalilabad)', 'UP e-Procurement bid assistance Sant Kabir Nagar (Khalilabad)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sant Kabir Nagar (Khalilabad)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'shamli', name: 'Shamli', state: 'Uttar Pradesh', district: 'Shamli', mainPincode: '247776', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Shamli', 'Tender bidding support Shamli Uttar Pradesh', 'GeM tender consultant Shamli', 'UP e-Procurement bid assistance Shamli'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Shamli?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'shravasti-bhinga', name: 'Shravasti (Bhinga)', state: 'Uttar Pradesh', district: 'Shravasti', mainPincode: '271831', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Shravasti (Bhinga)', 'Tender bidding support Shravasti (Bhinga) Uttar Pradesh', 'GeM tender consultant Shravasti (Bhinga)', 'UP e-Procurement bid assistance Shravasti (Bhinga)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Shravasti (Bhinga)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'siddharthnagar-naugarh', name: 'Siddharthnagar (Naugarh)', state: 'Uttar Pradesh', district: 'Siddharthnagar', mainPincode: '272207', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Siddharthnagar (Naugarh)', 'Tender bidding support Siddharthnagar (Naugarh) Uttar Pradesh', 'GeM tender consultant Siddharthnagar (Naugarh)', 'UP e-Procurement bid assistance Siddharthnagar (Naugarh)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Siddharthnagar (Naugarh)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'sitapur', name: 'Sitapur', state: 'Uttar Pradesh', district: 'Sitapur', mainPincode: '261001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sitapur', 'Tender bidding support Sitapur Uttar Pradesh', 'GeM tender consultant Sitapur', 'UP e-Procurement bid assistance Sitapur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sitapur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'sonbhadra-robertsganj', name: 'Sonbhadra (Robertsganj)', state: 'Uttar Pradesh', district: 'Sonbhadra', mainPincode: '231216', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sonbhadra (Robertsganj)', 'Tender bidding support Sonbhadra (Robertsganj) Uttar Pradesh', 'GeM tender consultant Sonbhadra (Robertsganj)', 'UP e-Procurement bid assistance Sonbhadra (Robertsganj)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sonbhadra (Robertsganj)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'sultanpur', name: 'Sultanpur', state: 'Uttar Pradesh', district: 'Sultanpur', mainPincode: '228001', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sultanpur', 'Tender bidding support Sultanpur Uttar Pradesh', 'GeM tender consultant Sultanpur', 'UP e-Procurement bid assistance Sultanpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sultanpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ],
  },
  {
    id: 'unnao', name: 'Unnao', state: 'Uttar Pradesh', district: 'Unnao', mainPincode: '209801', directoryCategory: 'District HQ', region: 'North',
    activeTendersEstimate: 'Not stated',
    portal: 'UP e-Procurement (etender.up.nic.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Uttar Pradesh state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Unnao', 'Tender bidding support Unnao Uttar Pradesh', 'GeM tender consultant Unnao', 'UP e-Procurement bid assistance Unnao'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Unnao?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'gaya', name: 'Gaya', state: 'Bihar', district: 'Gaya', mainPincode: '823001', directoryCategory: 'Major City / Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Gaya', 'Tender bidding support Gaya Bihar', 'GeM tender consultant Gaya', 'Bihar eProc bid assistance Gaya'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Gaya?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'bhagalpur', name: 'Bhagalpur', state: 'Bihar', district: 'Bhagalpur', mainPincode: '812001', directoryCategory: 'Major City / Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bhagalpur', 'Tender bidding support Bhagalpur Bihar', 'GeM tender consultant Bhagalpur', 'Bihar eProc bid assistance Bhagalpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bhagalpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'muzaffarpur', name: 'Muzaffarpur', state: 'Bihar', district: 'Muzaffarpur', mainPincode: '842001', directoryCategory: 'Major City / Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Muzaffarpur', 'Tender bidding support Muzaffarpur Bihar', 'GeM tender consultant Muzaffarpur', 'Bihar eProc bid assistance Muzaffarpur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Muzaffarpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'darbhanga', name: 'Darbhanga', state: 'Bihar', district: 'Darbhanga', mainPincode: '846004', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Darbhanga', 'Tender bidding support Darbhanga Bihar', 'GeM tender consultant Darbhanga', 'Bihar eProc bid assistance Darbhanga'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Darbhanga?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'purnia', name: 'Purnia', state: 'Bihar', district: 'Purnia', mainPincode: '854301', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Purnia', 'Tender bidding support Purnia Bihar', 'GeM tender consultant Purnia', 'Bihar eProc bid assistance Purnia'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Purnia?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'bihar-sharif-nalanda', name: 'Bihar Sharif (Nalanda)', state: 'Bihar', district: 'Nalanda', mainPincode: '803101', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bihar Sharif (Nalanda)', 'Tender bidding support Bihar Sharif (Nalanda) Bihar', 'GeM tender consultant Bihar Sharif (Nalanda)', 'Bihar eProc bid assistance Bihar Sharif (Nalanda)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bihar Sharif (Nalanda)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'arrah-bhojpur', name: 'Arrah (Bhojpur)', state: 'Bihar', district: 'Bhojpur', mainPincode: '802301', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Arrah (Bhojpur)', 'Tender bidding support Arrah (Bhojpur) Bihar', 'GeM tender consultant Arrah (Bhojpur)', 'Bihar eProc bid assistance Arrah (Bhojpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Arrah (Bhojpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'begusarai', name: 'Begusarai', state: 'Bihar', district: 'Begusarai', mainPincode: '851101', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Begusarai', 'Tender bidding support Begusarai Bihar', 'GeM tender consultant Begusarai', 'Bihar eProc bid assistance Begusarai'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Begusarai?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'katihar', name: 'Katihar', state: 'Bihar', district: 'Katihar', mainPincode: '854105', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Katihar', 'Tender bidding support Katihar Bihar', 'GeM tender consultant Katihar', 'Bihar eProc bid assistance Katihar'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Katihar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'munger', name: 'Munger', state: 'Bihar', district: 'Munger', mainPincode: '811201', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Munger', 'Tender bidding support Munger Bihar', 'GeM tender consultant Munger', 'Bihar eProc bid assistance Munger'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Munger?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'chapra-saran', name: 'Chapra (Saran)', state: 'Bihar', district: 'Saran', mainPincode: '841301', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Chapra (Saran)', 'Tender bidding support Chapra (Saran) Bihar', 'GeM tender consultant Chapra (Saran)', 'Bihar eProc bid assistance Chapra (Saran)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Chapra (Saran)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'bettiah-west-champaran', name: 'Bettiah (West Champaran)', state: 'Bihar', district: 'West Champaran', mainPincode: '845438', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bettiah (West Champaran)', 'Tender bidding support Bettiah (West Champaran) Bihar', 'GeM tender consultant Bettiah (West Champaran)', 'Bihar eProc bid assistance Bettiah (West Champaran)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Bettiah (West Champaran)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'motihari-east-champaran', name: 'Motihari (East Champaran)', state: 'Bihar', district: 'East Champaran', mainPincode: '845401', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Motihari (East Champaran)', 'Tender bidding support Motihari (East Champaran) Bihar', 'GeM tender consultant Motihari (East Champaran)', 'Bihar eProc bid assistance Motihari (East Champaran)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Motihari (East Champaran)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'saharsa', name: 'Saharsa', state: 'Bihar', district: 'Saharsa', mainPincode: '852201', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Saharsa', 'Tender bidding support Saharsa Bihar', 'GeM tender consultant Saharsa', 'Bihar eProc bid assistance Saharsa'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Saharsa?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'sasaram-rohtas', name: 'Sasaram (Rohtas)', state: 'Bihar', district: 'Rohtas', mainPincode: '821115', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sasaram (Rohtas)', 'Tender bidding support Sasaram (Rohtas) Bihar', 'GeM tender consultant Sasaram (Rohtas)', 'Bihar eProc bid assistance Sasaram (Rohtas)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sasaram (Rohtas)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'madhubani', name: 'Madhubani', state: 'Bihar', district: 'Madhubani', mainPincode: '847211', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Madhubani', 'Tender bidding support Madhubani Bihar', 'GeM tender consultant Madhubani', 'Bihar eProc bid assistance Madhubani'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Madhubani?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'samastipur', name: 'Samastipur', state: 'Bihar', district: 'Samastipur', mainPincode: '848101', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Samastipur', 'Tender bidding support Samastipur Bihar', 'GeM tender consultant Samastipur', 'Bihar eProc bid assistance Samastipur'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Samastipur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'sitamarhi', name: 'Sitamarhi', state: 'Bihar', district: 'Sitamarhi', mainPincode: '843302', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sitamarhi', 'Tender bidding support Sitamarhi Bihar', 'GeM tender consultant Sitamarhi', 'Bihar eProc bid assistance Sitamarhi'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sitamarhi?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'araria', name: 'Araria', state: 'Bihar', district: 'Araria', mainPincode: '854311', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Araria', 'Tender bidding support Araria Bihar', 'GeM tender consultant Araria', 'Bihar eProc bid assistance Araria'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Araria?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'arwal', name: 'Arwal', state: 'Bihar', district: 'Arwal', mainPincode: '804401', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Arwal', 'Tender bidding support Arwal Bihar', 'GeM tender consultant Arwal', 'Bihar eProc bid assistance Arwal'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Arwal?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'aurangabad', name: 'Aurangabad', state: 'Bihar', district: 'Aurangabad', mainPincode: '824101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Aurangabad', 'Tender bidding support Aurangabad Bihar', 'GeM tender consultant Aurangabad', 'Bihar eProc bid assistance Aurangabad'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Aurangabad?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'banka', name: 'Banka', state: 'Bihar', district: 'Banka', mainPincode: '813102', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Banka', 'Tender bidding support Banka Bihar', 'GeM tender consultant Banka', 'Bihar eProc bid assistance Banka'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Banka?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'buxar', name: 'Buxar', state: 'Bihar', district: 'Buxar', mainPincode: '802101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Buxar', 'Tender bidding support Buxar Bihar', 'GeM tender consultant Buxar', 'Bihar eProc bid assistance Buxar'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Buxar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'gopalganj', name: 'Gopalganj', state: 'Bihar', district: 'Gopalganj', mainPincode: '841428', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Gopalganj', 'Tender bidding support Gopalganj Bihar', 'GeM tender consultant Gopalganj', 'Bihar eProc bid assistance Gopalganj'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Gopalganj?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'hajipur-vaishali', name: 'Hajipur (Vaishali)', state: 'Bihar', district: 'Vaishali', mainPincode: '844101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Hajipur (Vaishali)', 'Tender bidding support Hajipur (Vaishali) Bihar', 'GeM tender consultant Hajipur (Vaishali)', 'Bihar eProc bid assistance Hajipur (Vaishali)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Hajipur (Vaishali)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'jamui', name: 'Jamui', state: 'Bihar', district: 'Jamui', mainPincode: '811307', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Jamui', 'Tender bidding support Jamui Bihar', 'GeM tender consultant Jamui', 'Bihar eProc bid assistance Jamui'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Jamui?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'jehanabad', name: 'Jehanabad', state: 'Bihar', district: 'Jehanabad', mainPincode: '804408', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Jehanabad', 'Tender bidding support Jehanabad Bihar', 'GeM tender consultant Jehanabad', 'Bihar eProc bid assistance Jehanabad'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Jehanabad?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'kaimur-bhabua', name: 'Kaimur (Bhabua)', state: 'Bihar', district: 'Kaimur', mainPincode: '821101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kaimur (Bhabua)', 'Tender bidding support Kaimur (Bhabua) Bihar', 'GeM tender consultant Kaimur (Bhabua)', 'Bihar eProc bid assistance Kaimur (Bhabua)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kaimur (Bhabua)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'khagaria', name: 'Khagaria', state: 'Bihar', district: 'Khagaria', mainPincode: '851204', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Khagaria', 'Tender bidding support Khagaria Bihar', 'GeM tender consultant Khagaria', 'Bihar eProc bid assistance Khagaria'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Khagaria?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'kishanganj', name: 'Kishanganj', state: 'Bihar', district: 'Kishanganj', mainPincode: '855107', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kishanganj', 'Tender bidding support Kishanganj Bihar', 'GeM tender consultant Kishanganj', 'Bihar eProc bid assistance Kishanganj'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Kishanganj?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'lakhisarai', name: 'Lakhisarai', state: 'Bihar', district: 'Lakhisarai', mainPincode: '811311', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Lakhisarai', 'Tender bidding support Lakhisarai Bihar', 'GeM tender consultant Lakhisarai', 'Bihar eProc bid assistance Lakhisarai'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Lakhisarai?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'madhepura', name: 'Madhepura', state: 'Bihar', district: 'Madhepura', mainPincode: '852113', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Madhepura', 'Tender bidding support Madhepura Bihar', 'GeM tender consultant Madhepura', 'Bihar eProc bid assistance Madhepura'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Madhepura?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'nawada', name: 'Nawada', state: 'Bihar', district: 'Nawada', mainPincode: '805110', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Nawada', 'Tender bidding support Nawada Bihar', 'GeM tender consultant Nawada', 'Bihar eProc bid assistance Nawada'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Nawada?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'sheikhpura', name: 'Sheikhpura', state: 'Bihar', district: 'Sheikhpura', mainPincode: '811105', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sheikhpura', 'Tender bidding support Sheikhpura Bihar', 'GeM tender consultant Sheikhpura', 'Bihar eProc bid assistance Sheikhpura'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sheikhpura?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'sheohar', name: 'Sheohar', state: 'Bihar', district: 'Sheohar', mainPincode: '843329', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Sheohar', 'Tender bidding support Sheohar Bihar', 'GeM tender consultant Sheohar', 'Bihar eProc bid assistance Sheohar'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Sheohar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'siwan', name: 'Siwan', state: 'Bihar', district: 'Siwan', mainPincode: '841226', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Siwan', 'Tender bidding support Siwan Bihar', 'GeM tender consultant Siwan', 'Bihar eProc bid assistance Siwan'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Siwan?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  {
    id: 'supaul', name: 'Supaul', state: 'Bihar', district: 'Supaul', mainPincode: '852131', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Not stated',
    portal: 'Bihar eProc 2.0 (eproc2.bihar.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Bihar state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Supaul', 'Tender bidding support Supaul Bihar', 'GeM tender consultant Supaul', 'Bihar eProc bid assistance Supaul'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [
      { q: 'Does BidTender4U provide tender consultancy in Supaul?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }
    ]
  },
  { id: 'dhanbad', name: 'Dhanbad', state: 'Jharkhand', district: 'Dhanbad', mainPincode: '826001', directoryCategory: 'Major City / Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Dhanbad', 'Tender bidding support Dhanbad Jharkhand', 'GeM tender consultant Dhanbad', 'Jharkhand e-tender bid assistance Dhanbad'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Dhanbad?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'jamshedpur-east-singhbhum', name: 'Jamshedpur (East Singhbhum)', state: 'Jharkhand', district: 'East Singhbhum', mainPincode: '831001', directoryCategory: 'Major City / Industrial', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Jamshedpur (East Singhbhum)', 'Tender bidding support Jamshedpur (East Singhbhum) Jharkhand', 'GeM tender consultant Jamshedpur (East Singhbhum)', 'Jharkhand e-tender bid assistance Jamshedpur (East Singhbhum)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Jamshedpur (East Singhbhum)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'bokaro-steel-city', name: 'Bokaro Steel City', state: 'Jharkhand', district: 'Bokaro', mainPincode: '827001', directoryCategory: 'Major City / District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Bokaro Steel City', 'Tender bidding support Bokaro Steel City Jharkhand', 'GeM tender consultant Bokaro Steel City', 'Jharkhand e-tender bid assistance Bokaro Steel City'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bokaro Steel City?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'deoghar', name: 'Deoghar', state: 'Jharkhand', district: 'Deoghar', mainPincode: '814112', directoryCategory: 'Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Deoghar', 'Tender bidding support Deoghar Jharkhand', 'GeM tender consultant Deoghar', 'Jharkhand e-tender bid assistance Deoghar'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Deoghar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'hazaribagh', name: 'Hazaribagh', state: 'Jharkhand', district: 'Hazaribagh', mainPincode: '825301', directoryCategory: 'Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Hazaribagh', 'Tender bidding support Hazaribagh Jharkhand', 'GeM tender consultant Hazaribagh', 'Jharkhand e-tender bid assistance Hazaribagh'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Hazaribagh?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'giridih', name: 'Giridih', state: 'Jharkhand', district: 'Giridih', mainPincode: '815301', directoryCategory: 'Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Giridih', 'Tender bidding support Giridih Jharkhand', 'GeM tender consultant Giridih', 'Jharkhand e-tender bid assistance Giridih'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Giridih?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'medininagar-palamu', name: 'Medininagar (Palamu)', state: 'Jharkhand', district: 'Palamu', mainPincode: '822101', directoryCategory: 'Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Medininagar (Palamu)', 'Tender bidding support Medininagar (Palamu) Jharkhand', 'GeM tender consultant Medininagar (Palamu)', 'Jharkhand e-tender bid assistance Medininagar (Palamu)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Medininagar (Palamu)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'adityapur-seraikela-kharsawan', name: 'Adityapur (Seraikela Kharsawan)', state: 'Jharkhand', district: 'Seraikela Kharsawan', mainPincode: '831013', directoryCategory: 'Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Adityapur (Seraikela Kharsawan)', 'Tender bidding support Adityapur (Seraikela Kharsawan) Jharkhand', 'GeM tender consultant Adityapur (Seraikela Kharsawan)', 'Jharkhand e-tender bid assistance Adityapur (Seraikela Kharsawan)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Adityapur (Seraikela Kharsawan)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'chas', name: 'Chas', state: 'Jharkhand', district: 'Bokaro', mainPincode: '827013', directoryCategory: 'Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Chas', 'Tender bidding support Chas Jharkhand', 'GeM tender consultant Chas', 'Jharkhand e-tender bid assistance Chas'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Chas?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'mango', name: 'Mango', state: 'Jharkhand', district: 'East Singhbhum', mainPincode: '831012', directoryCategory: 'Municipal Corp.', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Mango', 'Tender bidding support Mango Jharkhand', 'GeM tender consultant Mango', 'Jharkhand e-tender bid assistance Mango'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Mango?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'chaibasa-west-singhbhum', name: 'Chaibasa (West Singhbhum)', state: 'Jharkhand', district: 'West Singhbhum', mainPincode: '833201', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Chaibasa (West Singhbhum)', 'Tender bidding support Chaibasa (West Singhbhum) Jharkhand', 'GeM tender consultant Chaibasa (West Singhbhum)', 'Jharkhand e-tender bid assistance Chaibasa (West Singhbhum)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Chaibasa (West Singhbhum)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'chatra', name: 'Chatra', state: 'Jharkhand', district: 'Chatra', mainPincode: '825401', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Chatra', 'Tender bidding support Chatra Jharkhand', 'GeM tender consultant Chatra', 'Jharkhand e-tender bid assistance Chatra'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Chatra?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'dumka', name: 'Dumka', state: 'Jharkhand', district: 'Dumka', mainPincode: '814101', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Dumka', 'Tender bidding support Dumka Jharkhand', 'GeM tender consultant Dumka', 'Jharkhand e-tender bid assistance Dumka'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Dumka?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'garhwa', name: 'Garhwa', state: 'Jharkhand', district: 'Garhwa', mainPincode: '822114', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Garhwa', 'Tender bidding support Garhwa Jharkhand', 'GeM tender consultant Garhwa', 'Jharkhand e-tender bid assistance Garhwa'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Garhwa?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'godda', name: 'Godda', state: 'Jharkhand', district: 'Godda', mainPincode: '814133', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Godda', 'Tender bidding support Godda Jharkhand', 'GeM tender consultant Godda', 'Jharkhand e-tender bid assistance Godda'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Godda?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'gumla', name: 'Gumla', state: 'Jharkhand', district: 'Gumla', mainPincode: '835207', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Gumla', 'Tender bidding support Gumla Jharkhand', 'GeM tender consultant Gumla', 'Jharkhand e-tender bid assistance Gumla'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Gumla?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'jamtara', name: 'Jamtara', state: 'Jharkhand', district: 'Jamtara', mainPincode: '815351', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Jamtara', 'Tender bidding support Jamtara Jharkhand', 'GeM tender consultant Jamtara', 'Jharkhand e-tender bid assistance Jamtara'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Jamtara?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'khunti', name: 'Khunti', state: 'Jharkhand', district: 'Khunti', mainPincode: '835210', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Khunti', 'Tender bidding support Khunti Jharkhand', 'GeM tender consultant Khunti', 'Jharkhand e-tender bid assistance Khunti'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Khunti?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'koderma', name: 'Koderma', state: 'Jharkhand', district: 'Koderma', mainPincode: '825410', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Koderma', 'Tender bidding support Koderma Jharkhand', 'GeM tender consultant Koderma', 'Jharkhand e-tender bid assistance Koderma'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Koderma?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'latehar', name: 'Latehar', state: 'Jharkhand', district: 'Latehar', mainPincode: '829206', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Latehar', 'Tender bidding support Latehar Jharkhand', 'GeM tender consultant Latehar', 'Jharkhand e-tender bid assistance Latehar'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Latehar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'lohardaga', name: 'Lohardaga', state: 'Jharkhand', district: 'Lohardaga', mainPincode: '835302', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Lohardaga', 'Tender bidding support Lohardaga Jharkhand', 'GeM tender consultant Lohardaga', 'Jharkhand e-tender bid assistance Lohardaga'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Lohardaga?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'pakur', name: 'Pakur', state: 'Jharkhand', district: 'Pakur', mainPincode: '816107', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Pakur', 'Tender bidding support Pakur Jharkhand', 'GeM tender consultant Pakur', 'Jharkhand e-tender bid assistance Pakur'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Pakur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'ramgarh', name: 'Ramgarh', state: 'Jharkhand', district: 'Ramgarh', mainPincode: '829122', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Ramgarh', 'Tender bidding support Ramgarh Jharkhand', 'GeM tender consultant Ramgarh', 'Jharkhand e-tender bid assistance Ramgarh'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Ramgarh?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'sahibganj', name: 'Sahibganj', state: 'Jharkhand', district: 'Sahibganj', mainPincode: '816109', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Sahibganj', 'Tender bidding support Sahibganj Jharkhand', 'GeM tender consultant Sahibganj', 'Jharkhand e-tender bid assistance Sahibganj'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Sahibganj?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'seraikela', name: 'Seraikela', state: 'Jharkhand', district: 'Seraikela Kharsawan', mainPincode: '833219', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Seraikela', 'Tender bidding support Seraikela Jharkhand', 'GeM tender consultant Seraikela', 'Jharkhand e-tender bid assistance Seraikela'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Seraikela?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'simdega', name: 'Simdega', state: 'Jharkhand', district: 'Simdega', mainPincode: '835223', directoryCategory: 'District HQ', region: 'East', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'Jharkhand Tenders (jharkhandtenders.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Jharkhand state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Simdega', 'Tender bidding support Simdega Jharkhand', 'GeM tender consultant Simdega', 'Jharkhand e-tender bid assistance Simdega'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Simdega?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'bhilai-durg', name: 'Bhilai (Durg)', state: 'Chhattisgarh', district: 'Durg', mainPincode: '490001', directoryCategory: 'Major City / Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Bhilai (Durg)', 'Tender bidding support Bhilai (Durg) Chhattisgarh', 'GeM tender consultant Bhilai (Durg)', 'Chhattisgarh e-tender bid assistance Bhilai (Durg)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bhilai (Durg)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'bilaspur-cg', name: 'Bilaspur', state: 'Chhattisgarh', district: 'Bilaspur', mainPincode: '495001', directoryCategory: 'Major City / Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Bilaspur', 'Tender bidding support Bilaspur Chhattisgarh', 'GeM tender consultant Bilaspur', 'Chhattisgarh e-tender bid assistance Bilaspur'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bilaspur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'korba', name: 'Korba', state: 'Chhattisgarh', district: 'Korba', mainPincode: '495677', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Korba', 'Tender bidding support Korba Chhattisgarh', 'GeM tender consultant Korba', 'Chhattisgarh e-tender bid assistance Korba'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Korba?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'durg', name: 'Durg', state: 'Chhattisgarh', district: 'Durg', mainPincode: '491001', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Durg', 'Tender bidding support Durg Chhattisgarh', 'GeM tender consultant Durg', 'Chhattisgarh e-tender bid assistance Durg'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Durg?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'rajnandgaon', name: 'Rajnandgaon', state: 'Chhattisgarh', district: 'Rajnandgaon', mainPincode: '491441', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Rajnandgaon', 'Tender bidding support Rajnandgaon Chhattisgarh', 'GeM tender consultant Rajnandgaon', 'Chhattisgarh e-tender bid assistance Rajnandgaon'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Rajnandgaon?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'raigarh-cg', name: 'Raigarh', state: 'Chhattisgarh', district: 'Raigarh', mainPincode: '496001', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Raigarh', 'Tender bidding support Raigarh Chhattisgarh', 'GeM tender consultant Raigarh', 'Chhattisgarh e-tender bid assistance Raigarh'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Raigarh?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'jagdalpur-bastar', name: 'Jagdalpur (Bastar)', state: 'Chhattisgarh', district: 'Bastar', mainPincode: '494001', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Jagdalpur (Bastar)', 'Tender bidding support Jagdalpur (Bastar) Chhattisgarh', 'GeM tender consultant Jagdalpur (Bastar)', 'Chhattisgarh e-tender bid assistance Jagdalpur (Bastar)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Jagdalpur (Bastar)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'ambikapur-surguja', name: 'Ambikapur (Surguja)', state: 'Chhattisgarh', district: 'Surguja', mainPincode: '497001', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Ambikapur (Surguja)', 'Tender bidding support Ambikapur (Surguja) Chhattisgarh', 'GeM tender consultant Ambikapur (Surguja)', 'Chhattisgarh e-tender bid assistance Ambikapur (Surguja)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Ambikapur (Surguja)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'dhamtari', name: 'Dhamtari', state: 'Chhattisgarh', district: 'Dhamtari', mainPincode: '493773', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Dhamtari', 'Tender bidding support Dhamtari Chhattisgarh', 'GeM tender consultant Dhamtari', 'Chhattisgarh e-tender bid assistance Dhamtari'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Dhamtari?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'chirmiri-mcb', name: 'Chirmiri (MCB)', state: 'Chhattisgarh', district: 'Manendragarh-Chirmiri-Bharatpur', mainPincode: '497449', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Chirmiri (MCB)', 'Tender bidding support Chirmiri (MCB) Chhattisgarh', 'GeM tender consultant Chirmiri (MCB)', 'Chhattisgarh e-tender bid assistance Chirmiri (MCB)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Chirmiri (MCB)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'risali', name: 'Risali', state: 'Chhattisgarh', district: 'Durg', mainPincode: '490006', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Risali', 'Tender bidding support Risali Chhattisgarh', 'GeM tender consultant Risali', 'Chhattisgarh e-tender bid assistance Risali'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Risali?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'birgaon', name: 'Birgaon', state: 'Chhattisgarh', district: 'Raipur', mainPincode: '493221', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Birgaon', 'Tender bidding support Birgaon Chhattisgarh', 'GeM tender consultant Birgaon', 'Chhattisgarh e-tender bid assistance Birgaon'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Birgaon?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'bhilai-charoda', name: 'Bhilai-Charoda', state: 'Chhattisgarh', district: 'Durg', mainPincode: '490025', directoryCategory: 'Municipal Corp.', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Bhilai-Charoda', 'Tender bidding support Bhilai-Charoda Chhattisgarh', 'GeM tender consultant Bhilai-Charoda', 'Chhattisgarh e-tender bid assistance Bhilai-Charoda'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bhilai-Charoda?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'balod', name: 'Balod', state: 'Chhattisgarh', district: 'Balod', mainPincode: '491226', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Balod', 'Tender bidding support Balod Chhattisgarh', 'GeM tender consultant Balod', 'Chhattisgarh e-tender bid assistance Balod'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Balod?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'baloda-bazar', name: 'Baloda Bazar', state: 'Chhattisgarh', district: 'Baloda Bazar', mainPincode: '493332', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Baloda Bazar', 'Tender bidding support Baloda Bazar Chhattisgarh', 'GeM tender consultant Baloda Bazar', 'Chhattisgarh e-tender bid assistance Baloda Bazar'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Baloda Bazar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'balrampur-cg', name: 'Balrampur', state: 'Chhattisgarh', district: 'Balrampur', mainPincode: '497119', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Balrampur', 'Tender bidding support Balrampur Chhattisgarh', 'GeM tender consultant Balrampur', 'Chhattisgarh e-tender bid assistance Balrampur'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Balrampur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'bemetara', name: 'Bemetara', state: 'Chhattisgarh', district: 'Bemetara', mainPincode: '491335', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Bemetara', 'Tender bidding support Bemetara Chhattisgarh', 'GeM tender consultant Bemetara', 'Chhattisgarh e-tender bid assistance Bemetara'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bemetara?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'bijapur-cg', name: 'Bijapur', state: 'Chhattisgarh', district: 'Bijapur', mainPincode: '494444', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Bijapur', 'Tender bidding support Bijapur Chhattisgarh', 'GeM tender consultant Bijapur', 'Chhattisgarh e-tender bid assistance Bijapur'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bijapur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'dantewada', name: 'Dantewada', state: 'Chhattisgarh', district: 'Dantewada', mainPincode: '494449', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Dantewada', 'Tender bidding support Dantewada Chhattisgarh', 'GeM tender consultant Dantewada', 'Chhattisgarh e-tender bid assistance Dantewada'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Dantewada?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'gariaband', name: 'Gariaband', state: 'Chhattisgarh', district: 'Gariaband', mainPincode: '493889', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Gariaband', 'Tender bidding support Gariaband Chhattisgarh', 'GeM tender consultant Gariaband', 'Chhattisgarh e-tender bid assistance Gariaband'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Gariaband?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'gaurela-pendra-marwahi', name: 'Gaurela-Pendra-Marwahi', state: 'Chhattisgarh', district: 'Gaurela-Pendra-Marwahi', mainPincode: '495117', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Gaurela-Pendra-Marwahi', 'Tender bidding support Gaurela-Pendra-Marwahi Chhattisgarh', 'GeM tender consultant Gaurela-Pendra-Marwahi', 'Chhattisgarh e-tender bid assistance Gaurela-Pendra-Marwahi'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Gaurela-Pendra-Marwahi?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'janjgir-champa', name: 'Janjgir-Champa', state: 'Chhattisgarh', district: 'Janjgir-Champa', mainPincode: '495668', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Janjgir-Champa', 'Tender bidding support Janjgir-Champa Chhattisgarh', 'GeM tender consultant Janjgir-Champa', 'Chhattisgarh e-tender bid assistance Janjgir-Champa'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Janjgir-Champa?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'jashpur-nagar', name: 'Jashpur Nagar', state: 'Chhattisgarh', district: 'Jashpur', mainPincode: '496331', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Jashpur Nagar', 'Tender bidding support Jashpur Nagar Chhattisgarh', 'GeM tender consultant Jashpur Nagar', 'Chhattisgarh e-tender bid assistance Jashpur Nagar'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Jashpur Nagar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'kabirdham-kawardha', name: 'Kabirdham (Kawardha)', state: 'Chhattisgarh', district: 'Kabirdham', mainPincode: '491995', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Kabirdham (Kawardha)', 'Tender bidding support Kabirdham (Kawardha) Chhattisgarh', 'GeM tender consultant Kabirdham (Kawardha)', 'Chhattisgarh e-tender bid assistance Kabirdham (Kawardha)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Kabirdham (Kawardha)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'kanker-uttar-bastar', name: 'Kanker (Uttar Bastar)', state: 'Chhattisgarh', district: 'Kanker', mainPincode: '494334', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Kanker (Uttar Bastar)', 'Tender bidding support Kanker (Uttar Bastar) Chhattisgarh', 'GeM tender consultant Kanker (Uttar Bastar)', 'Chhattisgarh e-tender bid assistance Kanker (Uttar Bastar)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Kanker (Uttar Bastar)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'khairagarh-chhuikhadan-gandai', name: 'Khairagarh-Chhuikhadan-Gandai', state: 'Chhattisgarh', district: 'Khairagarh-Chhuikhadan-Gandai', mainPincode: '491881', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Khairagarh-Chhuikhadan-Gandai', 'Tender bidding support Khairagarh-Chhuikhadan-Gandai Chhattisgarh', 'GeM tender consultant Khairagarh-Chhuikhadan-Gandai', 'Chhattisgarh e-tender bid assistance Khairagarh-Chhuikhadan-Gandai'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Khairagarh-Chhuikhadan-Gandai?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'kondagaon', name: 'Kondagaon', state: 'Chhattisgarh', district: 'Kondagaon', mainPincode: '494226', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Kondagaon', 'Tender bidding support Kondagaon Chhattisgarh', 'GeM tender consultant Kondagaon', 'Chhattisgarh e-tender bid assistance Kondagaon'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Kondagaon?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'mahasamund', name: 'Mahasamund', state: 'Chhattisgarh', district: 'Mahasamund', mainPincode: '493445', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Mahasamund', 'Tender bidding support Mahasamund Chhattisgarh', 'GeM tender consultant Mahasamund', 'Chhattisgarh e-tender bid assistance Mahasamund'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Mahasamund?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'manendragarh-chirmiri-bharatpur', name: 'Manendragarh-Chirmiri-Bharatpur', state: 'Chhattisgarh', district: 'Manendragarh-Chirmiri-Bharatpur', mainPincode: '497442', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Manendragarh-Chirmiri-Bharatpur', 'Tender bidding support Manendragarh-Chirmiri-Bharatpur Chhattisgarh', 'GeM tender consultant Manendragarh-Chirmiri-Bharatpur', 'Chhattisgarh e-tender bid assistance Manendragarh-Chirmiri-Bharatpur'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Manendragarh-Chirmiri-Bharatpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'mohla-manpur-ambagarh-chowki', name: 'Mohla-Manpur-Ambagarh Chowki', state: 'Chhattisgarh', district: 'Mohla-Manpur-Ambagarh Chowki', mainPincode: '491666', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Mohla-Manpur-Ambagarh Chowki', 'Tender bidding support Mohla-Manpur-Ambagarh Chowki Chhattisgarh', 'GeM tender consultant Mohla-Manpur-Ambagarh Chowki', 'Chhattisgarh e-tender bid assistance Mohla-Manpur-Ambagarh Chowki'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Mohla-Manpur-Ambagarh Chowki?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'mungeli', name: 'Mungeli', state: 'Chhattisgarh', district: 'Mungeli', mainPincode: '495334', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Mungeli', 'Tender bidding support Mungeli Chhattisgarh', 'GeM tender consultant Mungeli', 'Chhattisgarh e-tender bid assistance Mungeli'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Mungeli?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'narayanpur', name: 'Narayanpur', state: 'Chhattisgarh', district: 'Narayanpur', mainPincode: '494661', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Narayanpur', 'Tender bidding support Narayanpur Chhattisgarh', 'GeM tender consultant Narayanpur', 'Chhattisgarh e-tender bid assistance Narayanpur'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Narayanpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'sakti', name: 'Sakti', state: 'Chhattisgarh', district: 'Sakti', mainPincode: '495689', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Sakti', 'Tender bidding support Sakti Chhattisgarh', 'GeM tender consultant Sakti', 'Chhattisgarh e-tender bid assistance Sakti'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Sakti?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'sarangarh-bilaigarh', name: 'Sarangarh-Bilaigarh', state: 'Chhattisgarh', district: 'Sarangarh-Bilaigarh', mainPincode: '496445', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Sarangarh-Bilaigarh', 'Tender bidding support Sarangarh-Bilaigarh Chhattisgarh', 'GeM tender consultant Sarangarh-Bilaigarh', 'Chhattisgarh e-tender bid assistance Sarangarh-Bilaigarh'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Sarangarh-Bilaigarh?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'sukma', name: 'Sukma', state: 'Chhattisgarh', district: 'Sukma', mainPincode: '494111', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Sukma', 'Tender bidding support Sukma Chhattisgarh', 'GeM tender consultant Sukma', 'Chhattisgarh e-tender bid assistance Sukma'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Sukma?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'surajpur', name: 'Surajpur', state: 'Chhattisgarh', district: 'Surajpur', mainPincode: '497229', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Surajpur', 'Tender bidding support Surajpur Chhattisgarh', 'GeM tender consultant Surajpur', 'Chhattisgarh e-tender bid assistance Surajpur'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Surajpur?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },
  { id: 'baikunthpur-korea', name: 'Baikunthpur (Korea)', state: 'Chhattisgarh', district: 'Korea', mainPincode: '497335', directoryCategory: 'District HQ', region: 'Central', activeTendersEstimate: 'Tender availability varies by department and procurement portal', portal: 'CG eProc (eproc.cgstate.gov.in) & GeM', keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'Chhattisgarh state departments'], topSectors: ['Government supply and procurement', 'Civil and infrastructure works', 'Industrial and mining supplies', 'Manpower and facility services'], localSeoKeywords: ['Tender consultancy Baikunthpur (Korea)', 'Tender bidding support Baikunthpur (Korea) Chhattisgarh', 'GeM tender consultant Baikunthpur (Korea)', 'Chhattisgarh e-tender bid assistance Baikunthpur (Korea)'], supportHours: 'Remote consultancy support across India; contact for availability.', faqs: [{ q: 'Does BidTender4U provide tender consultancy in Baikunthpur (Korea)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }] },

  {
    id: 'faridabad', name: 'Faridabad', state: 'Haryana', district: 'Faridabad', mainPincode: '121001', directoryCategory: 'Major City / Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Faridabad', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Faridabad', 'Haryana eTender bidding support Faridabad', 'GeM tender consultant Faridabad', 'Remote tender documentation support Faridabad'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Faridabad?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Faridabad and across India. We do not claim a local office here.' }],
  },
  {
    id: 'panipat', name: 'Panipat', state: 'Haryana', district: 'Panipat', mainPincode: '132103', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Panipat', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Panipat', 'Haryana eTender bidding support Panipat', 'GeM tender consultant Panipat', 'Remote tender documentation support Panipat'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Panipat?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Panipat and across India. We do not claim a local office here.' }],
  },
  {
    id: 'ambala', name: 'Ambala', state: 'Haryana', district: 'Ambala', mainPincode: '134003', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Ambala', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Ambala', 'Haryana eTender bidding support Ambala', 'GeM tender consultant Ambala', 'Remote tender documentation support Ambala'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Ambala?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Ambala and across India. We do not claim a local office here.' }],
  },
  {
    id: 'yamunanagar', name: 'Yamunanagar', state: 'Haryana', district: 'Yamunanagar', mainPincode: '135001', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Yamunanagar', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Yamunanagar', 'Haryana eTender bidding support Yamunanagar', 'GeM tender consultant Yamunanagar', 'Remote tender documentation support Yamunanagar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Yamunanagar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Yamunanagar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'rohtak', name: 'Rohtak', state: 'Haryana', district: 'Rohtak', mainPincode: '124001', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Rohtak', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Rohtak', 'Haryana eTender bidding support Rohtak', 'GeM tender consultant Rohtak', 'Remote tender documentation support Rohtak'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Rohtak?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Rohtak and across India. We do not claim a local office here.' }],
  },
  {
    id: 'hisar', name: 'Hisar', state: 'Haryana', district: 'Hisar', mainPincode: '125001', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Hisar', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Hisar', 'Haryana eTender bidding support Hisar', 'GeM tender consultant Hisar', 'Remote tender documentation support Hisar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Hisar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Hisar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'karnal', name: 'Karnal', state: 'Haryana', district: 'Karnal', mainPincode: '132001', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Karnal', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Karnal', 'Haryana eTender bidding support Karnal', 'GeM tender consultant Karnal', 'Remote tender documentation support Karnal'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Karnal?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Karnal and across India. We do not claim a local office here.' }],
  },
  {
    id: 'sonipat', name: 'Sonipat', state: 'Haryana', district: 'Sonipat', mainPincode: '131001', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Sonipat', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Sonipat', 'Haryana eTender bidding support Sonipat', 'GeM tender consultant Sonipat', 'Remote tender documentation support Sonipat'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Sonipat?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Sonipat and across India. We do not claim a local office here.' }],
  },
  {
    id: 'panchkula', name: 'Panchkula', state: 'Haryana', district: 'Panchkula', mainPincode: '134109', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Panchkula', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Panchkula', 'Haryana eTender bidding support Panchkula', 'GeM tender consultant Panchkula', 'Remote tender documentation support Panchkula'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Panchkula?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Panchkula and across India. We do not claim a local office here.' }],
  },
  {
    id: 'manesar', name: 'Manesar', state: 'Haryana', district: 'Manesar', mainPincode: '122051', directoryCategory: 'Municipal Corp.',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Manesar', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Manesar', 'Haryana eTender bidding support Manesar', 'GeM tender consultant Manesar', 'Remote tender documentation support Manesar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Manesar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Manesar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'bhiwani', name: 'Bhiwani', state: 'Haryana', district: 'Bhiwani', mainPincode: '127021', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Bhiwani', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Bhiwani', 'Haryana eTender bidding support Bhiwani', 'GeM tender consultant Bhiwani', 'Remote tender documentation support Bhiwani'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Bhiwani?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Bhiwani and across India. We do not claim a local office here.' }],
  },
  {
    id: 'charkhi-dadri', name: 'Charkhi Dadri', state: 'Haryana', district: 'Charkhi Dadri', mainPincode: '127306', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Charkhi Dadri', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Charkhi Dadri', 'Haryana eTender bidding support Charkhi Dadri', 'GeM tender consultant Charkhi Dadri', 'Remote tender documentation support Charkhi Dadri'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Charkhi Dadri?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Charkhi Dadri and across India. We do not claim a local office here.' }],
  },
  {
    id: 'fatehabad', name: 'Fatehabad', state: 'Haryana', district: 'Fatehabad', mainPincode: '125050', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Fatehabad', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Fatehabad', 'Haryana eTender bidding support Fatehabad', 'GeM tender consultant Fatehabad', 'Remote tender documentation support Fatehabad'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Fatehabad?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Fatehabad and across India. We do not claim a local office here.' }],
  },
  {
    id: 'jhajjar', name: 'Jhajjar', state: 'Haryana', district: 'Jhajjar', mainPincode: '124103', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Jhajjar', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Jhajjar', 'Haryana eTender bidding support Jhajjar', 'GeM tender consultant Jhajjar', 'Remote tender documentation support Jhajjar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Jhajjar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Jhajjar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'jind', name: 'Jind', state: 'Haryana', district: 'Jind', mainPincode: '126102', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Jind', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Jind', 'Haryana eTender bidding support Jind', 'GeM tender consultant Jind', 'Remote tender documentation support Jind'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Jind?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Jind and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kaithal', name: 'Kaithal', state: 'Haryana', district: 'Kaithal', mainPincode: '136027', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Kaithal', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kaithal', 'Haryana eTender bidding support Kaithal', 'GeM tender consultant Kaithal', 'Remote tender documentation support Kaithal'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kaithal?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kaithal and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kurukshetra-thanesar', name: 'Kurukshetra (Thanesar)', state: 'Haryana', district: 'Kurukshetra', mainPincode: '136118', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Kurukshetra', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kurukshetra (Thanesar)', 'Haryana eTender bidding support Kurukshetra (Thanesar)', 'GeM tender consultant Kurukshetra (Thanesar)', 'Remote tender documentation support Kurukshetra (Thanesar)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kurukshetra (Thanesar)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kurukshetra (Thanesar) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'mahendragarh-narnaul', name: 'Mahendragarh (Narnaul)', state: 'Haryana', district: 'Mahendragarh', mainPincode: '123001', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Mahendragarh', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Mahendragarh (Narnaul)', 'Haryana eTender bidding support Mahendragarh (Narnaul)', 'GeM tender consultant Mahendragarh (Narnaul)', 'Remote tender documentation support Mahendragarh (Narnaul)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Mahendragarh (Narnaul)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Mahendragarh (Narnaul) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'nuh-mewat', name: 'Nuh (Mewat)', state: 'Haryana', district: 'Nuh', mainPincode: '122107', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Nuh', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Nuh (Mewat)', 'Haryana eTender bidding support Nuh (Mewat)', 'GeM tender consultant Nuh (Mewat)', 'Remote tender documentation support Nuh (Mewat)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Nuh (Mewat)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Nuh (Mewat) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'palwal', name: 'Palwal', state: 'Haryana', district: 'Palwal', mainPincode: '121102', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Palwal', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Palwal', 'Haryana eTender bidding support Palwal', 'GeM tender consultant Palwal', 'Remote tender documentation support Palwal'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Palwal?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Palwal and across India. We do not claim a local office here.' }],
  },
  {
    id: 'rewari', name: 'Rewari', state: 'Haryana', district: 'Rewari', mainPincode: '123401', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Rewari', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Rewari', 'Haryana eTender bidding support Rewari', 'GeM tender consultant Rewari', 'Remote tender documentation support Rewari'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Rewari?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Rewari and across India. We do not claim a local office here.' }],
  },
  {
    id: 'sirsa', name: 'Sirsa', state: 'Haryana', district: 'Sirsa', mainPincode: '125055', directoryCategory: 'District HQ',
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Haryana eTenders (etenders.hry.nic.in) & GeM',
    keyAuthorities: ['District Administration Sirsa', 'Haryana state departments', 'Municipal Corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Sirsa', 'Haryana eTender bidding support Sirsa', 'GeM tender consultant Sirsa', 'Remote tender documentation support Sirsa'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Sirsa?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Sirsa and across India. We do not claim a local office here.' }],
  },
  {
    id: 'ludhiana', name: "Ludhiana", state: 'Punjab', district: "Ludhiana", mainPincode: '141001', directoryCategory: "Major City / Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Ludhiana', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Ludhiana', 'eTender bidding support Ludhiana', 'GeM tender consultant Ludhiana', 'Remote tender documentation support Ludhiana'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Ludhiana?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Ludhiana and across India. We do not claim a local office here.' }],
  },
  {
    id: 'amritsar', name: "Amritsar", state: 'Punjab', district: "Amritsar", mainPincode: '143001', directoryCategory: "Major City / Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Amritsar', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Amritsar', 'eTender bidding support Amritsar', 'GeM tender consultant Amritsar', 'Remote tender documentation support Amritsar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Amritsar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Amritsar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'jalandhar', name: "Jalandhar", state: 'Punjab', district: "Jalandhar", mainPincode: '144001', directoryCategory: "Major City / Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Jalandhar', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Jalandhar', 'eTender bidding support Jalandhar', 'GeM tender consultant Jalandhar', 'Remote tender documentation support Jalandhar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Jalandhar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Jalandhar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'patiala', name: "Patiala", state: 'Punjab', district: "Patiala", mainPincode: '147001', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Patiala', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Patiala', 'eTender bidding support Patiala', 'GeM tender consultant Patiala', 'Remote tender documentation support Patiala'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Patiala?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Patiala and across India. We do not claim a local office here.' }],
  },
  {
    id: 'bathinda', name: "Bathinda", state: 'Punjab', district: "Bathinda", mainPincode: '151001', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Bathinda', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Bathinda', 'eTender bidding support Bathinda', 'GeM tender consultant Bathinda', 'Remote tender documentation support Bathinda'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Bathinda?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Bathinda and across India. We do not claim a local office here.' }],
  },
  {
    id: 'mohali-sas-nagar', name: "Mohali (SAS Nagar)", state: 'Punjab', district: "SAS Nagar", mainPincode: '160055', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration SAS Nagar', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Mohali (SAS Nagar)', 'eTender bidding support Mohali (SAS Nagar)', 'GeM tender consultant Mohali (SAS Nagar)', 'Remote tender documentation support Mohali (SAS Nagar)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Mohali (SAS Nagar)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Mohali (SAS Nagar) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'pathankot', name: "Pathankot", state: 'Punjab', district: "Pathankot", mainPincode: '145001', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Pathankot', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Pathankot', 'eTender bidding support Pathankot', 'GeM tender consultant Pathankot', 'Remote tender documentation support Pathankot'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Pathankot?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Pathankot and across India. We do not claim a local office here.' }],
  },
  {
    id: 'hoshiarpur', name: "Hoshiarpur", state: 'Punjab', district: "Hoshiarpur", mainPincode: '146001', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Hoshiarpur', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Hoshiarpur', 'eTender bidding support Hoshiarpur', 'GeM tender consultant Hoshiarpur', 'Remote tender documentation support Hoshiarpur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Hoshiarpur?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Hoshiarpur and across India. We do not claim a local office here.' }],
  },
  {
    id: 'batala', name: "Batala", state: 'Punjab', district: "Gurdaspur", mainPincode: '143505', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Gurdaspur', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Batala', 'eTender bidding support Batala', 'GeM tender consultant Batala', 'Remote tender documentation support Batala'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Batala?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Batala and across India. We do not claim a local office here.' }],
  },
  {
    id: 'moga', name: "Moga", state: 'Punjab', district: "Moga", mainPincode: '142001', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Moga', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Moga', 'eTender bidding support Moga', 'GeM tender consultant Moga', 'Remote tender documentation support Moga'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Moga?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Moga and across India. We do not claim a local office here.' }],
  },
  {
    id: 'abohar', name: "Abohar", state: 'Punjab', district: "Fazilka", mainPincode: '152116', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Fazilka', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Abohar', 'eTender bidding support Abohar', 'GeM tender consultant Abohar', 'Remote tender documentation support Abohar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Abohar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Abohar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kapurthala', name: "Kapurthala", state: 'Punjab', district: "Kapurthala", mainPincode: '144601', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Kapurthala', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kapurthala', 'eTender bidding support Kapurthala', 'GeM tender consultant Kapurthala', 'Remote tender documentation support Kapurthala'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kapurthala?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kapurthala and across India. We do not claim a local office here.' }],
  },
  {
    id: 'phagwara', name: "Phagwara", state: 'Punjab', district: "Kapurthala", mainPincode: '144401', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Kapurthala', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Phagwara', 'eTender bidding support Phagwara', 'GeM tender consultant Phagwara', 'Remote tender documentation support Phagwara'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Phagwara?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Phagwara and across India. We do not claim a local office here.' }],
  },
  {
    id: 'barnala', name: "Barnala", state: 'Punjab', district: "Barnala", mainPincode: '148101', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Barnala', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Barnala', 'eTender bidding support Barnala', 'GeM tender consultant Barnala', 'Remote tender documentation support Barnala'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Barnala?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Barnala and across India. We do not claim a local office here.' }],
  },
  {
    id: 'faridkot', name: "Faridkot", state: 'Punjab', district: "Faridkot", mainPincode: '151203', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Faridkot', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Faridkot', 'eTender bidding support Faridkot', 'GeM tender consultant Faridkot', 'Remote tender documentation support Faridkot'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Faridkot?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Faridkot and across India. We do not claim a local office here.' }],
  },
  {
    id: 'fatehgarh-sahib-sirhind', name: "Fatehgarh Sahib (Sirhind)", state: 'Punjab', district: "Fatehgarh Sahib", mainPincode: '140406', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Fatehgarh Sahib', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Fatehgarh Sahib (Sirhind)', 'eTender bidding support Fatehgarh Sahib (Sirhind)', 'GeM tender consultant Fatehgarh Sahib (Sirhind)', 'Remote tender documentation support Fatehgarh Sahib (Sirhind)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Fatehgarh Sahib (Sirhind)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Fatehgarh Sahib (Sirhind) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'fazilka', name: "Fazilka", state: 'Punjab', district: "Fazilka", mainPincode: '152123', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Fazilka', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Fazilka', 'eTender bidding support Fazilka', 'GeM tender consultant Fazilka', 'Remote tender documentation support Fazilka'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Fazilka?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Fazilka and across India. We do not claim a local office here.' }],
  },
  {
    id: 'firozpur', name: "Firozpur", state: 'Punjab', district: "Firozpur", mainPincode: '152002', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Firozpur', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Firozpur', 'eTender bidding support Firozpur', 'GeM tender consultant Firozpur', 'Remote tender documentation support Firozpur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Firozpur?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Firozpur and across India. We do not claim a local office here.' }],
  },
  {
    id: 'gurdaspur', name: "Gurdaspur", state: 'Punjab', district: "Gurdaspur", mainPincode: '143521', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Gurdaspur', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Gurdaspur', 'eTender bidding support Gurdaspur', 'GeM tender consultant Gurdaspur', 'Remote tender documentation support Gurdaspur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Gurdaspur?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Gurdaspur and across India. We do not claim a local office here.' }],
  },
  {
    id: 'malerkotla', name: "Malerkotla", state: 'Punjab', district: "Malerkotla", mainPincode: '148023', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Malerkotla', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Malerkotla', 'eTender bidding support Malerkotla', 'GeM tender consultant Malerkotla', 'Remote tender documentation support Malerkotla'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Malerkotla?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Malerkotla and across India. We do not claim a local office here.' }],
  },
  {
    id: 'mansa', name: "Mansa", state: 'Punjab', district: "Mansa", mainPincode: '151505', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Mansa', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Mansa', 'eTender bidding support Mansa', 'GeM tender consultant Mansa', 'Remote tender documentation support Mansa'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Mansa?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Mansa and across India. We do not claim a local office here.' }],
  },
  {
    id: 'muktsar-sri-muktsar-sahib', name: "Muktsar (Sri Muktsar Sahib)", state: 'Punjab', district: "Sri Muktsar Sahib", mainPincode: '152026', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Sri Muktsar Sahib', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Muktsar (Sri Muktsar Sahib)', 'eTender bidding support Muktsar (Sri Muktsar Sahib)', 'GeM tender consultant Muktsar (Sri Muktsar Sahib)', 'Remote tender documentation support Muktsar (Sri Muktsar Sahib)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Muktsar (Sri Muktsar Sahib)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Muktsar (Sri Muktsar Sahib) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'rupnagar-ropar', name: "Rupnagar (Ropar)", state: 'Punjab', district: "Rupnagar", mainPincode: '140001', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Rupnagar', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Rupnagar (Ropar)', 'eTender bidding support Rupnagar (Ropar)', 'GeM tender consultant Rupnagar (Ropar)', 'Remote tender documentation support Rupnagar (Ropar)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Rupnagar (Ropar)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Rupnagar (Ropar) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'sangrur', name: "Sangrur", state: 'Punjab', district: "Sangrur", mainPincode: '148001', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Sangrur', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Sangrur', 'eTender bidding support Sangrur', 'GeM tender consultant Sangrur', 'Remote tender documentation support Sangrur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Sangrur?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Sangrur and across India. We do not claim a local office here.' }],
  },
  {
    id: 'sbs-nagar-nawanshahr', name: "SBS Nagar (Nawanshahr)", state: 'Punjab', district: "Shaheed Bhagat Singh Nagar", mainPincode: '144514', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Shaheed Bhagat Singh Nagar', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy SBS Nagar (Nawanshahr)', 'eTender bidding support SBS Nagar (Nawanshahr)', 'GeM tender consultant SBS Nagar (Nawanshahr)', 'Remote tender documentation support SBS Nagar (Nawanshahr)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in SBS Nagar (Nawanshahr)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in SBS Nagar (Nawanshahr) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'tarn-taran', name: "Tarn Taran", state: 'Punjab', district: "Tarn Taran", mainPincode: '143401', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Punjab eProc (eproc.punjab.gov.in) & GeM',
    keyAuthorities: ['District Administration Tarn Taran', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Tarn Taran', 'eTender bidding support Tarn Taran', 'GeM tender consultant Tarn Taran', 'Remote tender documentation support Tarn Taran'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Tarn Taran?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Tarn Taran and across India. We do not claim a local office here.' }],
  },
  {
    id: 'srinagar', name: "Srinagar", state: 'Jammu & Kashmir', district: "Srinagar", mainPincode: '190001', directoryCategory: "Summer Capital / Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Srinagar', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Srinagar', 'eTender bidding support Srinagar', 'GeM tender consultant Srinagar', 'Remote tender documentation support Srinagar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Srinagar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Srinagar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'jammu', name: "Jammu", state: 'Jammu & Kashmir', district: "Jammu", mainPincode: '180001', directoryCategory: "Winter Capital / Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Jammu', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Jammu', 'eTender bidding support Jammu', 'GeM tender consultant Jammu', 'Remote tender documentation support Jammu'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Jammu?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Jammu and across India. We do not claim a local office here.' }],
  },
  {
    id: 'anantnag', name: "Anantnag", state: 'Jammu & Kashmir', district: "Anantnag", mainPincode: '192101', directoryCategory: "District HQ / Major Town",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Anantnag', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Anantnag', 'eTender bidding support Anantnag', 'GeM tender consultant Anantnag', 'Remote tender documentation support Anantnag'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Anantnag?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Anantnag and across India. We do not claim a local office here.' }],
  },
  {
    id: 'baramulla', name: "Baramulla", state: 'Jammu & Kashmir', district: "Baramulla", mainPincode: '193101', directoryCategory: "District HQ / Major Town",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Baramulla', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Baramulla', 'eTender bidding support Baramulla', 'GeM tender consultant Baramulla', 'Remote tender documentation support Baramulla'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Baramulla?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Baramulla and across India. We do not claim a local office here.' }],
  },
  {
    id: 'udhampur', name: "Udhampur", state: 'Jammu & Kashmir', district: "Udhampur", mainPincode: '182101', directoryCategory: "District HQ / Major Town",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Udhampur', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Udhampur', 'eTender bidding support Udhampur', 'GeM tender consultant Udhampur', 'Remote tender documentation support Udhampur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Udhampur?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Udhampur and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kathua', name: "Kathua", state: 'Jammu & Kashmir', district: "Kathua", mainPincode: '184101', directoryCategory: "District HQ / Major Town",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kathua', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kathua', 'eTender bidding support Kathua', 'GeM tender consultant Kathua', 'Remote tender documentation support Kathua'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kathua?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kathua and across India. We do not claim a local office here.' }],
  },
  {
    id: 'budgam', name: "Budgam", state: 'Jammu & Kashmir', district: "Budgam", mainPincode: '191111', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Budgam', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Budgam', 'eTender bidding support Budgam', 'GeM tender consultant Budgam', 'Remote tender documentation support Budgam'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Budgam?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Budgam and across India. We do not claim a local office here.' }],
  },
  {
    id: 'bandipora', name: "Bandipora", state: 'Jammu & Kashmir', district: "Bandipora", mainPincode: '193502', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Bandipora', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Bandipora', 'eTender bidding support Bandipora', 'GeM tender consultant Bandipora', 'Remote tender documentation support Bandipora'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Bandipora?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Bandipora and across India. We do not claim a local office here.' }],
  },
  {
    id: 'doda', name: "Doda", state: 'Jammu & Kashmir', district: "Doda", mainPincode: '182202', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Doda', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Doda', 'eTender bidding support Doda', 'GeM tender consultant Doda', 'Remote tender documentation support Doda'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Doda?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Doda and across India. We do not claim a local office here.' }],
  },
  {
    id: 'ganderbal', name: "Ganderbal", state: 'Jammu & Kashmir', district: "Ganderbal", mainPincode: '191201', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Ganderbal', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Ganderbal', 'eTender bidding support Ganderbal', 'GeM tender consultant Ganderbal', 'Remote tender documentation support Ganderbal'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Ganderbal?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Ganderbal and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kishtwar', name: "Kishtwar", state: 'Jammu & Kashmir', district: "Kishtwar", mainPincode: '182204', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kishtwar', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kishtwar', 'eTender bidding support Kishtwar', 'GeM tender consultant Kishtwar', 'Remote tender documentation support Kishtwar'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kishtwar?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kishtwar and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kulgam', name: "Kulgam", state: 'Jammu & Kashmir', district: "Kulgam", mainPincode: '192231', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kulgam', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kulgam', 'eTender bidding support Kulgam', 'GeM tender consultant Kulgam', 'Remote tender documentation support Kulgam'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kulgam?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kulgam and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kupwara', name: "Kupwara", state: 'Jammu & Kashmir', district: "Kupwara", mainPincode: '193222', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kupwara', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kupwara', 'eTender bidding support Kupwara', 'GeM tender consultant Kupwara', 'Remote tender documentation support Kupwara'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kupwara?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kupwara and across India. We do not claim a local office here.' }],
  },
  {
    id: 'poonch', name: "Poonch", state: 'Jammu & Kashmir', district: "Poonch", mainPincode: '185101', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Poonch', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Poonch', 'eTender bidding support Poonch', 'GeM tender consultant Poonch', 'Remote tender documentation support Poonch'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Poonch?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Poonch and across India. We do not claim a local office here.' }],
  },
  {
    id: 'pulwama', name: "Pulwama", state: 'Jammu & Kashmir', district: "Pulwama", mainPincode: '192301', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Pulwama', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Pulwama', 'eTender bidding support Pulwama', 'GeM tender consultant Pulwama', 'Remote tender documentation support Pulwama'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Pulwama?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Pulwama and across India. We do not claim a local office here.' }],
  },
  {
    id: 'rajouri', name: "Rajouri", state: 'Jammu & Kashmir', district: "Rajouri", mainPincode: '185131', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Rajouri', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Rajouri', 'eTender bidding support Rajouri', 'GeM tender consultant Rajouri', 'Remote tender documentation support Rajouri'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Rajouri?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Rajouri and across India. We do not claim a local office here.' }],
  },
  {
    id: 'ramban', name: "Ramban", state: 'Jammu & Kashmir', district: "Ramban", mainPincode: '182144', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Ramban', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Ramban', 'eTender bidding support Ramban', 'GeM tender consultant Ramban', 'Remote tender documentation support Ramban'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Ramban?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Ramban and across India. We do not claim a local office here.' }],
  },
  {
    id: 'reasi', name: "Reasi", state: 'Jammu & Kashmir', district: "Reasi", mainPincode: '182311', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Reasi', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Reasi', 'eTender bidding support Reasi', 'GeM tender consultant Reasi', 'Remote tender documentation support Reasi'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Reasi?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Reasi and across India. We do not claim a local office here.' }],
  },
  {
    id: 'samba', name: "Samba", state: 'Jammu & Kashmir', district: "Samba", mainPincode: '184121', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Samba', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Samba', 'eTender bidding support Samba', 'GeM tender consultant Samba', 'Remote tender documentation support Samba'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Samba?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Samba and across India. We do not claim a local office here.' }],
  },
  {
    id: 'shopian', name: "Shopian", state: 'Jammu & Kashmir', district: "Shopian", mainPincode: '192303', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'J&K e-Tenders (jktenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Shopian', 'State government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Civil infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Shopian', 'eTender bidding support Shopian', 'GeM tender consultant Shopian', 'Remote tender documentation support Shopian'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Shopian?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Shopian and across India. We do not claim a local office here.' }],
  },
  {
    id: 'shimla', name: "Shimla", state: 'Himachal Pradesh', district: "Shimla", mainPincode: '171001', directoryCategory: "Capital / Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Shimla', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Shimla', 'eTender bidding support Shimla', 'GeM tender consultant Shimla', 'Remote tender documentation support Shimla'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Shimla?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Shimla and across India. We do not claim a local office here.' }],
  },
  {
    id: 'dharamshala-kangra', name: "Dharamshala (Kangra)", state: 'Himachal Pradesh', district: "Kangra", mainPincode: '176215', directoryCategory: "Winter Capital / Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kangra', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Dharamshala (Kangra)', 'eTender bidding support Dharamshala (Kangra)', 'GeM tender consultant Dharamshala (Kangra)', 'Remote tender documentation support Dharamshala (Kangra)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Dharamshala (Kangra)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Dharamshala (Kangra) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'mandi', name: "Mandi", state: 'Himachal Pradesh', district: "Mandi", mainPincode: '175001', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Mandi', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Mandi', 'eTender bidding support Mandi', 'GeM tender consultant Mandi', 'Remote tender documentation support Mandi'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Mandi?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Mandi and across India. We do not claim a local office here.' }],
  },
  {
    id: 'solan', name: "Solan", state: 'Himachal Pradesh', district: "Solan", mainPincode: '173212', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Solan', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Solan', 'eTender bidding support Solan', 'GeM tender consultant Solan', 'Remote tender documentation support Solan'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Solan?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Solan and across India. We do not claim a local office here.' }],
  },
  {
    id: 'palampur', name: "Palampur", state: 'Himachal Pradesh', district: "Kangra", mainPincode: '176061', directoryCategory: "Municipal Corp.",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kangra', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Palampur', 'eTender bidding support Palampur', 'GeM tender consultant Palampur', 'Remote tender documentation support Palampur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Palampur?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Palampur and across India. We do not claim a local office here.' }],
  },
  {
    id: 'bilaspur', name: "Bilaspur", state: 'Himachal Pradesh', district: "Bilaspur", mainPincode: '174001', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Bilaspur', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Bilaspur', 'eTender bidding support Bilaspur', 'GeM tender consultant Bilaspur', 'Remote tender documentation support Bilaspur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Bilaspur?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Bilaspur and across India. We do not claim a local office here.' }],
  },
  {
    id: 'chamba', name: "Chamba", state: 'Himachal Pradesh', district: "Chamba", mainPincode: '176310', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Chamba', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Chamba', 'eTender bidding support Chamba', 'GeM tender consultant Chamba', 'Remote tender documentation support Chamba'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Chamba?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Chamba and across India. We do not claim a local office here.' }],
  },
  {
    id: 'keylong-lahaul-spiti', name: "Keylong (Lahaul & Spiti)", state: 'Himachal Pradesh', district: "Lahaul & Spiti", mainPincode: '175132', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Lahaul & Spiti', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Keylong (Lahaul & Spiti)', 'eTender bidding support Keylong (Lahaul & Spiti)', 'GeM tender consultant Keylong (Lahaul & Spiti)', 'Remote tender documentation support Keylong (Lahaul & Spiti)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Keylong (Lahaul & Spiti)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Keylong (Lahaul & Spiti) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'kullu', name: "Kullu", state: 'Himachal Pradesh', district: "Kullu", mainPincode: '175101', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kullu', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Kullu', 'eTender bidding support Kullu', 'GeM tender consultant Kullu', 'Remote tender documentation support Kullu'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Kullu?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Kullu and across India. We do not claim a local office here.' }],
  },
  {
    id: 'nahan-sirmaur', name: "Nahan (Sirmaur)", state: 'Himachal Pradesh', district: "Sirmaur", mainPincode: '173001', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Sirmaur', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Nahan (Sirmaur)', 'eTender bidding support Nahan (Sirmaur)', 'GeM tender consultant Nahan (Sirmaur)', 'Remote tender documentation support Nahan (Sirmaur)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Nahan (Sirmaur)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Nahan (Sirmaur) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'reckong-peo-kinnaur', name: "Reckong Peo (Kinnaur)", state: 'Himachal Pradesh', district: "Kinnaur", mainPincode: '172107', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Kinnaur', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Reckong Peo (Kinnaur)', 'eTender bidding support Reckong Peo (Kinnaur)', 'GeM tender consultant Reckong Peo (Kinnaur)', 'Remote tender documentation support Reckong Peo (Kinnaur)'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Reckong Peo (Kinnaur)?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Reckong Peo (Kinnaur) and across India. We do not claim a local office here.' }],
  },
  {
    id: 'una', name: "Una", state: 'Himachal Pradesh', district: "Una", mainPincode: '174303', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Una', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Una', 'eTender bidding support Una', 'GeM tender consultant Una', 'Remote tender documentation support Una'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Una?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Una and across India. We do not claim a local office here.' }],
  },

  {
    id: 'hamirpur-himachal-pradesh', name: "Hamirpur", state: 'Himachal Pradesh', district: "Hamirpur", mainPincode: '177001', directoryCategory: "District HQ",
    region: 'North', isHeadquarters: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'HP Tenders (hptenders.gov.in) & GeM',
    keyAuthorities: ['District Administration Hamirpur', 'Himachal Pradesh government departments', 'Municipal corporation / local authority where applicable'],
    topSectors: ['Government procurement and supplies', 'Road, hill infrastructure and maintenance', 'Manpower and facility services', 'Equipment and electrical maintenance'],
    localSeoKeywords: ['Tender consultancy Hamirpur Himachal Pradesh', 'eTender bidding support Hamirpur Himachal Pradesh', 'GeM tender consultant Hamirpur', 'Remote tender documentation support Hamirpur'],
    supportHours: 'Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: 'Do you provide tender consultancy in Hamirpur, Himachal Pradesh?', a: 'Yes. BidTender4U provides remote tender consultancy from Ahmedabad for bidders in Hamirpur, Himachal Pradesh and across India. We do not claim a local office here.' }],
  },
  {
    id: 'howrah', name: 'Howrah', state: 'West Bengal', district: 'Howrah', mainPincode: '711101', directoryCategory: 'Major City / District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Howrah', 'Tender bidding support Howrah West Bengal', 'GeM tender consultant Howrah', 'West Bengal e-tender bid assistance Howrah'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Howrah?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'asansol-paschim-bardhaman', name: 'Asansol (Paschim Bardhaman)', state: 'West Bengal', district: 'Paschim Bardhaman', mainPincode: '713301', directoryCategory: 'Major City / District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Asansol (Paschim Bardhaman)', 'Tender bidding support Asansol (Paschim Bardhaman) West Bengal', 'GeM tender consultant Asansol (Paschim Bardhaman)', 'West Bengal e-tender bid assistance Asansol (Paschim Bardhaman)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Asansol (Paschim Bardhaman)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'durgapur-paschim-bardhaman', name: 'Durgapur (Paschim Bardhaman)', state: 'West Bengal', district: 'Paschim Bardhaman', mainPincode: '713201', directoryCategory: 'Major City / Industrial', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Durgapur (Paschim Bardhaman)', 'Tender bidding support Durgapur (Paschim Bardhaman) West Bengal', 'GeM tender consultant Durgapur (Paschim Bardhaman)', 'West Bengal e-tender bid assistance Durgapur (Paschim Bardhaman)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Durgapur (Paschim Bardhaman)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'siliguri-darjeeling-jalpaiguri', name: 'Siliguri (Darjeeling / Jalpaiguri)', state: 'West Bengal', district: 'Darjeeling / Jalpaiguri', mainPincode: '734001', directoryCategory: 'Major City / North Bengal', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Siliguri (Darjeeling / Jalpaiguri)', 'Tender bidding support Siliguri (Darjeeling / Jalpaiguri) West Bengal', 'GeM tender consultant Siliguri (Darjeeling / Jalpaiguri)', 'West Bengal e-tender bid assistance Siliguri (Darjeeling / Jalpaiguri)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Siliguri (Darjeeling / Jalpaiguri)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'bardhaman-purba-bardhaman', name: 'Bardhaman (Purba Bardhaman)', state: 'West Bengal', district: 'Purba Bardhaman', mainPincode: '713101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bardhaman (Purba Bardhaman)', 'Tender bidding support Bardhaman (Purba Bardhaman) West Bengal', 'GeM tender consultant Bardhaman (Purba Bardhaman)', 'West Bengal e-tender bid assistance Bardhaman (Purba Bardhaman)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bardhaman (Purba Bardhaman)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'bidhannagar-salt-lake', name: 'Bidhannagar (Salt Lake)', state: 'West Bengal', district: 'North 24 Parganas', mainPincode: '700064', directoryCategory: 'Municipal Corp.', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bidhannagar (Salt Lake)', 'Tender bidding support Bidhannagar (Salt Lake) West Bengal', 'GeM tender consultant Bidhannagar (Salt Lake)', 'West Bengal e-tender bid assistance Bidhannagar (Salt Lake)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bidhannagar (Salt Lake)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'barasat-north-24-parganas', name: 'Barasat (North 24 Parganas)', state: 'West Bengal', district: 'North 24 Parganas', mainPincode: '743201', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Barasat (North 24 Parganas)', 'Tender bidding support Barasat (North 24 Parganas) West Bengal', 'GeM tender consultant Barasat (North 24 Parganas)', 'West Bengal e-tender bid assistance Barasat (North 24 Parganas)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Barasat (North 24 Parganas)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'alipore-south-24-parganas', name: 'Alipore (South 24 Parganas)', state: 'West Bengal', district: 'South 24 Parganas', mainPincode: '700027', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Alipore (South 24 Parganas)', 'Tender bidding support Alipore (South 24 Parganas) West Bengal', 'GeM tender consultant Alipore (South 24 Parganas)', 'West Bengal e-tender bid assistance Alipore (South 24 Parganas)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Alipore (South 24 Parganas)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'chinsurah-hooghly', name: 'Chinsurah / Hooghly', state: 'West Bengal', district: 'Hooghly', mainPincode: '712101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Chinsurah / Hooghly', 'Tender bidding support Chinsurah / Hooghly West Bengal', 'GeM tender consultant Chinsurah / Hooghly', 'West Bengal e-tender bid assistance Chinsurah / Hooghly'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Chinsurah / Hooghly?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'krishnanagar-nadia', name: 'Krishnanagar (Nadia)', state: 'West Bengal', district: 'Nadia', mainPincode: '741101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Krishnanagar (Nadia)', 'Tender bidding support Krishnanagar (Nadia) West Bengal', 'GeM tender consultant Krishnanagar (Nadia)', 'West Bengal e-tender bid assistance Krishnanagar (Nadia)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Krishnanagar (Nadia)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'baharampur-berhampore-murshidabad', name: 'Baharampur / Berhampore (Murshidabad)', state: 'West Bengal', district: 'Murshidabad', mainPincode: '742101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Baharampur / Berhampore (Murshidabad)', 'Tender bidding support Baharampur / Berhampore (Murshidabad) West Bengal', 'GeM tender consultant Baharampur / Berhampore (Murshidabad)', 'West Bengal e-tender bid assistance Baharampur / Berhampore (Murshidabad)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Baharampur / Berhampore (Murshidabad)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'english-bazar-malda', name: 'English Bazar / Malda', state: 'West Bengal', district: 'Malda', mainPincode: '732101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy English Bazar / Malda', 'Tender bidding support English Bazar / Malda West Bengal', 'GeM tender consultant English Bazar / Malda', 'West Bengal e-tender bid assistance English Bazar / Malda'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in English Bazar / Malda?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'raiganj-uttar-dinajpur', name: 'Raiganj (Uttar Dinajpur)', state: 'West Bengal', district: 'Uttar Dinajpur', mainPincode: '733134', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Raiganj (Uttar Dinajpur)', 'Tender bidding support Raiganj (Uttar Dinajpur) West Bengal', 'GeM tender consultant Raiganj (Uttar Dinajpur)', 'West Bengal e-tender bid assistance Raiganj (Uttar Dinajpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Raiganj (Uttar Dinajpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'balurghat-dakshin-dinajpur', name: 'Balurghat (Dakshin Dinajpur)', state: 'West Bengal', district: 'Dakshin Dinajpur', mainPincode: '733101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Balurghat (Dakshin Dinajpur)', 'Tender bidding support Balurghat (Dakshin Dinajpur) West Bengal', 'GeM tender consultant Balurghat (Dakshin Dinajpur)', 'West Bengal e-tender bid assistance Balurghat (Dakshin Dinajpur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Balurghat (Dakshin Dinajpur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'jalpaiguri', name: 'Jalpaiguri', state: 'West Bengal', district: 'Jalpaiguri', mainPincode: '735101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Jalpaiguri', 'Tender bidding support Jalpaiguri West Bengal', 'GeM tender consultant Jalpaiguri', 'West Bengal e-tender bid assistance Jalpaiguri'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Jalpaiguri?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'darjeeling', name: 'Darjeeling', state: 'West Bengal', district: 'Darjeeling', mainPincode: '734101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Darjeeling', 'Tender bidding support Darjeeling West Bengal', 'GeM tender consultant Darjeeling', 'West Bengal e-tender bid assistance Darjeeling'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Darjeeling?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'kalimpong', name: 'Kalimpong', state: 'West Bengal', district: 'Kalimpong', mainPincode: '734301', directoryCategory: 'District HQ (verify sub-office)', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Kalimpong', 'Tender bidding support Kalimpong West Bengal', 'GeM tender consultant Kalimpong', 'West Bengal e-tender bid assistance Kalimpong'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Kalimpong?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'cooch-behar', name: 'Cooch Behar', state: 'West Bengal', district: 'Cooch Behar', mainPincode: '736101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Cooch Behar', 'Tender bidding support Cooch Behar West Bengal', 'GeM tender consultant Cooch Behar', 'West Bengal e-tender bid assistance Cooch Behar'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Cooch Behar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'alipurduar', name: 'Alipurduar', state: 'West Bengal', district: 'Alipurduar', mainPincode: '736121', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Alipurduar', 'Tender bidding support Alipurduar West Bengal', 'GeM tender consultant Alipurduar', 'West Bengal e-tender bid assistance Alipurduar'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Alipurduar?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'suri-birbhum', name: 'Suri (Birbhum)', state: 'West Bengal', district: 'Birbhum', mainPincode: '731101', directoryCategory: 'District HQ (verify sub-office)', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Suri (Birbhum)', 'Tender bidding support Suri (Birbhum) West Bengal', 'GeM tender consultant Suri (Birbhum)', 'West Bengal e-tender bid assistance Suri (Birbhum)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Suri (Birbhum)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'bankura', name: 'Bankura', state: 'West Bengal', district: 'Bankura', mainPincode: '722101', directoryCategory: 'District HQ (verify sub-office)', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Bankura', 'Tender bidding support Bankura West Bengal', 'GeM tender consultant Bankura', 'West Bengal e-tender bid assistance Bankura'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Bankura?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'purulia', name: 'Purulia', state: 'West Bengal', district: 'Purulia', mainPincode: '723101', directoryCategory: 'District HQ (verify sub-office)', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Purulia', 'Tender bidding support Purulia West Bengal', 'GeM tender consultant Purulia', 'West Bengal e-tender bid assistance Purulia'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Purulia?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'medinipur-midnapore-paschim-medinipur', name: 'Medinipur / Midnapore (Paschim Medinipur)', state: 'West Bengal', district: 'Paschim Medinipur', mainPincode: '721101', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Medinipur / Midnapore (Paschim Medinipur)', 'Tender bidding support Medinipur / Midnapore (Paschim Medinipur) West Bengal', 'GeM tender consultant Medinipur / Midnapore (Paschim Medinipur)', 'West Bengal e-tender bid assistance Medinipur / Midnapore (Paschim Medinipur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Medinipur / Midnapore (Paschim Medinipur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'tamluk-purba-medinipur', name: 'Tamluk (Purba Medinipur)', state: 'West Bengal', district: 'Purba Medinipur', mainPincode: '721636', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Tamluk (Purba Medinipur)', 'Tender bidding support Tamluk (Purba Medinipur) West Bengal', 'GeM tender consultant Tamluk (Purba Medinipur)', 'West Bengal e-tender bid assistance Tamluk (Purba Medinipur)'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Tamluk (Purba Medinipur)?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'jhargram', name: 'Jhargram', state: 'West Bengal', district: 'Jhargram', mainPincode: '721507', directoryCategory: 'District HQ', region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'West Bengal e-Tenders (wbtenders.gov.in) & GeM',
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'West Bengal state departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ['Tender consultancy Jhargram', 'Tender bidding support Jhargram West Bengal', 'GeM tender consultant Jhargram', 'West Bengal e-tender bid assistance Jhargram'],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: 'Does BidTender4U provide tender consultancy in Jhargram?', a: 'BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied.' }]
  },
  {
    id: 'cuttack',
    name: 'Cuttack',
    state: 'Odisha',
    district: 'Cuttack',
    mainPincode: '753001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Cuttack', 'GeM tender bidding support Cuttack', 'Odisha e-tender consultant Cuttack', 'Tender document and bid submission assistance Cuttack'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Cuttack?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Cuttack.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'rourkela-sundargarh',
    name: 'Rourkela (Sundargarh)',
    state: 'Odisha',
    district: 'Sundargarh',
    mainPincode: '769001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Rourkela (Sundargarh)', 'GeM tender bidding support Rourkela (Sundargarh)', 'Odisha e-tender consultant Rourkela (Sundargarh)', 'Tender document and bid submission assistance Rourkela (Sundargarh)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Rourkela (Sundargarh)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Rourkela (Sundargarh).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'berhampur-ganjam',
    name: 'Berhampur (Ganjam)',
    state: 'Odisha',
    district: 'Ganjam',
    mainPincode: '760001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Berhampur (Ganjam)', 'GeM tender bidding support Berhampur (Ganjam)', 'Odisha e-tender consultant Berhampur (Ganjam)', 'Tender document and bid submission assistance Berhampur (Ganjam)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Berhampur (Ganjam)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Berhampur (Ganjam).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'sambalpur',
    name: 'Sambalpur',
    state: 'Odisha',
    district: 'Sambalpur',
    mainPincode: '768001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Sambalpur', 'GeM tender bidding support Sambalpur', 'Odisha e-tender consultant Sambalpur', 'Tender document and bid submission assistance Sambalpur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Sambalpur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Sambalpur.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'puri',
    name: 'Puri',
    state: 'Odisha',
    district: 'Puri',
    mainPincode: '752001',
    directoryCategory: 'Municipal Corp.',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Puri', 'GeM tender bidding support Puri', 'Odisha e-tender consultant Puri', 'Tender document and bid submission assistance Puri'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Puri?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Puri.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'angul',
    name: 'Angul',
    state: 'Odisha',
    district: 'Angul',
    mainPincode: '759122',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Angul', 'GeM tender bidding support Angul', 'Odisha e-tender consultant Angul', 'Tender document and bid submission assistance Angul'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Angul?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Angul.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'balangir',
    name: 'Balangir',
    state: 'Odisha',
    district: 'Balangir',
    mainPincode: '767001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Balangir', 'GeM tender bidding support Balangir', 'Odisha e-tender consultant Balangir', 'Tender document and bid submission assistance Balangir'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Balangir?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Balangir.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'balasore-baleshwar',
    name: 'Balasore (Baleshwar)',
    state: 'Odisha',
    district: 'Balasore',
    mainPincode: '756001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Balasore (Baleshwar)', 'GeM tender bidding support Balasore (Baleshwar)', 'Odisha e-tender consultant Balasore (Baleshwar)', 'Tender document and bid submission assistance Balasore (Baleshwar)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Balasore (Baleshwar)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Balasore (Baleshwar).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'bargarh',
    name: 'Bargarh',
    state: 'Odisha',
    district: 'Bargarh',
    mainPincode: '768028',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Bargarh', 'GeM tender bidding support Bargarh', 'Odisha e-tender consultant Bargarh', 'Tender document and bid submission assistance Bargarh'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Bargarh?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Bargarh.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'bhadrak',
    name: 'Bhadrak',
    state: 'Odisha',
    district: 'Bhadrak',
    mainPincode: '756100',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Bhadrak', 'GeM tender bidding support Bhadrak', 'Odisha e-tender consultant Bhadrak', 'Tender document and bid submission assistance Bhadrak'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Bhadrak?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Bhadrak.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'boudh',
    name: 'Boudh',
    state: 'Odisha',
    district: 'Boudh',
    mainPincode: '762014',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Boudh', 'GeM tender bidding support Boudh', 'Odisha e-tender consultant Boudh', 'Tender document and bid submission assistance Boudh'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Boudh?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Boudh.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'chhatrapur-ganjam',
    name: 'Chhatrapur (Ganjam)',
    state: 'Odisha',
    district: 'Ganjam',
    mainPincode: '761020',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Chhatrapur (Ganjam)', 'GeM tender bidding support Chhatrapur (Ganjam)', 'Odisha e-tender consultant Chhatrapur (Ganjam)', 'Tender document and bid submission assistance Chhatrapur (Ganjam)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Chhatrapur (Ganjam)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Chhatrapur (Ganjam).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'deogarh',
    name: 'Deogarh',
    state: 'Odisha',
    district: 'Deogarh',
    mainPincode: '768108',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Deogarh', 'GeM tender bidding support Deogarh', 'Odisha e-tender consultant Deogarh', 'Tender document and bid submission assistance Deogarh'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Deogarh?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Deogarh.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'dhenkanal',
    name: 'Dhenkanal',
    state: 'Odisha',
    district: 'Dhenkanal',
    mainPincode: '759001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Dhenkanal', 'GeM tender bidding support Dhenkanal', 'Odisha e-tender consultant Dhenkanal', 'Tender document and bid submission assistance Dhenkanal'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Dhenkanal?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Dhenkanal.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'jagatsinghpur',
    name: 'Jagatsinghpur',
    state: 'Odisha',
    district: 'Jagatsinghpur',
    mainPincode: '754103',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Jagatsinghpur', 'GeM tender bidding support Jagatsinghpur', 'Odisha e-tender consultant Jagatsinghpur', 'Tender document and bid submission assistance Jagatsinghpur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Jagatsinghpur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Jagatsinghpur.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'jajpur',
    name: 'Jajpur',
    state: 'Odisha',
    district: 'Jajpur',
    mainPincode: '755001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Jajpur', 'GeM tender bidding support Jajpur', 'Odisha e-tender consultant Jajpur', 'Tender document and bid submission assistance Jajpur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Jajpur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Jajpur.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'jharsuguda',
    name: 'Jharsuguda',
    state: 'Odisha',
    district: 'Jharsuguda',
    mainPincode: '768201',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Jharsuguda', 'GeM tender bidding support Jharsuguda', 'Odisha e-tender consultant Jharsuguda', 'Tender document and bid submission assistance Jharsuguda'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Jharsuguda?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Jharsuguda.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'bhawanipatna-kalahandi',
    name: 'Bhawanipatna (Kalahandi)',
    state: 'Odisha',
    district: 'Kalahandi',
    mainPincode: '766001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Bhawanipatna (Kalahandi)', 'GeM tender bidding support Bhawanipatna (Kalahandi)', 'Odisha e-tender consultant Bhawanipatna (Kalahandi)', 'Tender document and bid submission assistance Bhawanipatna (Kalahandi)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Bhawanipatna (Kalahandi)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Bhawanipatna (Kalahandi).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'phulbani-kandhamal',
    name: 'Phulbani (Kandhamal)',
    state: 'Odisha',
    district: 'Kandhamal',
    mainPincode: '762001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Phulbani (Kandhamal)', 'GeM tender bidding support Phulbani (Kandhamal)', 'Odisha e-tender consultant Phulbani (Kandhamal)', 'Tender document and bid submission assistance Phulbani (Kandhamal)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Phulbani (Kandhamal)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Phulbani (Kandhamal).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kendrapara',
    name: 'Kendrapara',
    state: 'Odisha',
    district: 'Kendrapara',
    mainPincode: '754211',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kendrapara', 'GeM tender bidding support Kendrapara', 'Odisha e-tender consultant Kendrapara', 'Tender document and bid submission assistance Kendrapara'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kendrapara?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kendrapara.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kendujhar-keonjhar',
    name: 'Kendujhar (Keonjhar)',
    state: 'Odisha',
    district: 'Kendujhar',
    mainPincode: '758001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kendujhar (Keonjhar)', 'GeM tender bidding support Kendujhar (Keonjhar)', 'Odisha e-tender consultant Kendujhar (Keonjhar)', 'Tender document and bid submission assistance Kendujhar (Keonjhar)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kendujhar (Keonjhar)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kendujhar (Keonjhar).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'koraput',
    name: 'Koraput',
    state: 'Odisha',
    district: 'Koraput',
    mainPincode: '764020',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Koraput', 'GeM tender bidding support Koraput', 'Odisha e-tender consultant Koraput', 'Tender document and bid submission assistance Koraput'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Koraput?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Koraput.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'malkangiri',
    name: 'Malkangiri',
    state: 'Odisha',
    district: 'Malkangiri',
    mainPincode: '764045',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Malkangiri', 'GeM tender bidding support Malkangiri', 'Odisha e-tender consultant Malkangiri', 'Tender document and bid submission assistance Malkangiri'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Malkangiri?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Malkangiri.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'baripada-mayurbhanj',
    name: 'Baripada (Mayurbhanj)',
    state: 'Odisha',
    district: 'Mayurbhanj',
    mainPincode: '757001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Baripada (Mayurbhanj)', 'GeM tender bidding support Baripada (Mayurbhanj)', 'Odisha e-tender consultant Baripada (Mayurbhanj)', 'Tender document and bid submission assistance Baripada (Mayurbhanj)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Baripada (Mayurbhanj)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Baripada (Mayurbhanj).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'nabarangpur',
    name: 'Nabarangpur',
    state: 'Odisha',
    district: 'Nabarangpur',
    mainPincode: '764059',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Nabarangpur', 'GeM tender bidding support Nabarangpur', 'Odisha e-tender consultant Nabarangpur', 'Tender document and bid submission assistance Nabarangpur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Nabarangpur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Nabarangpur.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'nayagarh',
    name: 'Nayagarh',
    state: 'Odisha',
    district: 'Nayagarh',
    mainPincode: '752069',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Nayagarh', 'GeM tender bidding support Nayagarh', 'Odisha e-tender consultant Nayagarh', 'Tender document and bid submission assistance Nayagarh'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Nayagarh?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Nayagarh.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'nuapada',
    name: 'Nuapada',
    state: 'Odisha',
    district: 'Nuapada',
    mainPincode: '766105',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Nuapada', 'GeM tender bidding support Nuapada', 'Odisha e-tender consultant Nuapada', 'Tender document and bid submission assistance Nuapada'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Nuapada?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Nuapada.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'paralakhemundi-gajapati',
    name: 'Paralakhemundi (Gajapati)',
    state: 'Odisha',
    district: 'Gajapati',
    mainPincode: '761200',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Paralakhemundi (Gajapati)', 'GeM tender bidding support Paralakhemundi (Gajapati)', 'Odisha e-tender consultant Paralakhemundi (Gajapati)', 'Tender document and bid submission assistance Paralakhemundi (Gajapati)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Paralakhemundi (Gajapati)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Paralakhemundi (Gajapati).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'rayagada',
    name: 'Rayagada',
    state: 'Odisha',
    district: 'Rayagada',
    mainPincode: '765001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Rayagada', 'GeM tender bidding support Rayagada', 'Odisha e-tender consultant Rayagada', 'Tender document and bid submission assistance Rayagada'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Rayagada?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Rayagada.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'sonepur-subarnapur',
    name: 'Sonepur (Subarnapur)',
    state: 'Odisha',
    district: 'Subarnapur',
    mainPincode: '767017',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Sonepur (Subarnapur)', 'GeM tender bidding support Sonepur (Subarnapur)', 'Odisha e-tender consultant Sonepur (Subarnapur)', 'Tender document and bid submission assistance Sonepur (Subarnapur)'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Sonepur (Subarnapur)?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Sonepur (Subarnapur).' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'sundargarh',
    name: 'Sundargarh',
    state: 'Odisha',
    district: 'Sundargarh',
    mainPincode: '770001',
    directoryCategory: 'District HQ',
    region: 'East',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Tenders Odisha (tendersodisha.gov.in) & GeM',
    keyAuthorities: ['District administration and collectorate', 'Odisha state departments and local urban bodies', 'Odisha Works Department and Rural Development Department'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Sundargarh', 'GeM tender bidding support Sundargarh', 'Odisha e-tender consultant Sundargarh', 'Tender document and bid submission assistance Sundargarh'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Sundargarh?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Sundargarh.' },
      { q: 'Can you assist with GeM and Odisha e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'mysuru',
    name: 'Mysuru',
    state: 'Karnataka',
    district: 'Mysuru',
    mainPincode: '570001',
    directoryCategory: 'Major City',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Mysuru', 'GeM tender bidding support Mysuru', 'Karnataka e-tender consultant Mysuru', 'Tender document and bid submission assistance Mysuru'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Mysuru?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Mysuru.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'hubballi-dharwad',
    name: 'Hubballi-Dharwad',
    state: 'Karnataka',
    district: 'Hubballi-Dharwad',
    mainPincode: '580020',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Hubballi-Dharwad', 'GeM tender bidding support Hubballi-Dharwad', 'Karnataka e-tender consultant Hubballi-Dharwad', 'Tender document and bid submission assistance Hubballi-Dharwad'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Hubballi-Dharwad?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Hubballi-Dharwad.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'mangaluru',
    name: 'Mangaluru',
    state: 'Karnataka',
    district: 'Mangaluru',
    mainPincode: '575001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Mangaluru', 'GeM tender bidding support Mangaluru', 'Karnataka e-tender consultant Mangaluru', 'Tender document and bid submission assistance Mangaluru'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Mangaluru?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Mangaluru.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'belagavi',
    name: 'Belagavi',
    state: 'Karnataka',
    district: 'Belagavi',
    mainPincode: '590001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Belagavi', 'GeM tender bidding support Belagavi', 'Karnataka e-tender consultant Belagavi', 'Tender document and bid submission assistance Belagavi'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Belagavi?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Belagavi.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kalaburagi',
    name: 'Kalaburagi',
    state: 'Karnataka',
    district: 'Kalaburagi',
    mainPincode: '585101',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kalaburagi', 'GeM tender bidding support Kalaburagi', 'Karnataka e-tender consultant Kalaburagi', 'Tender document and bid submission assistance Kalaburagi'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kalaburagi?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kalaburagi.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'ballari',
    name: 'Ballari',
    state: 'Karnataka',
    district: 'Ballari',
    mainPincode: '583101',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Ballari', 'GeM tender bidding support Ballari', 'Karnataka e-tender consultant Ballari', 'Tender document and bid submission assistance Ballari'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Ballari?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Ballari.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'davangere',
    name: 'Davangere',
    state: 'Karnataka',
    district: 'Davangere',
    mainPincode: '577001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Davangere', 'GeM tender bidding support Davangere', 'Karnataka e-tender consultant Davangere', 'Tender document and bid submission assistance Davangere'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Davangere?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Davangere.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'shivamogga',
    name: 'Shivamogga',
    state: 'Karnataka',
    district: 'Shivamogga',
    mainPincode: '577201',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Shivamogga', 'GeM tender bidding support Shivamogga', 'Karnataka e-tender consultant Shivamogga', 'Tender document and bid submission assistance Shivamogga'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Shivamogga?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Shivamogga.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'tumakuru',
    name: 'Tumakuru',
    state: 'Karnataka',
    district: 'Tumakuru',
    mainPincode: '572101',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Tumakuru', 'GeM tender bidding support Tumakuru', 'Karnataka e-tender consultant Tumakuru', 'Tender document and bid submission assistance Tumakuru'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Tumakuru?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Tumakuru.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'vijayapura',
    name: 'Vijayapura',
    state: 'Karnataka',
    district: 'Vijayapura',
    mainPincode: '586101',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Vijayapura', 'GeM tender bidding support Vijayapura', 'Karnataka e-tender consultant Vijayapura', 'Tender document and bid submission assistance Vijayapura'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Vijayapura?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Vijayapura.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'udupi',
    name: 'Udupi',
    state: 'Karnataka',
    district: 'Udupi',
    mainPincode: '576101',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'KPPP / GeM',
    keyAuthorities: ['District administration and collectorate', 'Karnataka state departments and local urban bodies', 'Karnataka public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Udupi', 'GeM tender bidding support Udupi', 'Karnataka e-tender consultant Udupi', 'Tender document and bid submission assistance Udupi'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Udupi?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Udupi.' },
      { q: 'Can you assist with GeM and Karnataka e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    state: 'Kerala',
    district: 'Thiruvananthapuram',
    mainPincode: '695001',
    directoryCategory: 'Capital / Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Thiruvananthapuram', 'GeM tender bidding support Thiruvananthapuram', 'Kerala e-tender consultant Thiruvananthapuram', 'Tender document and bid submission assistance Thiruvananthapuram'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Thiruvananthapuram?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Thiruvananthapuram.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kochi',
    name: 'Kochi',
    state: 'Kerala',
    district: 'Kochi',
    mainPincode: '682001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kochi', 'GeM tender bidding support Kochi', 'Kerala e-tender consultant Kochi', 'Tender document and bid submission assistance Kochi'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kochi?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kochi.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kozhikode',
    name: 'Kozhikode',
    state: 'Kerala',
    district: 'Kozhikode',
    mainPincode: '673001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kozhikode', 'GeM tender bidding support Kozhikode', 'Kerala e-tender consultant Kozhikode', 'Tender document and bid submission assistance Kozhikode'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kozhikode?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kozhikode.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'thrissur',
    name: 'Thrissur',
    state: 'Kerala',
    district: 'Thrissur',
    mainPincode: '680001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Thrissur', 'GeM tender bidding support Thrissur', 'Kerala e-tender consultant Thrissur', 'Tender document and bid submission assistance Thrissur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Thrissur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Thrissur.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kollam',
    name: 'Kollam',
    state: 'Kerala',
    district: 'Kollam',
    mainPincode: '691001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kollam', 'GeM tender bidding support Kollam', 'Kerala e-tender consultant Kollam', 'Tender document and bid submission assistance Kollam'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kollam?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kollam.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kannur',
    name: 'Kannur',
    state: 'Kerala',
    district: 'Kannur',
    mainPincode: '670001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kannur', 'GeM tender bidding support Kannur', 'Kerala e-tender consultant Kannur', 'Tender document and bid submission assistance Kannur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kannur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kannur.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'alappuzha',
    name: 'Alappuzha',
    state: 'Kerala',
    district: 'Alappuzha',
    mainPincode: '688001',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Alappuzha', 'GeM tender bidding support Alappuzha', 'Kerala e-tender consultant Alappuzha', 'Tender document and bid submission assistance Alappuzha'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Alappuzha?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Alappuzha.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'palakkad',
    name: 'Palakkad',
    state: 'Kerala',
    district: 'Palakkad',
    mainPincode: '678001',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Palakkad', 'GeM tender bidding support Palakkad', 'Kerala e-tender consultant Palakkad', 'Tender document and bid submission assistance Palakkad'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Palakkad?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Palakkad.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kottayam',
    name: 'Kottayam',
    state: 'Kerala',
    district: 'Kottayam',
    mainPincode: '686001',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kottayam', 'GeM tender bidding support Kottayam', 'Kerala e-tender consultant Kottayam', 'Tender document and bid submission assistance Kottayam'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kottayam?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kottayam.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'malappuram',
    name: 'Malappuram',
    state: 'Kerala',
    district: 'Malappuram',
    mainPincode: '676505',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Malappuram', 'GeM tender bidding support Malappuram', 'Kerala e-tender consultant Malappuram', 'Tender document and bid submission assistance Malappuram'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Malappuram?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Malappuram.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kasaragod',
    name: 'Kasaragod',
    state: 'Kerala',
    district: 'Kasaragod',
    mainPincode: '671121',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kasaragod', 'GeM tender bidding support Kasaragod', 'Kerala e-tender consultant Kasaragod', 'Tender document and bid submission assistance Kasaragod'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kasaragod?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kasaragod.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'pathanamthitta',
    name: 'Pathanamthitta',
    state: 'Kerala',
    district: 'Pathanamthitta',
    mainPincode: '689645',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Kerala e-Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Kerala state departments and local urban bodies', 'Kerala public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Pathanamthitta', 'GeM tender bidding support Pathanamthitta', 'Kerala e-tender consultant Pathanamthitta', 'Tender document and bid submission assistance Pathanamthitta'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Pathanamthitta?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Pathanamthitta.' },
      { q: 'Can you assist with GeM and Kerala e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    mainPincode: '641001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Coimbatore', 'GeM tender bidding support Coimbatore', 'Tamil Nadu e-tender consultant Coimbatore', 'Tender document and bid submission assistance Coimbatore'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Coimbatore?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Coimbatore.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'madurai',
    name: 'Madurai',
    state: 'Tamil Nadu',
    district: 'Madurai',
    mainPincode: '625001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Madurai', 'GeM tender bidding support Madurai', 'Tamil Nadu e-tender consultant Madurai', 'Tender document and bid submission assistance Madurai'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Madurai?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Madurai.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'tiruchirappalli',
    name: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    district: 'Tiruchirappalli',
    mainPincode: '620001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Tiruchirappalli', 'GeM tender bidding support Tiruchirappalli', 'Tamil Nadu e-tender consultant Tiruchirappalli', 'Tender document and bid submission assistance Tiruchirappalli'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Tiruchirappalli?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Tiruchirappalli.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'salem',
    name: 'Salem',
    state: 'Tamil Nadu',
    district: 'Salem',
    mainPincode: '636001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Salem', 'GeM tender bidding support Salem', 'Tamil Nadu e-tender consultant Salem', 'Tender document and bid submission assistance Salem'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Salem?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Salem.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'tirunelveli',
    name: 'Tirunelveli',
    state: 'Tamil Nadu',
    district: 'Tirunelveli',
    mainPincode: '627001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Tirunelveli', 'GeM tender bidding support Tirunelveli', 'Tamil Nadu e-tender consultant Tirunelveli', 'Tender document and bid submission assistance Tirunelveli'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Tirunelveli?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Tirunelveli.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'tiruppur',
    name: 'Tiruppur',
    state: 'Tamil Nadu',
    district: 'Tiruppur',
    mainPincode: '641601',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Tiruppur', 'GeM tender bidding support Tiruppur', 'Tamil Nadu e-tender consultant Tiruppur', 'Tender document and bid submission assistance Tiruppur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Tiruppur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Tiruppur.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'erode',
    name: 'Erode',
    state: 'Tamil Nadu',
    district: 'Erode',
    mainPincode: '638001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Erode', 'GeM tender bidding support Erode', 'Tamil Nadu e-tender consultant Erode', 'Tender document and bid submission assistance Erode'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Erode?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Erode.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'vellore',
    name: 'Vellore',
    state: 'Tamil Nadu',
    district: 'Vellore',
    mainPincode: '632001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Vellore', 'GeM tender bidding support Vellore', 'Tamil Nadu e-tender consultant Vellore', 'Tender document and bid submission assistance Vellore'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Vellore?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Vellore.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'thoothukudi',
    name: 'Thoothukudi',
    state: 'Tamil Nadu',
    district: 'Thoothukudi',
    mainPincode: '628001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Thoothukudi', 'GeM tender bidding support Thoothukudi', 'Tamil Nadu e-tender consultant Thoothukudi', 'Tender document and bid submission assistance Thoothukudi'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Thoothukudi?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Thoothukudi.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'thanjavur',
    name: 'Thanjavur',
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    mainPincode: '613001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Thanjavur', 'GeM tender bidding support Thanjavur', 'Tamil Nadu e-tender consultant Thanjavur', 'Tender document and bid submission assistance Thanjavur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Thanjavur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Thanjavur.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'hosur',
    name: 'Hosur',
    state: 'Tamil Nadu',
    district: 'Hosur',
    mainPincode: '635109',
    directoryCategory: 'Municipal Corp. / Industrial',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'TN Tenders / GeM',
    keyAuthorities: ['District administration and collectorate', 'Tamil Nadu state departments and local urban bodies', 'Tamil Nadu public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Hosur', 'GeM tender bidding support Hosur', 'Tamil Nadu e-tender consultant Hosur', 'Tender document and bid submission assistance Hosur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Hosur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Hosur.' },
      { q: 'Can you assist with GeM and Tamil Nadu e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'secunderabad',
    name: 'Secunderabad',
    state: 'Telangana',
    district: 'Secunderabad',
    mainPincode: '500003',
    directoryCategory: 'Twin City',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Secunderabad', 'GeM tender bidding support Secunderabad', 'Telangana e-tender consultant Secunderabad', 'Tender document and bid submission assistance Secunderabad'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Secunderabad?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Secunderabad.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'warangal',
    name: 'Warangal',
    state: 'Telangana',
    district: 'Warangal',
    mainPincode: '506002',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Warangal', 'GeM tender bidding support Warangal', 'Telangana e-tender consultant Warangal', 'Tender document and bid submission assistance Warangal'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Warangal?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Warangal.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'nizamabad',
    name: 'Nizamabad',
    state: 'Telangana',
    district: 'Nizamabad',
    mainPincode: '503001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Nizamabad', 'GeM tender bidding support Nizamabad', 'Telangana e-tender consultant Nizamabad', 'Tender document and bid submission assistance Nizamabad'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Nizamabad?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Nizamabad.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'karimnagar',
    name: 'Karimnagar',
    state: 'Telangana',
    district: 'Karimnagar',
    mainPincode: '505001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Karimnagar', 'GeM tender bidding support Karimnagar', 'Telangana e-tender consultant Karimnagar', 'Tender document and bid submission assistance Karimnagar'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Karimnagar?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Karimnagar.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'khammam',
    name: 'Khammam',
    state: 'Telangana',
    district: 'Khammam',
    mainPincode: '507001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Khammam', 'GeM tender bidding support Khammam', 'Telangana e-tender consultant Khammam', 'Tender document and bid submission assistance Khammam'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Khammam?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Khammam.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'ramagundam',
    name: 'Ramagundam',
    state: 'Telangana',
    district: 'Ramagundam',
    mainPincode: '505208',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Ramagundam', 'GeM tender bidding support Ramagundam', 'Telangana e-tender consultant Ramagundam', 'Tender document and bid submission assistance Ramagundam'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Ramagundam?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Ramagundam.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'mahabubnagar',
    name: 'Mahabubnagar',
    state: 'Telangana',
    district: 'Mahabubnagar',
    mainPincode: '509001',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Mahabubnagar', 'GeM tender bidding support Mahabubnagar', 'Telangana e-tender consultant Mahabubnagar', 'Tender document and bid submission assistance Mahabubnagar'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Mahabubnagar?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Mahabubnagar.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'nalgonda',
    name: 'Nalgonda',
    state: 'Telangana',
    district: 'Nalgonda',
    mainPincode: '508001',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Nalgonda', 'GeM tender bidding support Nalgonda', 'Telangana e-tender consultant Nalgonda', 'Tender document and bid submission assistance Nalgonda'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Nalgonda?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Nalgonda.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'adilabad',
    name: 'Adilabad',
    state: 'Telangana',
    district: 'Adilabad',
    mainPincode: '504001',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Adilabad', 'GeM tender bidding support Adilabad', 'Telangana e-tender consultant Adilabad', 'Tender document and bid submission assistance Adilabad'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Adilabad?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Adilabad.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'sangareddy',
    name: 'Sangareddy',
    state: 'Telangana',
    district: 'Sangareddy',
    mainPincode: '502001',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Sangareddy', 'GeM tender bidding support Sangareddy', 'Telangana e-tender consultant Sangareddy', 'Tender document and bid submission assistance Sangareddy'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Sangareddy?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Sangareddy.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'siddipet',
    name: 'Siddipet',
    state: 'Telangana',
    district: 'Siddipet',
    mainPincode: '502103',
    directoryCategory: 'District HQ',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'Telangana eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Telangana state departments and local urban bodies', 'Telangana public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Siddipet', 'GeM tender bidding support Siddipet', 'Telangana e-tender consultant Siddipet', 'Tender document and bid submission assistance Siddipet'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Siddipet?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Siddipet.' },
      { q: 'Can you assist with GeM and Telangana e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'amaravati',
    name: 'Amaravati',
    state: 'Andhra Pradesh',
    district: 'Amaravati',
    mainPincode: '522020',
    directoryCategory: 'Capital Region',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Amaravati', 'GeM tender bidding support Amaravati', 'Andhra Pradesh e-tender consultant Amaravati', 'Tender document and bid submission assistance Amaravati'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Amaravati?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Amaravati.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'visakhapatnam',
    name: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    district: 'Visakhapatnam',
    mainPincode: '530001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Visakhapatnam', 'GeM tender bidding support Visakhapatnam', 'Andhra Pradesh e-tender consultant Visakhapatnam', 'Tender document and bid submission assistance Visakhapatnam'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Visakhapatnam?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Visakhapatnam.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'vijayawada',
    name: 'Vijayawada',
    state: 'Andhra Pradesh',
    district: 'Vijayawada',
    mainPincode: '520001',
    directoryCategory: 'Major City / Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Vijayawada', 'GeM tender bidding support Vijayawada', 'Andhra Pradesh e-tender consultant Vijayawada', 'Tender document and bid submission assistance Vijayawada'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Vijayawada?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Vijayawada.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'guntur',
    name: 'Guntur',
    state: 'Andhra Pradesh',
    district: 'Guntur',
    mainPincode: '522001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Guntur', 'GeM tender bidding support Guntur', 'Andhra Pradesh e-tender consultant Guntur', 'Tender document and bid submission assistance Guntur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Guntur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Guntur.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'tirupati',
    name: 'Tirupati',
    state: 'Andhra Pradesh',
    district: 'Tirupati',
    mainPincode: '517501',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Tirupati', 'GeM tender bidding support Tirupati', 'Andhra Pradesh e-tender consultant Tirupati', 'Tender document and bid submission assistance Tirupati'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Tirupati?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Tirupati.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kakinada',
    name: 'Kakinada',
    state: 'Andhra Pradesh',
    district: 'Kakinada',
    mainPincode: '533001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kakinada', 'GeM tender bidding support Kakinada', 'Andhra Pradesh e-tender consultant Kakinada', 'Tender document and bid submission assistance Kakinada'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kakinada?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kakinada.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'rajahmundry',
    name: 'Rajahmundry',
    state: 'Andhra Pradesh',
    district: 'Rajahmundry',
    mainPincode: '533101',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Rajahmundry', 'GeM tender bidding support Rajahmundry', 'Andhra Pradesh e-tender consultant Rajahmundry', 'Tender document and bid submission assistance Rajahmundry'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Rajahmundry?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Rajahmundry.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'nellore',
    name: 'Nellore',
    state: 'Andhra Pradesh',
    district: 'Nellore',
    mainPincode: '524001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Nellore', 'GeM tender bidding support Nellore', 'Andhra Pradesh e-tender consultant Nellore', 'Tender document and bid submission assistance Nellore'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Nellore?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Nellore.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kurnool',
    name: 'Kurnool',
    state: 'Andhra Pradesh',
    district: 'Kurnool',
    mainPincode: '518001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kurnool', 'GeM tender bidding support Kurnool', 'Andhra Pradesh e-tender consultant Kurnool', 'Tender document and bid submission assistance Kurnool'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kurnool?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kurnool.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'kadapa',
    name: 'Kadapa',
    state: 'Andhra Pradesh',
    district: 'Kadapa',
    mainPincode: '516001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Kadapa', 'GeM tender bidding support Kadapa', 'Andhra Pradesh e-tender consultant Kadapa', 'Tender document and bid submission assistance Kadapa'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Kadapa?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Kadapa.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'anantapur',
    name: 'Anantapur',
    state: 'Andhra Pradesh',
    district: 'Anantapur',
    mainPincode: '515001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Anantapur', 'GeM tender bidding support Anantapur', 'Andhra Pradesh e-tender consultant Anantapur', 'Tender document and bid submission assistance Anantapur'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Anantapur?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Anantapur.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: 'eluru',
    name: 'Eluru',
    state: 'Andhra Pradesh',
    district: 'Eluru',
    mainPincode: '534001',
    directoryCategory: 'Municipal Corp.',
    region: 'South',
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: 'AP eProcurement / GeM',
    keyAuthorities: ['District administration and collectorate', 'Andhra Pradesh state departments and local urban bodies', 'Andhra Pradesh public works and infrastructure departments'],
    topSectors: ['Civil works and public infrastructure', 'Government supplies and equipment', 'Manpower and facility management', 'Maintenance and electrical works'],
    localSeoKeywords: ['Tender consultancy Eluru', 'GeM tender bidding support Eluru', 'Andhra Pradesh e-tender consultant Eluru', 'Tender document and bid submission assistance Eluru'],
    supportHours: 'Remote pan-India consultancy from Ahmedabad; support hours Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [
      { q: 'Do you have a physical office in Eluru?', a: 'BidTender4U provides remote tender consultancy across India from its Ahmedabad headquarters. No local office is claimed in Eluru.' },
      { q: 'Can you assist with GeM and Andhra Pradesh e-tenders?', a: 'Yes. We provide tender document review, eligibility assessment, documentation guidance, and bid preparation and submission support, subject to the tender requirements.' }
    ],
  },
  {
    id: "panaji", name: "Panaji", state: "Goa", district: "North Goa", mainPincode: "403001", directoryCategory: "Capital / Municipal Corp.", region: "West",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Panaji", "Tender bidding support Panaji Goa", "GeM tender consultant Panaji", "Goa e-tender bid assistance Panaji"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Panaji?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "vasco-da-gama", name: "Vasco da Gama", state: "Goa", district: "South Goa", mainPincode: "403802", directoryCategory: "Major City / Port", region: "West",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Vasco da Gama", "Tender bidding support Vasco da Gama Goa", "GeM tender consultant Vasco da Gama", "Goa e-tender bid assistance Vasco da Gama"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Vasco da Gama?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "margao", name: "Margao", state: "Goa", district: "South Goa", mainPincode: "403601", directoryCategory: "District HQ", region: "West",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Margao", "Tender bidding support Margao Goa", "GeM tender consultant Margao", "Goa e-tender bid assistance Margao"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Margao?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "mapusa", name: "Mapusa", state: "Goa", district: "North Goa", mainPincode: "403507", directoryCategory: "Major Town", region: "West",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Mapusa", "Tender bidding support Mapusa Goa", "GeM tender consultant Mapusa", "Goa e-tender bid assistance Mapusa"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Mapusa?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "ponda", name: "Ponda", state: "Goa", district: "North Goa", mainPincode: "403401", directoryCategory: "Major Town", region: "West",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Ponda", "Tender bidding support Ponda Goa", "GeM tender consultant Ponda", "Goa e-tender bid assistance Ponda"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Ponda?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "bicholim", name: "Bicholim", state: "Goa", district: "North Goa", mainPincode: "403504", directoryCategory: "Town", region: "West",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Bicholim", "Tender bidding support Bicholim Goa", "GeM tender consultant Bicholim", "Goa e-tender bid assistance Bicholim"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Bicholim?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "curchorem", name: "Curchorem", state: "Goa", district: "South Goa", mainPincode: "403706", directoryCategory: "Town", region: "West",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Curchorem", "Tender bidding support Curchorem Goa", "GeM tender consultant Curchorem", "Goa e-tender bid assistance Curchorem"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Curchorem?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "guwahati-assam", name: "Guwahati", state: "Assam", district: "Kamrup Metropolitan", mainPincode: "781001", directoryCategory: "Major City / Dispur (Capital: 781006)", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Guwahati", "Tender bidding support Guwahati Assam", "GeM tender consultant Guwahati", "Assam e-tender bid assistance Guwahati"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Guwahati?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "silchar", name: "Silchar", state: "Assam", district: "Cachar", mainPincode: "788001", directoryCategory: "Major City / District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Silchar", "Tender bidding support Silchar Assam", "GeM tender consultant Silchar", "Assam e-tender bid assistance Silchar"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Silchar?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "dibrugarh", name: "Dibrugarh", state: "Assam", district: "Dibrugarh", mainPincode: "786001", directoryCategory: "Major City / District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Dibrugarh", "Tender bidding support Dibrugarh Assam", "GeM tender consultant Dibrugarh", "Assam e-tender bid assistance Dibrugarh"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Dibrugarh?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "jorhat", name: "Jorhat", state: "Assam", district: "Jorhat", mainPincode: "785001", directoryCategory: "Major City / District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Jorhat", "Tender bidding support Jorhat Assam", "GeM tender consultant Jorhat", "Assam e-tender bid assistance Jorhat"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Jorhat?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "nagaon", name: "Nagaon", state: "Assam", district: "Nagaon", mainPincode: "782001", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Nagaon", "Tender bidding support Nagaon Assam", "GeM tender consultant Nagaon", "Assam e-tender bid assistance Nagaon"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Nagaon?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "tinsukia", name: "Tinsukia", state: "Assam", district: "Tinsukia", mainPincode: "786125", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Tinsukia", "Tender bidding support Tinsukia Assam", "GeM tender consultant Tinsukia", "Assam e-tender bid assistance Tinsukia"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Tinsukia?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "tezpur", name: "Tezpur", state: "Assam", district: "Sonitpur", mainPincode: "784001", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Tezpur", "Tender bidding support Tezpur Assam", "GeM tender consultant Tezpur", "Assam e-tender bid assistance Tezpur"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Tezpur?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "bongaigaon", name: "Bongaigaon", state: "Assam", district: "Bongaigaon", mainPincode: "783380", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Bongaigaon", "Tender bidding support Bongaigaon Assam", "GeM tender consultant Bongaigaon", "Assam e-tender bid assistance Bongaigaon"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Bongaigaon?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "barpeta", name: "Barpeta", state: "Assam", district: "Barpeta", mainPincode: "781301", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Barpeta", "Tender bidding support Barpeta Assam", "GeM tender consultant Barpeta", "Assam e-tender bid assistance Barpeta"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Barpeta?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "karimganj", name: "Karimganj", state: "Assam", district: "Karimganj", mainPincode: "788710", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Karimganj", "Tender bidding support Karimganj Assam", "GeM tender consultant Karimganj", "Assam e-tender bid assistance Karimganj"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Karimganj?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "sivasagar", name: "Sivasagar", state: "Assam", district: "Sivasagar", mainPincode: "785640", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Sivasagar", "Tender bidding support Sivasagar Assam", "GeM tender consultant Sivasagar", "Assam e-tender bid assistance Sivasagar"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Sivasagar?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "goalpara", name: "Goalpara", state: "Assam", district: "Goalpara", mainPincode: "783101", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Goalpara", "Tender bidding support Goalpara Assam", "GeM tender consultant Goalpara", "Assam e-tender bid assistance Goalpara"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Goalpara?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "itanagar", name: "Itanagar", state: "Arunachal Pradesh", district: "Papum Pare", mainPincode: "791111", directoryCategory: "Capital / Municipal Corp.", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Itanagar", "Tender bidding support Itanagar Arunachal Pradesh", "GeM tender consultant Itanagar", "Arunachal Pradesh e-tender bid assistance Itanagar"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Itanagar?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "naharlagun", name: "Naharlagun", state: "Arunachal Pradesh", district: "Papum Pare", mainPincode: "791110", directoryCategory: "Major Town", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Naharlagun", "Tender bidding support Naharlagun Arunachal Pradesh", "GeM tender consultant Naharlagun", "Arunachal Pradesh e-tender bid assistance Naharlagun"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Naharlagun?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "pasighat", name: "Pasighat", state: "Arunachal Pradesh", district: "East Siang", mainPincode: "791102", directoryCategory: "Smart City / District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Pasighat", "Tender bidding support Pasighat Arunachal Pradesh", "GeM tender consultant Pasighat", "Arunachal Pradesh e-tender bid assistance Pasighat"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Pasighat?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "tawang", name: "Tawang", state: "Arunachal Pradesh", district: "Tawang", mainPincode: "790104", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Tawang", "Tender bidding support Tawang Arunachal Pradesh", "GeM tender consultant Tawang", "Arunachal Pradesh e-tender bid assistance Tawang"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Tawang?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "ziro", name: "Ziro", state: "Arunachal Pradesh", district: "Lower Subansiri", mainPincode: "791120", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Ziro", "Tender bidding support Ziro Arunachal Pradesh", "GeM tender consultant Ziro", "Arunachal Pradesh e-tender bid assistance Ziro"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Ziro?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "aalo-along", name: "Aalo (Along)", state: "Arunachal Pradesh", district: "West Siang", mainPincode: "791001", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Aalo (Along)", "Tender bidding support Aalo (Along) Arunachal Pradesh", "GeM tender consultant Aalo (Along)", "Arunachal Pradesh e-tender bid assistance Aalo (Along)"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Aalo (Along)?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "tezu", name: "Tezu", state: "Arunachal Pradesh", district: "Lohit", mainPincode: "792001", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Tezu", "Tender bidding support Tezu Arunachal Pradesh", "GeM tender consultant Tezu", "Arunachal Pradesh e-tender bid assistance Tezu"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Tezu?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "roing", name: "Roing", state: "Arunachal Pradesh", district: "Lower Dibang Valley", mainPincode: "792110", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Roing", "Tender bidding support Roing Arunachal Pradesh", "GeM tender consultant Roing", "Arunachal Pradesh e-tender bid assistance Roing"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Roing?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "bomdila", name: "Bomdila", state: "Arunachal Pradesh", district: "West Kameng", mainPincode: "790001", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Bomdila", "Tender bidding support Bomdila Arunachal Pradesh", "GeM tender consultant Bomdila", "Arunachal Pradesh e-tender bid assistance Bomdila"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Bomdila?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "changlang", name: "Changlang", state: "Arunachal Pradesh", district: "Changlang", mainPincode: "792120", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Changlang", "Tender bidding support Changlang Arunachal Pradesh", "GeM tender consultant Changlang", "Arunachal Pradesh e-tender bid assistance Changlang"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Changlang?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "imphal", name: "Imphal", state: "Manipur", district: "Imphal West", mainPincode: "795001", directoryCategory: "Capital / Major City", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Imphal", "Tender bidding support Imphal Manipur", "GeM tender consultant Imphal", "Manipur e-tender bid assistance Imphal"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Imphal?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "thoubal", name: "Thoubal", state: "Manipur", district: "Thoubal", mainPincode: "795138", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Thoubal", "Tender bidding support Thoubal Manipur", "GeM tender consultant Thoubal", "Manipur e-tender bid assistance Thoubal"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Thoubal?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "churachandpur", name: "Churachandpur", state: "Manipur", district: "Churachandpur", mainPincode: "795128", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Churachandpur", "Tender bidding support Churachandpur Manipur", "GeM tender consultant Churachandpur", "Manipur e-tender bid assistance Churachandpur"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Churachandpur?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "bishnupur", name: "Bishnupur", state: "Manipur", district: "Bishnupur", mainPincode: "795126", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Bishnupur", "Tender bidding support Bishnupur Manipur", "GeM tender consultant Bishnupur", "Manipur e-tender bid assistance Bishnupur"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Bishnupur?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "ukhrul", name: "Ukhrul", state: "Manipur", district: "Ukhrul", mainPincode: "795142", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Ukhrul", "Tender bidding support Ukhrul Manipur", "GeM tender consultant Ukhrul", "Manipur e-tender bid assistance Ukhrul"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Ukhrul?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "senapati", name: "Senapati", state: "Manipur", district: "Senapati", mainPincode: "795106", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Senapati", "Tender bidding support Senapati Manipur", "GeM tender consultant Senapati", "Manipur e-tender bid assistance Senapati"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Senapati?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "moirang", name: "Moirang", state: "Manipur", district: "Bishnupur", mainPincode: "795133", directoryCategory: "Major Town", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Moirang", "Tender bidding support Moirang Manipur", "GeM tender consultant Moirang", "Manipur e-tender bid assistance Moirang"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Moirang?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "shillong", name: "Shillong", state: "Meghalaya", district: "East Khasi Hills", mainPincode: "793001", directoryCategory: "Capital / Major City", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Shillong", "Tender bidding support Shillong Meghalaya", "GeM tender consultant Shillong", "Meghalaya e-tender bid assistance Shillong"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Shillong?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "tura", name: "Tura", state: "Meghalaya", district: "West Garo Hills", mainPincode: "794001", directoryCategory: "District HQ / Major Town", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Tura", "Tender bidding support Tura Meghalaya", "GeM tender consultant Tura", "Meghalaya e-tender bid assistance Tura"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Tura?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "jowai", name: "Jowai", state: "Meghalaya", district: "West Jaintia Hills", mainPincode: "793150", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Jowai", "Tender bidding support Jowai Meghalaya", "GeM tender consultant Jowai", "Meghalaya e-tender bid assistance Jowai"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Jowai?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "nongpoh", name: "Nongpoh", state: "Meghalaya", district: "Ri-Bhoi", mainPincode: "793102", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Nongpoh", "Tender bidding support Nongpoh Meghalaya", "GeM tender consultant Nongpoh", "Meghalaya e-tender bid assistance Nongpoh"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Nongpoh?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "nongstoin", name: "Nongstoin", state: "Meghalaya", district: "West Khasi Hills", mainPincode: "793119", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Nongstoin", "Tender bidding support Nongstoin Meghalaya", "GeM tender consultant Nongstoin", "Meghalaya e-tender bid assistance Nongstoin"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Nongstoin?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "williamnagar", name: "Williamnagar", state: "Meghalaya", district: "East Garo Hills", mainPincode: "794111", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Williamnagar", "Tender bidding support Williamnagar Meghalaya", "GeM tender consultant Williamnagar", "Meghalaya e-tender bid assistance Williamnagar"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Williamnagar?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "ampati", name: "Ampati", state: "Meghalaya", district: "South West Garo Hills", mainPincode: "794115", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Ampati", "Tender bidding support Ampati Meghalaya", "GeM tender consultant Ampati", "Meghalaya e-tender bid assistance Ampati"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Ampati?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "aizawl", name: "Aizawl", state: "Mizoram", district: "Aizawl", mainPincode: "796001", directoryCategory: "Capital / Major City", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Aizawl", "Tender bidding support Aizawl Mizoram", "GeM tender consultant Aizawl", "Mizoram e-tender bid assistance Aizawl"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Aizawl?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "lunglei", name: "Lunglei", state: "Mizoram", district: "Lunglei", mainPincode: "796701", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Lunglei", "Tender bidding support Lunglei Mizoram", "GeM tender consultant Lunglei", "Mizoram e-tender bid assistance Lunglei"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Lunglei?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "champhai", name: "Champhai", state: "Mizoram", district: "Champhai", mainPincode: "796321", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Champhai", "Tender bidding support Champhai Mizoram", "GeM tender consultant Champhai", "Mizoram e-tender bid assistance Champhai"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Champhai?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "kolasib", name: "Kolasib", state: "Mizoram", district: "Kolasib", mainPincode: "796081", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Kolasib", "Tender bidding support Kolasib Mizoram", "GeM tender consultant Kolasib", "Mizoram e-tender bid assistance Kolasib"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Kolasib?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "siaha", name: "Siaha", state: "Mizoram", district: "Siaha", mainPincode: "796901", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Siaha", "Tender bidding support Siaha Mizoram", "GeM tender consultant Siaha", "Mizoram e-tender bid assistance Siaha"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Siaha?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "serchhip", name: "Serchhip", state: "Mizoram", district: "Serchhip", mainPincode: "796181", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Serchhip", "Tender bidding support Serchhip Mizoram", "GeM tender consultant Serchhip", "Mizoram e-tender bid assistance Serchhip"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Serchhip?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "kohima", name: "Kohima", state: "Nagaland", district: "Kohima", mainPincode: "797001", directoryCategory: "Capital / Major City", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Kohima", "Tender bidding support Kohima Nagaland", "GeM tender consultant Kohima", "Nagaland e-tender bid assistance Kohima"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Kohima?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "dimapur", name: "Dimapur", state: "Nagaland", district: "Dimapur", mainPincode: "797112", directoryCategory: "Major Commercial City", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Dimapur", "Tender bidding support Dimapur Nagaland", "GeM tender consultant Dimapur", "Nagaland e-tender bid assistance Dimapur"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Dimapur?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "mokokchung", name: "Mokokchung", state: "Nagaland", district: "Mokokchung", mainPincode: "798601", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Mokokchung", "Tender bidding support Mokokchung Nagaland", "GeM tender consultant Mokokchung", "Nagaland e-tender bid assistance Mokokchung"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Mokokchung?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "tuensang", name: "Tuensang", state: "Nagaland", district: "Tuensang", mainPincode: "798612", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Tuensang", "Tender bidding support Tuensang Nagaland", "GeM tender consultant Tuensang", "Nagaland e-tender bid assistance Tuensang"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Tuensang?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "ch-moukedima", name: "Chümoukedima", state: "Nagaland", district: "Chümoukedima", mainPincode: "797103", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Chümoukedima", "Tender bidding support Chümoukedima Nagaland", "GeM tender consultant Chümoukedima", "Nagaland e-tender bid assistance Chümoukedima"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Chümoukedima?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "wokha", name: "Wokha", state: "Nagaland", district: "Wokha", mainPincode: "797111", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Wokha", "Tender bidding support Wokha Nagaland", "GeM tender consultant Wokha", "Nagaland e-tender bid assistance Wokha"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Wokha?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "gangtok", name: "Gangtok", state: "Sikkim", district: "Gangtok", mainPincode: "737101", directoryCategory: "Capital / Major City", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Gangtok", "Tender bidding support Gangtok Sikkim", "GeM tender consultant Gangtok", "Sikkim e-tender bid assistance Gangtok"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Gangtok?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "namchi", name: "Namchi", state: "Sikkim", district: "Namchi", mainPincode: "737126", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Namchi", "Tender bidding support Namchi Sikkim", "GeM tender consultant Namchi", "Sikkim e-tender bid assistance Namchi"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Namchi?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "geyzing-gyalshing", name: "Geyzing (Gyalshing)", state: "Sikkim", district: "Geyzing", mainPincode: "737111", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Geyzing (Gyalshing)", "Tender bidding support Geyzing (Gyalshing) Sikkim", "GeM tender consultant Geyzing (Gyalshing)", "Sikkim e-tender bid assistance Geyzing (Gyalshing)"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Geyzing (Gyalshing)?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "mangan", name: "Mangan", state: "Sikkim", district: "Mangan", mainPincode: "737116", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Mangan", "Tender bidding support Mangan Sikkim", "GeM tender consultant Mangan", "Sikkim e-tender bid assistance Mangan"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Mangan?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "rangpo", name: "Rangpo", state: "Sikkim", district: "Pakyong", mainPincode: "737132", directoryCategory: "Major Town / Industrial", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Rangpo", "Tender bidding support Rangpo Sikkim", "GeM tender consultant Rangpo", "Sikkim e-tender bid assistance Rangpo"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Rangpo?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "jorethang", name: "Jorethang", state: "Sikkim", district: "Namchi", mainPincode: "737121", directoryCategory: "Major Town", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Jorethang", "Tender bidding support Jorethang Sikkim", "GeM tender consultant Jorethang", "Sikkim e-tender bid assistance Jorethang"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Jorethang?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "agartala", name: "Agartala", state: "Tripura", district: "West Tripura", mainPincode: "799001", directoryCategory: "Capital / Municipal Corp.", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Agartala", "Tender bidding support Agartala Tripura", "GeM tender consultant Agartala", "Tripura e-tender bid assistance Agartala"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Agartala?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "dharmanagar", name: "Dharmanagar", state: "Tripura", district: "North Tripura", mainPincode: "799250", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Dharmanagar", "Tender bidding support Dharmanagar Tripura", "GeM tender consultant Dharmanagar", "Tripura e-tender bid assistance Dharmanagar"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Dharmanagar?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "udaipur-tripura", name: "Udaipur", state: "Tripura", district: "Gomati", mainPincode: "799120", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Udaipur", "Tender bidding support Udaipur Tripura", "GeM tender consultant Udaipur", "Tripura e-tender bid assistance Udaipur"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Udaipur?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "ambassa", name: "Ambassa", state: "Tripura", district: "Dhalai", mainPincode: "799289", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Ambassa", "Tender bidding support Ambassa Tripura", "GeM tender consultant Ambassa", "Tripura e-tender bid assistance Ambassa"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Ambassa?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "kailashahar", name: "Kailashahar", state: "Tripura", district: "Unakoti", mainPincode: "799277", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Kailashahar", "Tender bidding support Kailashahar Tripura", "GeM tender consultant Kailashahar", "Tripura e-tender bid assistance Kailashahar"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Kailashahar?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "belonia", name: "Belonia", state: "Tripura", district: "South Tripura", mainPincode: "799155", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Belonia", "Tender bidding support Belonia Tripura", "GeM tender consultant Belonia", "Tripura e-tender bid assistance Belonia"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{"q": "Does BidTender4U provide tender consultancy in Belonia?", "a": "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied."}]
  },
  {
    id: "khowai", name: "Khowai", state: "Tripura", district: "Khowai", mainPincode: "799201", directoryCategory: "District HQ", region: "North East",
    activeTendersEstimate: 'Not stated',
    portal: "GeM and relevant state / department e-procurement portals",
    keyAuthorities: ['Relevant district administration', 'Relevant municipal or local authority', 'State government departments'],
    topSectors: ['Civil works and infrastructure', 'Supply of goods and equipment', 'Facility management and manpower services', 'IT and technical services'],
    localSeoKeywords: ["Tender consultancy Khowai", "Tender bidding support Khowai Tripura", "GeM tender consultant Khowai", "Tripura e-tender bid assistance Khowai"],
    supportHours: 'Remote consultancy support across India; contact for availability.',
    faqs: [{ q: "Does BidTender4U provide tender consultancy in Khowai?", a: "BidTender4U provides remote tender document review, eligibility assessment, documentation guidance and bid submission support for eligible tenders. Service is provided remotely; no local office is implied." }]
  },
  {
    id: "new-delhi-connaught-place-central", name: "New Delhi (Connaught Place / Central)", state: "Delhi NCR",
    district: "New Delhi", mainPincode: "110001", directoryCategory: "Capital / NDMC",
    region: "North", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Delhi government / central procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy New Delhi (Connaught Place / Central)", "GeM tender bidding support New Delhi (Connaught Place / Central)", "Remote tender consultant New Delhi (Connaught Place / Central) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in New Delhi (Connaught Place / Central)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "old-delhi-chandni-chowk-north", name: "Old Delhi (Chandni Chowk / North)", state: "Delhi NCR",
    district: "Central Delhi", mainPincode: "110006", directoryCategory: "Historic / MCD",
    region: "North", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Delhi government / central procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Old Delhi (Chandni Chowk / North)", "GeM tender bidding support Old Delhi (Chandni Chowk / North)", "Remote tender consultant Old Delhi (Chandni Chowk / North) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Old Delhi (Chandni Chowk / North)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "south-delhi-saket-hauz-khas-nehru-place", name: "South Delhi (Saket / Hauz Khas / Nehru Place)", state: "Delhi NCR",
    district: "South Delhi", mainPincode: "110017", directoryCategory: "Major Zone",
    region: "North", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Delhi government / central procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy South Delhi (Saket / Hauz Khas / Nehru Place)", "GeM tender bidding support South Delhi (Saket / Hauz Khas / Nehru Place)", "Remote tender consultant South Delhi (Saket / Hauz Khas / Nehru Place) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in South Delhi (Saket / Hauz Khas / Nehru Place)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "dwarka-south-west", name: "Dwarka (South West)", state: "Delhi NCR",
    district: "South West Delhi", mainPincode: "110075", directoryCategory: "Sub-city",
    region: "North", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Delhi government / central procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Dwarka (South West)", "GeM tender bidding support Dwarka (South West)", "Remote tender consultant Dwarka (South West) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Dwarka (South West)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "rohini-north-west", name: "Rohini (North West)", state: "Delhi NCR",
    district: "North West Delhi", mainPincode: "110085", directoryCategory: "Sub-city",
    region: "North", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Delhi government / central procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Rohini (North West)", "GeM tender bidding support Rohini (North West)", "Remote tender consultant Rohini (North West) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Rohini (North West)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "shahdara-east-delhi", name: "Shahdara / East Delhi", state: "Delhi NCR",
    district: "Shahdara", mainPincode: "110032", directoryCategory: "Major Zone",
    region: "North", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Delhi government / central procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Shahdara / East Delhi", "GeM tender bidding support Shahdara / East Delhi", "Remote tender consultant Shahdara / East Delhi India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Shahdara / East Delhi?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "janakpuri-west-delhi", name: "Janakpuri / West Delhi", state: "Delhi NCR",
    district: "West Delhi", mainPincode: "110058", directoryCategory: "Major Zone",
    region: "North", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Delhi government / central procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Janakpuri / West Delhi", "GeM tender bidding support Janakpuri / West Delhi", "Remote tender consultant Janakpuri / West Delhi India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Janakpuri / West Delhi?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "chandigarh-gpo-sector-17", name: "Chandigarh GPO (Sector 17)", state: "Chandigarh (UT)",
    district: "Chandigarh", mainPincode: "160017", directoryCategory: "Capital / Commercial Hub",
    region: "North", isHeadquarters: true,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "Chandigarh Administration and GeM",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Chandigarh GPO (Sector 17)", "GeM tender bidding support Chandigarh GPO (Sector 17)", "Remote tender consultant Chandigarh GPO (Sector 17) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Chandigarh GPO (Sector 17)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "sector-1-16-capitol-central", name: "Sector 1–16 (Capitol / Central)", state: "Chandigarh (UT)",
    district: "Chandigarh", mainPincode: "160001", directoryCategory: "Administrative",
    region: "North", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "Chandigarh Administration and GeM",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Sector 1\u201316 (Capitol / Central)", "GeM tender bidding support Sector 1\u201316 (Capitol / Central)", "Remote tender consultant Sector 1\u201316 (Capitol / Central) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Sector 1\u201316 (Capitol / Central)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "mani-majra", name: "Mani Majra", state: "Chandigarh (UT)",
    district: "Chandigarh", mainPincode: "160101", directoryCategory: "Town / Suburb",
    region: "North", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "Chandigarh Administration and GeM",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Mani Majra", "GeM tender bidding support Mani Majra", "Remote tender consultant Mani Majra India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Mani Majra?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "industrial-area-phase-1-2", name: "Industrial Area (Phase 1 & 2)", state: "Chandigarh (UT)",
    district: "Chandigarh", mainPincode: "160002", directoryCategory: "Industrial",
    region: "North", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "Chandigarh Administration and GeM",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Industrial Area (Phase 1 & 2)", "GeM tender bidding support Industrial Area (Phase 1 & 2)", "Remote tender consultant Industrial Area (Phase 1 & 2) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Industrial Area (Phase 1 & 2)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "leh", name: "Leh", state: "Ladakh",
    district: "Leh", mainPincode: "194101", directoryCategory: "Capital / District HQ",
    region: "North", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Ladakh UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Leh", "GeM tender bidding support Leh", "Remote tender consultant Leh India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Leh?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "kargil", name: "Kargil", state: "Ladakh",
    district: "Kargil", mainPincode: "194103", directoryCategory: "District HQ",
    region: "North", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Ladakh UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Kargil", "GeM tender bidding support Kargil", "Remote tender consultant Kargil India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Kargil?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "nubra-diskit", name: "Nubra (Diskit)", state: "Ladakh",
    district: "Leh", mainPincode: "194401", directoryCategory: "Sub-division HQ",
    region: "North", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Ladakh UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Nubra (Diskit)", "GeM tender bidding support Nubra (Diskit)", "Remote tender consultant Nubra (Diskit) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Nubra (Diskit)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "zanskar-padum", name: "Zanskar (Padum)", state: "Ladakh",
    district: "Kargil", mainPincode: "194302", directoryCategory: "Sub-division HQ",
    region: "North", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Ladakh UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Zanskar (Padum)", "GeM tender bidding support Zanskar (Padum)", "Remote tender consultant Zanskar (Padum) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Zanskar (Padum)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "puducherry-pondicherry", name: "Puducherry (Pondicherry)", state: "Puducherry (UT)",
    district: "Puducherry", mainPincode: "605001", directoryCategory: "Capital / HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Puducherry UT procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Puducherry (Pondicherry)", "GeM tender bidding support Puducherry (Pondicherry)", "Remote tender consultant Puducherry (Pondicherry) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Puducherry (Pondicherry)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "karaikal", name: "Karaikal", state: "Puducherry (UT)",
    district: "Karaikal", mainPincode: "609602", directoryCategory: "Enclave HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Puducherry UT procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Karaikal", "GeM tender bidding support Karaikal", "Remote tender consultant Karaikal India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Karaikal?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "mahe", name: "Mahe", state: "Puducherry (UT)",
    district: "Mahe", mainPincode: "673310", directoryCategory: "Enclave HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Puducherry UT procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Mahe", "GeM tender bidding support Mahe", "Remote tender consultant Mahe India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Mahe?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "yanam", name: "Yanam", state: "Puducherry (UT)",
    district: "Yanam", mainPincode: "533464", directoryCategory: "Enclave HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Puducherry UT procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Yanam", "GeM tender bidding support Yanam", "Remote tender consultant Yanam India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Yanam?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "villianur-ozhukarai", name: "Villianur / Ozhukarai", state: "Puducherry (UT)",
    district: "Puducherry", mainPincode: "605110", directoryCategory: "Major Town",
    region: "South", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable Puducherry UT procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Villianur / Ozhukarai", "GeM tender bidding support Villianur / Ozhukarai", "Remote tender consultant Villianur / Ozhukarai India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Villianur / Ozhukarai?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "sri-vijaya-puram-port-blair", name: "Sri Vijaya Puram (Port Blair)", state: "Andaman and Nicobar Islands",
    district: "South Andaman", mainPincode: "744101", directoryCategory: "Capital / HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Andaman & Nicobar Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Sri Vijaya Puram (Port Blair)", "GeM tender bidding support Sri Vijaya Puram (Port Blair)", "Remote tender consultant Sri Vijaya Puram (Port Blair) India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Sri Vijaya Puram (Port Blair)?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "rangat", name: "Rangat", state: "Andaman and Nicobar Islands",
    district: "North & Middle Andaman", mainPincode: "744205", directoryCategory: "Major Town",
    region: "South", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Andaman & Nicobar Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Rangat", "GeM tender bidding support Rangat", "Remote tender consultant Rangat India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Rangat?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "mayabunder", name: "Mayabunder", state: "Andaman and Nicobar Islands",
    district: "North & Middle Andaman", mainPincode: "744204", directoryCategory: "District HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Andaman & Nicobar Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Mayabunder", "GeM tender bidding support Mayabunder", "Remote tender consultant Mayabunder India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Mayabunder?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "diglipur", name: "Diglipur", state: "Andaman and Nicobar Islands",
    district: "North & Middle Andaman", mainPincode: "744202", directoryCategory: "Town",
    region: "South", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Andaman & Nicobar Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Diglipur", "GeM tender bidding support Diglipur", "Remote tender consultant Diglipur India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Diglipur?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "car-nicobar", name: "Car Nicobar", state: "Andaman and Nicobar Islands",
    district: "Nicobar", mainPincode: "744301", directoryCategory: "District HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Andaman & Nicobar Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Car Nicobar", "GeM tender bidding support Car Nicobar", "Remote tender consultant Car Nicobar India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Car Nicobar?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "daman", name: "Daman", state: "Dadra and Nagar Haveli and Daman and Diu",
    district: "Daman", mainPincode: "396210", directoryCategory: "HQ / Coastal City",
    region: "West", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Daman", "GeM tender bidding support Daman", "Remote tender consultant Daman India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Daman?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "diu", name: "Diu", state: "Dadra and Nagar Haveli and Daman and Diu",
    district: "Diu", mainPincode: "362520", directoryCategory: "HQ / Island Town",
    region: "West", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Diu", "GeM tender bidding support Diu", "Remote tender consultant Diu India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Diu?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "silvassa", name: "Silvassa", state: "Dadra and Nagar Haveli and Daman and Diu",
    district: "Dadra & Nagar Haveli", mainPincode: "396230", directoryCategory: "HQ / Industrial",
    region: "West", isHeadquarters: true,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Silvassa", "GeM tender bidding support Silvassa", "Remote tender consultant Silvassa India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Silvassa?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "vapi-border-naroli", name: "Vapi Border / Naroli", state: "Dadra and Nagar Haveli and Daman and Diu",
    district: "Dadra & Nagar Haveli", mainPincode: "396235", directoryCategory: "Industrial Belt",
    region: "West", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and applicable UT / department procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Vapi Border / Naroli", "GeM tender bidding support Vapi Border / Naroli", "Remote tender consultant Vapi Border / Naroli India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Vapi Border / Naroli?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "kavaratti", name: "Kavaratti", state: "Lakshadweep",
    district: "Kavaratti", mainPincode: "682555", directoryCategory: "Capital / HQ",
    region: "South", isHeadquarters: true,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Lakshadweep Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Kavaratti", "GeM tender bidding support Kavaratti", "Remote tender consultant Kavaratti India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Kavaratti?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "agatti", name: "Agatti", state: "Lakshadweep",
    district: "Agatti", mainPincode: "682553", directoryCategory: "Island / Airport",
    region: "South", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Lakshadweep Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Agatti", "GeM tender bidding support Agatti", "Remote tender consultant Agatti India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Agatti?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "minicoy", name: "Minicoy", state: "Lakshadweep",
    district: "Minicoy", mainPincode: "682559", directoryCategory: "Major Island",
    region: "South", isHeadquarters: false,
    isMajorHub: true,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Lakshadweep Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Minicoy", "GeM tender bidding support Minicoy", "Remote tender consultant Minicoy India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Minicoy?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "andrott", name: "Andrott", state: "Lakshadweep",
    district: "Andrott", mainPincode: "682551", directoryCategory: "Largest Island",
    region: "South", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Lakshadweep Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Andrott", "GeM tender bidding support Andrott", "Remote tender consultant Andrott India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Andrott?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },
  {
    id: "amini", name: "Amini", state: "Lakshadweep",
    district: "Amini", mainPincode: "682552", directoryCategory: "Island",
    region: "South", isHeadquarters: false,
    isMajorHub: false,
    activeTendersEstimate: 'Tender availability varies by department and procurement portal',
    portal: "GeM and Lakshadweep Administration procurement portals",
    keyAuthorities: ['Relevant UT / district administration', 'Public Works and infrastructure departments', 'Municipal or island local authorities', 'Central government and GeM procurement entities'],
    topSectors: ['Government procurement and supplies', 'Civil works and infrastructure', 'Manpower and facility management', 'Equipment, maintenance and services'],
    localSeoKeywords: ["Tender consultancy Amini", "GeM tender bidding support Amini", "Remote tender consultant Amini India"],
    addressSnippet: "Remote pan-India tender consultancy; no local office is implied.",
    supportHours: 'Remote consultancy across India; Mon - Sat: 9:30 AM - 7:30 PM',
    faqs: [{ q: "Can BidTender4U support tender bidding in Amini?", a: 'Yes. BidTender4U provides remote pan-India consultancy for GeM and applicable department tenders. Support is delivered remotely from its Ahmedabad headquarters; no local office is implied.' }]
  },

];


// Jharkhand directory supplied by the user; PIN codes and categories are retained as supplied.
export const JHARKHAND_CITY_DIRECTORY = [
  { city: 'Ranchi', district: 'Ranchi', mainPincode: '834001', category: 'Capital / Municipal Corp.' },
  { city: 'Dhanbad', district: 'Dhanbad', mainPincode: '826001', category: 'Major City / Municipal Corp.' },
  { city: 'Jamshedpur (East Singhbhum)', district: 'East Singhbhum', mainPincode: '831001', category: 'Major City / Industrial' },
  { city: 'Bokaro Steel City', district: 'Bokaro', mainPincode: '827001', category: 'Major City / District HQ' },
  { city: 'Deoghar', district: 'Deoghar', mainPincode: '814112', category: 'Municipal Corp.' },
  { city: 'Hazaribagh', district: 'Hazaribagh', mainPincode: '825301', category: 'Municipal Corp.' },
  { city: 'Giridih', district: 'Giridih', mainPincode: '815301', category: 'Municipal Corp.' },
  { city: 'Medininagar (Palamu)', district: 'Palamu', mainPincode: '822101', category: 'Municipal Corp.' },
  { city: 'Adityapur (Seraikela Kharsawan)', district: 'Seraikela Kharsawan', mainPincode: '831013', category: 'Municipal Corp.' },
  { city: 'Chas', district: 'Bokaro', mainPincode: '827013', category: 'Municipal Corp.' },
  { city: 'Mango', district: 'East Singhbhum', mainPincode: '831012', category: 'Municipal Corp.' },
  { city: 'Chaibasa (West Singhbhum)', district: 'West Singhbhum', mainPincode: '833201', category: 'District HQ' },
  { city: 'Chatra', district: 'Chatra', mainPincode: '825401', category: 'District HQ' },
  { city: 'Dumka', district: 'Dumka', mainPincode: '814101', category: 'District HQ' },
  { city: 'Garhwa', district: 'Garhwa', mainPincode: '822114', category: 'District HQ' },
  { city: 'Godda', district: 'Godda', mainPincode: '814133', category: 'District HQ' },
  { city: 'Gumla', district: 'Gumla', mainPincode: '835207', category: 'District HQ' },
  { city: 'Jamtara', district: 'Jamtara', mainPincode: '815351', category: 'District HQ' },
  { city: 'Khunti', district: 'Khunti', mainPincode: '835210', category: 'District HQ' },
  { city: 'Koderma', district: 'Koderma', mainPincode: '825410', category: 'District HQ' },
  { city: 'Latehar', district: 'Latehar', mainPincode: '829206', category: 'District HQ' },
  { city: 'Lohardaga', district: 'Lohardaga', mainPincode: '835302', category: 'District HQ' },
  { city: 'Pakur', district: 'Pakur', mainPincode: '816107', category: 'District HQ' },
  { city: 'Ramgarh', district: 'Ramgarh', mainPincode: '829122', category: 'District HQ' },
  { city: 'Sahibganj', district: 'Sahibganj', mainPincode: '816109', category: 'District HQ' },
  { city: 'Seraikela', district: 'Seraikela Kharsawan', mainPincode: '833219', category: 'District HQ' },
  { city: 'Simdega', district: 'Simdega', mainPincode: '835223', category: 'District HQ' },
] as const;
JHARKHAND_CITY_DIRECTORY.forEach((entry) => { const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Jharkhand'); if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; } });

// Chhattisgarh directory supplied by the user; PIN codes and categories are retained as supplied.
export const CHHATTISGARH_CITY_DIRECTORY = [
  { city: 'Raipur', district: 'Raipur', mainPincode: '492001', category: 'Capital / Municipal Corp.' },
  { city: 'Bhilai (Durg)', district: 'Durg', mainPincode: '490001', category: 'Major City / Municipal Corp.' },
  { city: 'Bilaspur', district: 'Bilaspur', mainPincode: '495001', category: 'Major City / Municipal Corp.' },
  { city: 'Korba', district: 'Korba', mainPincode: '495677', category: 'Municipal Corp.' },
  { city: 'Durg', district: 'Durg', mainPincode: '491001', category: 'Municipal Corp.' },
  { city: 'Rajnandgaon', district: 'Rajnandgaon', mainPincode: '491441', category: 'Municipal Corp.' },
  { city: 'Raigarh', district: 'Raigarh', mainPincode: '496001', category: 'Municipal Corp.' },
  { city: 'Jagdalpur (Bastar)', district: 'Bastar', mainPincode: '494001', category: 'Municipal Corp.' },
  { city: 'Ambikapur (Surguja)', district: 'Surguja', mainPincode: '497001', category: 'Municipal Corp.' },
  { city: 'Dhamtari', district: 'Dhamtari', mainPincode: '493773', category: 'Municipal Corp.' },
  { city: 'Chirmiri (MCB)', district: 'Manendragarh-Chirmiri-Bharatpur', mainPincode: '497449', category: 'Municipal Corp.' },
  { city: 'Risali', district: 'Durg', mainPincode: '490006', category: 'Municipal Corp.' },
  { city: 'Birgaon', district: 'Raipur', mainPincode: '493221', category: 'Municipal Corp.' },
  { city: 'Bhilai-Charoda', district: 'Durg', mainPincode: '490025', category: 'Municipal Corp.' },
  { city: 'Balod', district: 'Balod', mainPincode: '491226', category: 'District HQ' },
  { city: 'Baloda Bazar', district: 'Baloda Bazar', mainPincode: '493332', category: 'District HQ' },
  { city: 'Balrampur', district: 'Balrampur', mainPincode: '497119', category: 'District HQ' },
  { city: 'Bemetara', district: 'Bemetara', mainPincode: '491335', category: 'District HQ' },
  { city: 'Bijapur', district: 'Bijapur', mainPincode: '494444', category: 'District HQ' },
  { city: 'Dantewada', district: 'Dantewada', mainPincode: '494449', category: 'District HQ' },
  { city: 'Gariaband', district: 'Gariaband', mainPincode: '493889', category: 'District HQ' },
  { city: 'Gaurela-Pendra-Marwahi', district: 'Gaurela-Pendra-Marwahi', mainPincode: '495117', category: 'District HQ' },
  { city: 'Janjgir-Champa', district: 'Janjgir-Champa', mainPincode: '495668', category: 'District HQ' },
  { city: 'Jashpur Nagar', district: 'Jashpur', mainPincode: '496331', category: 'District HQ' },
  { city: 'Kabirdham (Kawardha)', district: 'Kabirdham', mainPincode: '491995', category: 'District HQ' },
  { city: 'Kanker (Uttar Bastar)', district: 'Kanker', mainPincode: '494334', category: 'District HQ' },
  { city: 'Khairagarh-Chhuikhadan-Gandai', district: 'Khairagarh-Chhuikhadan-Gandai', mainPincode: '491881', category: 'District HQ' },
  { city: 'Kondagaon', district: 'Kondagaon', mainPincode: '494226', category: 'District HQ' },
  { city: 'Mahasamund', district: 'Mahasamund', mainPincode: '493445', category: 'District HQ' },
  { city: 'Manendragarh-Chirmiri-Bharatpur', district: 'Manendragarh-Chirmiri-Bharatpur', mainPincode: '497442', category: 'District HQ' },
  { city: 'Mohla-Manpur-Ambagarh Chowki', district: 'Mohla-Manpur-Ambagarh Chowki', mainPincode: '491666', category: 'District HQ' },
  { city: 'Mungeli', district: 'Mungeli', mainPincode: '495334', category: 'District HQ' },
  { city: 'Narayanpur', district: 'Narayanpur', mainPincode: '494661', category: 'District HQ' },
  { city: 'Sakti', district: 'Sakti', mainPincode: '495689', category: 'District HQ' },
  { city: 'Sarangarh-Bilaigarh', district: 'Sarangarh-Bilaigarh', mainPincode: '496445', category: 'District HQ' },
  { city: 'Sukma', district: 'Sukma', mainPincode: '494111', category: 'District HQ' },
  { city: 'Surajpur', district: 'Surajpur', mainPincode: '497229', category: 'District HQ' },
  { city: 'Baikunthpur (Korea)', district: 'Korea', mainPincode: '497335', category: 'District HQ' },
] as const;
CHHATTISGARH_CITY_DIRECTORY.forEach((entry) => { const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Chhattisgarh'); if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; } });
export const HARYANA_CITY_DIRECTORY = [
  { city: 'Gurugram', district: 'Gurugram', mainPincode: '122001', category: 'Major City / Municipal Corp.' },
  { city: 'Faridabad', district: 'Faridabad', mainPincode: '121001', category: 'Major City / Municipal Corp.' },
  { city: 'Panipat', district: 'Panipat', mainPincode: '132103', category: 'Municipal Corp.' },
  { city: 'Ambala', district: 'Ambala', mainPincode: '134003', category: 'Municipal Corp.' },
  { city: 'Yamunanagar', district: 'Yamunanagar', mainPincode: '135001', category: 'Municipal Corp.' },
  { city: 'Rohtak', district: 'Rohtak', mainPincode: '124001', category: 'Municipal Corp.' },
  { city: 'Hisar', district: 'Hisar', mainPincode: '125001', category: 'Municipal Corp.' },
  { city: 'Karnal', district: 'Karnal', mainPincode: '132001', category: 'Municipal Corp.' },
  { city: 'Sonipat', district: 'Sonipat', mainPincode: '131001', category: 'Municipal Corp.' },
  { city: 'Panchkula', district: 'Panchkula', mainPincode: '134109', category: 'Municipal Corp.' },
  { city: 'Manesar', district: 'Manesar', mainPincode: '122051', category: 'Municipal Corp.' },
  { city: 'Bhiwani', district: 'Bhiwani', mainPincode: '127021', category: 'District HQ' },
  { city: 'Charkhi Dadri', district: 'Charkhi Dadri', mainPincode: '127306', category: 'District HQ' },
  { city: 'Fatehabad', district: 'Fatehabad', mainPincode: '125050', category: 'District HQ' },
  { city: 'Jhajjar', district: 'Jhajjar', mainPincode: '124103', category: 'District HQ' },
  { city: 'Jind', district: 'Jind', mainPincode: '126102', category: 'District HQ' },
  { city: 'Kaithal', district: 'Kaithal', mainPincode: '136027', category: 'District HQ' },
  { city: 'Kurukshetra (Thanesar)', district: 'Kurukshetra', mainPincode: '136118', category: 'District HQ' },
  { city: 'Mahendragarh (Narnaul)', district: 'Mahendragarh', mainPincode: '123001', category: 'District HQ' },
  { city: 'Nuh (Mewat)', district: 'Nuh', mainPincode: '122107', category: 'District HQ' },
  { city: 'Palwal', district: 'Palwal', mainPincode: '121102', category: 'District HQ' },
  { city: 'Rewari', district: 'Rewari', mainPincode: '123401', category: 'District HQ' },
  { city: 'Sirsa', district: 'Sirsa', mainPincode: '125055', category: 'District HQ' },
  { city: 'Chandigarh', district: 'Chandigarh', mainPincode: '160001', category: 'Capital (UT)' },
];
HARYANA_CITY_DIRECTORY.forEach((entry) => { const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && (item?.state === 'Haryana' || item?.state === 'Chandigarh (UT)')); if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; } });


// Gujarat city/district directory supplied by the user. Category labels are retained as supplied and are not an independent legal classification.
export const GUJARAT_CITY_DIRECTORY = [
  { city: 'Ahmedabad', district: 'Ahmedabad', mainPincode: '380001', category: 'Municipal Corp.' },
  { city: 'Surat', district: 'Surat', mainPincode: '395001', category: 'Municipal Corp.' },
  { city: 'Vadodara', district: 'Vadodara', mainPincode: '390001', category: 'Municipal Corp.' },
  { city: 'Rajkot', district: 'Rajkot', mainPincode: '360001', category: 'Municipal Corp.' },
  { city: 'Bhavnagar', district: 'Bhavnagar', mainPincode: '364001', category: 'Municipal Corp.' },
  { city: 'Jamnagar', district: 'Jamnagar', mainPincode: '361001', category: 'Municipal Corp.' },
  { city: 'Junagadh', district: 'Junagadh', mainPincode: '362001', category: 'Municipal Corp.' },
  { city: 'Gandhinagar', district: 'Gandhinagar', mainPincode: '382010', category: 'Municipal Corp.' },
  { city: 'Anand', district: 'Anand', mainPincode: '388001', category: 'Municipal Corp.' },
  { city: 'Gandhidham', district: 'Kutch', mainPincode: '370201', category: 'Municipal Corp.' },
  { city: 'Mehsana', district: 'Mehsana', mainPincode: '384001', category: 'Municipal Corp.' },
  { city: 'Morbi', district: 'Morbi', mainPincode: '363641', category: 'Municipal Corp.' },
  { city: 'Nadiad', district: 'Kheda', mainPincode: '387001', category: 'Municipal Corp.' },
  { city: 'Navsari', district: 'Navsari', mainPincode: '396445', category: 'Municipal Corp.' },
  { city: 'Porbandar', district: 'Porbandar', mainPincode: '360575', category: 'Municipal Corp.' },
  { city: 'Surendranagar', district: 'Surendranagar', mainPincode: '363001', category: 'Municipal Corp.' },
  { city: 'Vapi', district: 'Valsad', mainPincode: '396191', category: 'Municipal Corp.' },
  { city: 'Ahwa', district: 'Dang', mainPincode: '394710', category: 'District HQ' },
  { city: 'Amreli', district: 'Amreli', mainPincode: '365601', category: 'District HQ' },
  { city: 'Bharuch', district: 'Bharuch', mainPincode: '392001', category: 'District HQ' },
  { city: 'Bhuj', district: 'Kutch', mainPincode: '370001', category: 'District HQ' },
  { city: 'Botad', district: 'Botad', mainPincode: '364710', category: 'District HQ' },
  { city: 'Chhota Udepur', district: 'Chhota Udepur', mainPincode: '391165', category: 'District HQ' },
  { city: 'Dahod', district: 'Dahod', mainPincode: '389151', category: 'District HQ' },
  { city: 'Godhra', district: 'Panchmahal', mainPincode: '389001', category: 'District HQ' },
  { city: 'Himmatnagar', district: 'Sabarkantha', mainPincode: '383001', category: 'District HQ' },
  { city: 'Khambhaliya', district: 'Devbhumi Dwarka', mainPincode: '361305', category: 'District HQ' },
  { city: 'Lunawada', district: 'Mahisagar', mainPincode: '389230', category: 'District HQ' },
  { city: 'Modasa', district: 'Aravalli', mainPincode: '383315', category: 'District HQ' },
  { city: 'Palanpur', district: 'Banaskantha', mainPincode: '385001', category: 'District HQ' },
  { city: 'Patan', district: 'Patan', mainPincode: '384265', category: 'District HQ' },
  { city: 'Rajpipla', district: 'Narmada', mainPincode: '393145', category: 'District HQ' },
  { city: 'Tharad', district: 'Vav-Tharad', mainPincode: '385565', category: 'District HQ' },
  { city: 'Valsad', district: 'Valsad', mainPincode: '396001', category: 'District HQ' },
  { city: 'Veraval', district: 'Gir Somnath', mainPincode: '362265', category: 'District HQ' },
  { city: 'Vyara', district: 'Tapi', mainPincode: '394650', category: 'District HQ' },
] as const;

export const RAJASTHAN_CITY_DIRECTORY = [
  { city: 'Jaipur', district: 'Jaipur', mainPincode: '302001', category: 'Capital / Major City' },
  { city: 'Jodhpur', district: 'Jodhpur', mainPincode: '342001', category: 'Major City' },
  { city: 'Kota', district: 'Kota', mainPincode: '324001', category: 'Major City' },
  { city: 'Bikaner', district: 'Bikaner', mainPincode: '334001', category: 'Major City' },
  { city: 'Ajmer', district: 'Ajmer', mainPincode: '305001', category: 'Major City' },
  { city: 'Udaipur', district: 'Udaipur', mainPincode: '313001', category: 'Major City' },
  { city: 'Bharatpur', district: 'Bharatpur', mainPincode: '321001', category: 'Major City' },
  { city: 'Alwar', district: 'Alwar', mainPincode: '301001', category: 'District HQ / City' },
  { city: 'Bhilwara', district: 'Bhilwara', mainPincode: '311001', category: 'District HQ / City' },
  { city: 'Sikar', district: 'Sikar', mainPincode: '332001', category: 'District HQ / City' },
  { city: 'Pali', district: 'Pali', mainPincode: '306401', category: 'District HQ / City' },
  { city: 'Sri Ganganagar', district: 'Sri Ganganagar', mainPincode: '335001', category: 'District HQ / City' },
  { city: 'Hanumangarh', district: 'Hanumangarh', mainPincode: '335513', category: 'District HQ / City' },
  { city: 'Churu', district: 'Churu', mainPincode: '331001', category: 'District HQ / City' },
  { city: 'Jhunjhunu', district: 'Jhunjhunu', mainPincode: '333001', category: 'District HQ / City' },
  { city: 'Nagaur', district: 'Nagaur', mainPincode: '341001', category: 'District HQ / City' },
  { city: 'Barmer', district: 'Barmer', mainPincode: '344001', category: 'District HQ / City' },
  { city: 'Jaisalmer', district: 'Jaisalmer', mainPincode: '345001', category: 'District HQ / City' },
  { city: 'Jalore', district: 'Jalore', mainPincode: '343001', category: 'District HQ / City' },
  { city: 'Sirohi', district: 'Sirohi', mainPincode: '307001', category: 'District HQ / City' },
  { city: 'Chittorgarh', district: 'Chittorgarh', mainPincode: '312001', category: 'District HQ / City' },
  { city: 'Rajsamand', district: 'Rajsamand', mainPincode: '313324', category: 'District HQ / City' },
  { city: 'Dungarpur', district: 'Dungarpur', mainPincode: '314001', category: 'District HQ / City' },
  { city: 'Banswara', district: 'Banswara', mainPincode: '327001', category: 'District HQ / City' },
  { city: 'Pratapgarh', district: 'Pratapgarh', mainPincode: '312605', category: 'District HQ / City' },
  { city: 'Dausa', district: 'Dausa', mainPincode: '303303', category: 'District HQ / City' },
  { city: 'Tonk', district: 'Tonk', mainPincode: '304001', category: 'District HQ / City' },
  { city: 'Sawai Madhopur', district: 'Sawai Madhopur', mainPincode: '322001', category: 'District HQ / City' },
  { city: 'Karauli', district: 'Karauli', mainPincode: '322241', category: 'District HQ / City' },
  { city: 'Dholpur', district: 'Dholpur', mainPincode: '328001', category: 'District HQ / City' },
  { city: 'Bundi', district: 'Bundi', mainPincode: '323001', category: 'District HQ / City' },
  { city: 'Baran', district: 'Baran', mainPincode: '325205', category: 'District HQ / City' },
  { city: 'Jhalawar', district: 'Jhalawar', mainPincode: '326001', category: 'District HQ / City' },
] as const;

RAJASTHAN_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Rajasthan');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});

GUJARAT_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase());
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


// Madhya Pradesh city directory supplied by the user; category labels are retained as supplied.
export const MADHYA_PRADESH_CITY_DIRECTORY = [
  { city: "Bhopal", district: "Bhopal", mainPincode: '462001', category: "Capital / Municipal Corp." },
  { city: "Indore", district: "Indore", mainPincode: '452001', category: "Major City / Municipal Corp." },
  { city: "Jabalpur", district: "Jabalpur", mainPincode: '482001', category: "Major City / Municipal Corp." },
  { city: "Gwalior", district: "Gwalior", mainPincode: '474001', category: "Major City / Municipal Corp." },
  { city: "Ujjain", district: "Ujjain", mainPincode: '456001', category: "Major City / Municipal Corp." },
  { city: "Sagar", district: "Sagar", mainPincode: '470001', category: "Municipal Corp." },
  { city: "Dewas", district: "Dewas", mainPincode: '455001', category: "Municipal Corp." },
  { city: "Satna", district: "Satna", mainPincode: '485001', category: "Municipal Corp." },
  { city: "Ratlam", district: "Ratlam", mainPincode: '457001', category: "Municipal Corp." },
  { city: "Rewa", district: "Rewa", mainPincode: '486001', category: "Municipal Corp." },
  { city: "Katni", district: "Katni", mainPincode: '483501', category: "Municipal Corp." },
  { city: "Singrauli (Waidhan)", district: "Singrauli (Waidhan)", mainPincode: '486886', category: "Municipal Corp." },
  { city: "Burhanpur", district: "Burhanpur", mainPincode: '450331', category: "Municipal Corp." },
  { city: "Khandwa", district: "Khandwa", mainPincode: '450001', category: "Municipal Corp." },
  { city: "Morena", district: "Morena", mainPincode: '476001', category: "Municipal Corp." },
  { city: "Chhindwara", district: "Chhindwara", mainPincode: '480001', category: "Municipal Corp." },
  { city: "Agar Malwa", district: "Agar Malwa", mainPincode: '465441', category: "District HQ" },
  { city: "Alirajpur", district: "Alirajpur", mainPincode: '457887', category: "District HQ" },
  { city: "Anuppur", district: "Anuppur", mainPincode: '484224', category: "District HQ" },
  { city: "Ashoknagar", district: "Ashoknagar", mainPincode: '473331', category: "District HQ" },
  { city: "Balaghat", district: "Balaghat", mainPincode: '481001', category: "District HQ" },
  { city: "Barwani", district: "Barwani", mainPincode: '451551', category: "District HQ" },
  { city: "Betul", district: "Betul", mainPincode: '460001', category: "District HQ" },
  { city: "Bhind", district: "Bhind", mainPincode: '477001', category: "District HQ" },
  { city: "Chhatarpur", district: "Chhatarpur", mainPincode: '471001', category: "District HQ" },
  { city: "Damoh", district: "Damoh", mainPincode: '470661', category: "District HQ" },
  { city: "Datia", district: "Datia", mainPincode: '475661', category: "District HQ" },
  { city: "Dhar", district: "Dhar", mainPincode: '454001', category: "District HQ" },
  { city: "Dindori", district: "Dindori", mainPincode: '481880', category: "District HQ" },
  { city: "Guna", district: "Guna", mainPincode: '473001', category: "District HQ" },
  { city: "Harda", district: "Harda", mainPincode: '461331', category: "District HQ" },
  { city: "Jhabua", district: "Jhabua", mainPincode: '457661', category: "District HQ" },
  { city: "Khargone", district: "Khargone", mainPincode: '451001', category: "District HQ" },
  { city: "Maihar", district: "Maihar", mainPincode: '485771', category: "District HQ" },
  { city: "Mandla", district: "Mandla", mainPincode: '481661', category: "District HQ" },
  { city: "Mandsaur", district: "Mandsaur", mainPincode: '458001', category: "District HQ" },
  { city: "Mauganj", district: "Mauganj", mainPincode: '486331', category: "District HQ" },
  { city: "Narmadapuram (Hoshangabad)", district: "Narmadapuram (Hoshangabad)", mainPincode: '461001', category: "District HQ" },
  { city: "Narsinghpur", district: "Narsinghpur", mainPincode: '487001', category: "District HQ" },
  { city: "Neemuch", district: "Neemuch", mainPincode: '458441', category: "District HQ" },
  { city: "Niwari", district: "Niwari", mainPincode: '472442', category: "District HQ" },
  { city: "Pandhurna", district: "Pandhurna", mainPincode: '480334', category: "District HQ" },
  { city: "Panna", district: "Panna", mainPincode: '488001', category: "District HQ" },
  { city: "Raisen", district: "Raisen", mainPincode: '464551', category: "District HQ" },
  { city: "Rajgarh", district: "Rajgarh", mainPincode: '465661', category: "District HQ" },
  { city: "Sehore", district: "Sehore", mainPincode: '466001', category: "District HQ" },
  { city: "Seoni", district: "Seoni", mainPincode: '480661', category: "District HQ" },
  { city: "Shahdol", district: "Shahdol", mainPincode: '484001', category: "District HQ" },
  { city: "Shajapur", district: "Shajapur", mainPincode: '465001', category: "District HQ" },
  { city: "Sheopur", district: "Sheopur", mainPincode: '476337', category: "District HQ" },
  { city: "Shivpuri", district: "Shivpuri", mainPincode: '473551', category: "District HQ" },
  { city: "Sidhi", district: "Sidhi", mainPincode: '486661', category: "District HQ" },
  { city: "Tikamgarh", district: "Tikamgarh", mainPincode: '472001', category: "District HQ" },
  { city: "Umaria", district: "Umaria", mainPincode: '484661', category: "District HQ" },
  { city: "Vidisha", district: "Vidisha", mainPincode: '464001', category: "District HQ" },
] as const;


// Bihar city and district directory supplied by the user; PIN codes and category labels are retained as supplied.
export const BIHAR_CITY_DIRECTORY = [
  { city: "Patna", district: "Patna", mainPincode: '800001', category: "Capital / Municipal Corp." },
  { city: "Gaya", district: "Gaya", mainPincode: '823001', category: "Major City / Municipal Corp." },
  { city: "Bhagalpur", district: "Bhagalpur", mainPincode: '812001', category: "Major City / Municipal Corp." },
  { city: "Muzaffarpur", district: "Muzaffarpur", mainPincode: '842001', category: "Major City / Municipal Corp." },
  { city: "Darbhanga", district: "Darbhanga", mainPincode: '846004', category: "Municipal Corp." },
  { city: "Purnia", district: "Purnia", mainPincode: '854301', category: "Municipal Corp." },
  { city: "Bihar Sharif (Nalanda)", district: "Nalanda", mainPincode: '803101', category: "Municipal Corp." },
  { city: "Arrah (Bhojpur)", district: "Bhojpur", mainPincode: '802301', category: "Municipal Corp." },
  { city: "Begusarai", district: "Begusarai", mainPincode: '851101', category: "Municipal Corp." },
  { city: "Katihar", district: "Katihar", mainPincode: '854105', category: "Municipal Corp." },
  { city: "Munger", district: "Munger", mainPincode: '811201', category: "Municipal Corp." },
  { city: "Chapra (Saran)", district: "Saran", mainPincode: '841301', category: "Municipal Corp." },
  { city: "Bettiah (West Champaran)", district: "West Champaran", mainPincode: '845438', category: "Municipal Corp." },
  { city: "Motihari (East Champaran)", district: "East Champaran", mainPincode: '845401', category: "Municipal Corp." },
  { city: "Saharsa", district: "Saharsa", mainPincode: '852201', category: "Municipal Corp." },
  { city: "Sasaram (Rohtas)", district: "Rohtas", mainPincode: '821115', category: "Municipal Corp." },
  { city: "Madhubani", district: "Madhubani", mainPincode: '847211', category: "Municipal Corp." },
  { city: "Samastipur", district: "Samastipur", mainPincode: '848101', category: "Municipal Corp." },
  { city: "Sitamarhi", district: "Sitamarhi", mainPincode: '843302', category: "Municipal Corp." },
  { city: "Araria", district: "Araria", mainPincode: '854311', category: "District HQ" },
  { city: "Arwal", district: "Arwal", mainPincode: '804401', category: "District HQ" },
  { city: "Aurangabad", district: "Aurangabad", mainPincode: '824101', category: "District HQ" },
  { city: "Banka", district: "Banka", mainPincode: '813102', category: "District HQ" },
  { city: "Buxar", district: "Buxar", mainPincode: '802101', category: "District HQ" },
  { city: "Gopalganj", district: "Gopalganj", mainPincode: '841428', category: "District HQ" },
  { city: "Hajipur (Vaishali)", district: "Vaishali", mainPincode: '844101', category: "District HQ" },
  { city: "Jamui", district: "Jamui", mainPincode: '811307', category: "District HQ" },
  { city: "Jehanabad", district: "Jehanabad", mainPincode: '804408', category: "District HQ" },
  { city: "Kaimur (Bhabua)", district: "Kaimur", mainPincode: '821101', category: "District HQ" },
  { city: "Khagaria", district: "Khagaria", mainPincode: '851204', category: "District HQ" },
  { city: "Kishanganj", district: "Kishanganj", mainPincode: '855107', category: "District HQ" },
  { city: "Lakhisarai", district: "Lakhisarai", mainPincode: '811311', category: "District HQ" },
  { city: "Madhepura", district: "Madhepura", mainPincode: '852113', category: "District HQ" },
  { city: "Nawada", district: "Nawada", mainPincode: '805110', category: "District HQ" },
  { city: "Sheikhpura", district: "Sheikhpura", mainPincode: '811105', category: "District HQ" },
  { city: "Sheohar", district: "Sheohar", mainPincode: '843329', category: "District HQ" },
  { city: "Siwan", district: "Siwan", mainPincode: '841226', category: "District HQ" },
  { city: "Supaul", district: "Supaul", mainPincode: '852131', category: "District HQ" },
] as const;

BIHAR_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Bihar');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


// Punjab and Jammu & Kashmir directories supplied by the user; PIN codes/categories are retained as supplied.
export const PUNJAB_CITY_DIRECTORY = [
  { city: "Ludhiana", district: "Ludhiana", mainPincode: '141001', category: "Major City / Municipal Corp." },
  { city: "Amritsar", district: "Amritsar", mainPincode: '143001', category: "Major City / Municipal Corp." },
  { city: "Jalandhar", district: "Jalandhar", mainPincode: '144001', category: "Major City / Municipal Corp." },
  { city: "Patiala", district: "Patiala", mainPincode: '147001', category: "Municipal Corp." },
  { city: "Bathinda", district: "Bathinda", mainPincode: '151001', category: "Municipal Corp." },
  { city: "Mohali (SAS Nagar)", district: "SAS Nagar", mainPincode: '160055', category: "Municipal Corp." },
  { city: "Pathankot", district: "Pathankot", mainPincode: '145001', category: "Municipal Corp." },
  { city: "Hoshiarpur", district: "Hoshiarpur", mainPincode: '146001', category: "Municipal Corp." },
  { city: "Batala", district: "Gurdaspur", mainPincode: '143505', category: "Municipal Corp." },
  { city: "Moga", district: "Moga", mainPincode: '142001', category: "Municipal Corp." },
  { city: "Abohar", district: "Fazilka", mainPincode: '152116', category: "Municipal Corp." },
  { city: "Kapurthala", district: "Kapurthala", mainPincode: '144601', category: "Municipal Corp." },
  { city: "Phagwara", district: "Kapurthala", mainPincode: '144401', category: "Municipal Corp." },
  { city: "Barnala", district: "Barnala", mainPincode: '148101', category: "District HQ" },
  { city: "Faridkot", district: "Faridkot", mainPincode: '151203', category: "District HQ" },
  { city: "Fatehgarh Sahib (Sirhind)", district: "Fatehgarh Sahib", mainPincode: '140406', category: "District HQ" },
  { city: "Fazilka", district: "Fazilka", mainPincode: '152123', category: "District HQ" },
  { city: "Firozpur", district: "Firozpur", mainPincode: '152002', category: "District HQ" },
  { city: "Gurdaspur", district: "Gurdaspur", mainPincode: '143521', category: "District HQ" },
  { city: "Malerkotla", district: "Malerkotla", mainPincode: '148023', category: "District HQ" },
  { city: "Mansa", district: "Mansa", mainPincode: '151505', category: "District HQ" },
  { city: "Muktsar (Sri Muktsar Sahib)", district: "Sri Muktsar Sahib", mainPincode: '152026', category: "District HQ" },
  { city: "Rupnagar (Ropar)", district: "Rupnagar", mainPincode: '140001', category: "District HQ" },
  { city: "Sangrur", district: "Sangrur", mainPincode: '148001', category: "District HQ" },
  { city: "SBS Nagar (Nawanshahr)", district: "Shaheed Bhagat Singh Nagar", mainPincode: '144514', category: "District HQ" },
  { city: "Tarn Taran", district: "Tarn Taran", mainPincode: '143401', category: "District HQ" },
];
export const JAMMU_KASHMIR_CITY_DIRECTORY = [
  { city: "Srinagar", district: "Srinagar", mainPincode: '190001', category: "Summer Capital / Municipal Corp." },
  { city: "Jammu", district: "Jammu", mainPincode: '180001', category: "Winter Capital / Municipal Corp." },
  { city: "Anantnag", district: "Anantnag", mainPincode: '192101', category: "District HQ / Major Town" },
  { city: "Baramulla", district: "Baramulla", mainPincode: '193101', category: "District HQ / Major Town" },
  { city: "Udhampur", district: "Udhampur", mainPincode: '182101', category: "District HQ / Major Town" },
  { city: "Kathua", district: "Kathua", mainPincode: '184101', category: "District HQ / Major Town" },
  { city: "Budgam", district: "Budgam", mainPincode: '191111', category: "District HQ" },
  { city: "Bandipora", district: "Bandipora", mainPincode: '193502', category: "District HQ" },
  { city: "Doda", district: "Doda", mainPincode: '182202', category: "District HQ" },
  { city: "Ganderbal", district: "Ganderbal", mainPincode: '191201', category: "District HQ" },
  { city: "Kishtwar", district: "Kishtwar", mainPincode: '182204', category: "District HQ" },
  { city: "Kulgam", district: "Kulgam", mainPincode: '192231', category: "District HQ" },
  { city: "Kupwara", district: "Kupwara", mainPincode: '193222', category: "District HQ" },
  { city: "Poonch", district: "Poonch", mainPincode: '185101', category: "District HQ" },
  { city: "Pulwama", district: "Pulwama", mainPincode: '192301', category: "District HQ" },
  { city: "Rajouri", district: "Rajouri", mainPincode: '185131', category: "District HQ" },
  { city: "Ramban", district: "Ramban", mainPincode: '182144', category: "District HQ" },
  { city: "Reasi", district: "Reasi", mainPincode: '182311', category: "District HQ" },
  { city: "Samba", district: "Samba", mainPincode: '184121', category: "District HQ" },
  { city: "Shopian", district: "Shopian", mainPincode: '192303', category: "District HQ" },
];

[PUNJAB_CITY_DIRECTORY, JAMMU_KASHMIR_CITY_DIRECTORY].forEach((directory, index) => {
  const state = index === 0 ? 'Punjab' : 'Jammu & Kashmir';
  directory.forEach((entry) => {
    const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === state);
    if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
  });
});


// Himachal Pradesh city and district directory supplied by the user; PIN codes and category labels are retained as supplied.
export const HIMACHAL_PRADESH_CITY_DIRECTORY = [
  { city: "Shimla", district: "Shimla", mainPincode: '171001', category: "Capital / Municipal Corp." },
  { city: "Dharamshala (Kangra)", district: "Kangra", mainPincode: '176215', category: "Winter Capital / Municipal Corp." },
  { city: "Mandi", district: "Mandi", mainPincode: '175001', category: "Municipal Corp." },
  { city: "Solan", district: "Solan", mainPincode: '173212', category: "Municipal Corp." },
  { city: "Palampur", district: "Kangra", mainPincode: '176061', category: "Municipal Corp." },
  { city: "Bilaspur", district: "Bilaspur", mainPincode: '174001', category: "District HQ" },
  { city: "Chamba", district: "Chamba", mainPincode: '176310', category: "District HQ" },
  { city: "Hamirpur", district: "Hamirpur", mainPincode: '177001', category: "District HQ" },
  { city: "Keylong (Lahaul & Spiti)", district: "Lahaul & Spiti", mainPincode: '175132', category: "District HQ" },
  { city: "Kullu", district: "Kullu", mainPincode: '175101', category: "District HQ" },
  { city: "Nahan (Sirmaur)", district: "Sirmaur", mainPincode: '173001', category: "District HQ" },
  { city: "Reckong Peo (Kinnaur)", district: "Kinnaur", mainPincode: '172107', category: "District HQ" },
  { city: "Una", district: "Una", mainPincode: '174303', category: "District HQ" },
] as const;

HIMACHAL_PRADESH_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Himachal Pradesh');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


// West Bengal city and district directory supplied by the user; PIN codes and category labels are retained as supplied.
export const WEST_BENGAL_CITY_DIRECTORY = [
  { city: 'Kolkata', district: 'Kolkata', mainPincode: '700001', category: 'Capital / Municipal Corp.' },
  { city: 'Howrah', district: 'Howrah', mainPincode: '711101', category: 'Major City / District HQ' },
  { city: 'Asansol (Paschim Bardhaman)', district: 'Paschim Bardhaman', mainPincode: '713301', category: 'Major City / District HQ' },
  { city: 'Durgapur (Paschim Bardhaman)', district: 'Paschim Bardhaman', mainPincode: '713201', category: 'Major City / Industrial' },
  { city: 'Siliguri (Darjeeling / Jalpaiguri)', district: 'Darjeeling / Jalpaiguri', mainPincode: '734001', category: 'Major City / North Bengal' },
  { city: 'Bardhaman (Purba Bardhaman)', district: 'Purba Bardhaman', mainPincode: '713101', category: 'District HQ' },
  { city: 'Bidhannagar (Salt Lake)', district: 'North 24 Parganas', mainPincode: '700064', category: 'Municipal Corp.' },
  { city: 'Barasat (North 24 Parganas)', district: 'North 24 Parganas', mainPincode: '743201', category: 'District HQ' },
  { city: 'Alipore (South 24 Parganas)', district: 'South 24 Parganas', mainPincode: '700027', category: 'District HQ' },
  { city: 'Chinsurah / Hooghly', district: 'Hooghly', mainPincode: '712101', category: 'District HQ' },
  { city: 'Krishnanagar (Nadia)', district: 'Nadia', mainPincode: '741101', category: 'District HQ' },
  { city: 'Baharampur / Berhampore (Murshidabad)', district: 'Murshidabad', mainPincode: '742101', category: 'District HQ' },
  { city: 'English Bazar / Malda', district: 'Malda', mainPincode: '732101', category: 'District HQ' },
  { city: 'Raiganj (Uttar Dinajpur)', district: 'Uttar Dinajpur', mainPincode: '733134', category: 'District HQ' },
  { city: 'Balurghat (Dakshin Dinajpur)', district: 'Dakshin Dinajpur', mainPincode: '733101', category: 'District HQ' },
  { city: 'Jalpaiguri', district: 'Jalpaiguri', mainPincode: '735101', category: 'District HQ' },
  { city: 'Darjeeling', district: 'Darjeeling', mainPincode: '734101', category: 'District HQ' },
  { city: 'Kalimpong', district: 'Kalimpong', mainPincode: '734301', category: 'District HQ (verify sub-office)' },
  { city: 'Cooch Behar', district: 'Cooch Behar', mainPincode: '736101', category: 'District HQ' },
  { city: 'Alipurduar', district: 'Alipurduar', mainPincode: '736121', category: 'District HQ' },
  { city: 'Suri (Birbhum)', district: 'Birbhum', mainPincode: '731101', category: 'District HQ (verify sub-office)' },
  { city: 'Bankura', district: 'Bankura', mainPincode: '722101', category: 'District HQ (verify sub-office)' },
  { city: 'Purulia', district: 'Purulia', mainPincode: '723101', category: 'District HQ (verify sub-office)' },
  { city: 'Medinipur / Midnapore (Paschim Medinipur)', district: 'Paschim Medinipur', mainPincode: '721101', category: 'District HQ' },
  { city: 'Tamluk (Purba Medinipur)', district: 'Purba Medinipur', mainPincode: '721636', category: 'District HQ' },
  { city: 'Jhargram', district: 'Jhargram', mainPincode: '721507', category: 'District HQ' },
] as const;

WEST_BENGAL_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'West Bengal');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


export const ODISHA_CITY_DIRECTORY = [
  { city: 'Bhubaneswar', district: 'Khordha', mainPincode: '751001', category: 'Capital / Municipal Corp.' },
  { city: 'Cuttack', district: 'Cuttack', mainPincode: '753001', category: 'Major City / Municipal Corp.' },
  { city: 'Rourkela (Sundargarh)', district: 'Sundargarh', mainPincode: '769001', category: 'Major City / Municipal Corp.' },
  { city: 'Berhampur (Ganjam)', district: 'Ganjam', mainPincode: '760001', category: 'Major City / Municipal Corp.' },
  { city: 'Sambalpur', district: 'Sambalpur', mainPincode: '768001', category: 'Major City / Municipal Corp.' },
  { city: 'Puri', district: 'Puri', mainPincode: '752001', category: 'Municipal Corp.' },
  { city: 'Angul', district: 'Angul', mainPincode: '759122', category: 'District HQ' },
  { city: 'Balangir', district: 'Balangir', mainPincode: '767001', category: 'District HQ' },
  { city: 'Balasore (Baleshwar)', district: 'Balasore', mainPincode: '756001', category: 'District HQ' },
  { city: 'Bargarh', district: 'Bargarh', mainPincode: '768028', category: 'District HQ' },
  { city: 'Bhadrak', district: 'Bhadrak', mainPincode: '756100', category: 'District HQ' },
  { city: 'Boudh', district: 'Boudh', mainPincode: '762014', category: 'District HQ' },
  { city: 'Chhatrapur (Ganjam)', district: 'Ganjam', mainPincode: '761020', category: 'District HQ' },
  { city: 'Deogarh', district: 'Deogarh', mainPincode: '768108', category: 'District HQ' },
  { city: 'Dhenkanal', district: 'Dhenkanal', mainPincode: '759001', category: 'District HQ' },
  { city: 'Jagatsinghpur', district: 'Jagatsinghpur', mainPincode: '754103', category: 'District HQ' },
  { city: 'Jajpur', district: 'Jajpur', mainPincode: '755001', category: 'District HQ' },
  { city: 'Jharsuguda', district: 'Jharsuguda', mainPincode: '768201', category: 'District HQ' },
  { city: 'Bhawanipatna (Kalahandi)', district: 'Kalahandi', mainPincode: '766001', category: 'District HQ' },
  { city: 'Phulbani (Kandhamal)', district: 'Kandhamal', mainPincode: '762001', category: 'District HQ' },
  { city: 'Kendrapara', district: 'Kendrapara', mainPincode: '754211', category: 'District HQ' },
  { city: 'Kendujhar (Keonjhar)', district: 'Kendujhar', mainPincode: '758001', category: 'District HQ' },
  { city: 'Koraput', district: 'Koraput', mainPincode: '764020', category: 'District HQ' },
  { city: 'Malkangiri', district: 'Malkangiri', mainPincode: '764045', category: 'District HQ' },
  { city: 'Baripada (Mayurbhanj)', district: 'Mayurbhanj', mainPincode: '757001', category: 'District HQ' },
  { city: 'Nabarangpur', district: 'Nabarangpur', mainPincode: '764059', category: 'District HQ' },
  { city: 'Nayagarh', district: 'Nayagarh', mainPincode: '752069', category: 'District HQ' },
  { city: 'Nuapada', district: 'Nuapada', mainPincode: '766105', category: 'District HQ' },
  { city: 'Paralakhemundi (Gajapati)', district: 'Gajapati', mainPincode: '761200', category: 'District HQ' },
  { city: 'Rayagada', district: 'Rayagada', mainPincode: '765001', category: 'District HQ' },
  { city: 'Sonepur (Subarnapur)', district: 'Subarnapur', mainPincode: '767017', category: 'District HQ' },
  { city: 'Sundargarh', district: 'Sundargarh', mainPincode: '770001', category: 'District HQ' },
] as const;

ODISHA_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Odisha');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});

// Karnataka city directory supplied by the user; PIN codes and categories are retained as supplied.
export const KARNATAKA_CITY_DIRECTORY = [
  { city: 'Bengaluru', district: 'Bengaluru', mainPincode: '560001', category: 'Capital / Major City' },
  { city: 'Mysuru', district: 'Mysuru', mainPincode: '570001', category: 'Major City' },
  { city: 'Hubballi-Dharwad', district: 'Hubballi-Dharwad', mainPincode: '580020', category: 'Municipal Corp.' },
  { city: 'Mangaluru', district: 'Mangaluru', mainPincode: '575001', category: 'Municipal Corp.' },
  { city: 'Belagavi', district: 'Belagavi', mainPincode: '590001', category: 'Municipal Corp.' },
  { city: 'Kalaburagi', district: 'Kalaburagi', mainPincode: '585101', category: 'Municipal Corp.' },
  { city: 'Ballari', district: 'Ballari', mainPincode: '583101', category: 'Municipal Corp.' },
  { city: 'Davangere', district: 'Davangere', mainPincode: '577001', category: 'Municipal Corp.' },
  { city: 'Shivamogga', district: 'Shivamogga', mainPincode: '577201', category: 'Municipal Corp.' },
  { city: 'Tumakuru', district: 'Tumakuru', mainPincode: '572101', category: 'Municipal Corp.' },
  { city: 'Vijayapura', district: 'Vijayapura', mainPincode: '586101', category: 'Municipal Corp.' },
  { city: 'Udupi', district: 'Udupi', mainPincode: '576101', category: 'District HQ' }
] as const;

KARNATAKA_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Karnataka');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


// Kerala city directory supplied by the user; PIN codes and categories are retained as supplied.
export const KERALA_CITY_DIRECTORY = [
  { city: 'Thiruvananthapuram', district: 'Thiruvananthapuram', mainPincode: '695001', category: 'Capital / Municipal Corp.' },
  { city: 'Kochi', district: 'Kochi', mainPincode: '682001', category: 'Major City / Municipal Corp.' },
  { city: 'Kozhikode', district: 'Kozhikode', mainPincode: '673001', category: 'Major City / Municipal Corp.' },
  { city: 'Thrissur', district: 'Thrissur', mainPincode: '680001', category: 'Municipal Corp.' },
  { city: 'Kollam', district: 'Kollam', mainPincode: '691001', category: 'Municipal Corp.' },
  { city: 'Kannur', district: 'Kannur', mainPincode: '670001', category: 'Municipal Corp.' },
  { city: 'Alappuzha', district: 'Alappuzha', mainPincode: '688001', category: 'District HQ' },
  { city: 'Palakkad', district: 'Palakkad', mainPincode: '678001', category: 'District HQ' },
  { city: 'Kottayam', district: 'Kottayam', mainPincode: '686001', category: 'District HQ' },
  { city: 'Malappuram', district: 'Malappuram', mainPincode: '676505', category: 'District HQ' },
  { city: 'Kasaragod', district: 'Kasaragod', mainPincode: '671121', category: 'District HQ' },
  { city: 'Pathanamthitta', district: 'Pathanamthitta', mainPincode: '689645', category: 'District HQ' }
] as const;

KERALA_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Kerala');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


// Tamil Nadu city directory supplied by the user; PIN codes and categories are retained as supplied.
export const TAMIL_NADU_CITY_DIRECTORY = [
  { city: 'Chennai', district: 'Chennai', mainPincode: '600001', category: 'Capital / Major City' },
  { city: 'Coimbatore', district: 'Coimbatore', mainPincode: '641001', category: 'Major City / Municipal Corp.' },
  { city: 'Madurai', district: 'Madurai', mainPincode: '625001', category: 'Major City / Municipal Corp.' },
  { city: 'Tiruchirappalli', district: 'Tiruchirappalli', mainPincode: '620001', category: 'Municipal Corp.' },
  { city: 'Salem', district: 'Salem', mainPincode: '636001', category: 'Municipal Corp.' },
  { city: 'Tirunelveli', district: 'Tirunelveli', mainPincode: '627001', category: 'Municipal Corp.' },
  { city: 'Tiruppur', district: 'Tiruppur', mainPincode: '641601', category: 'Municipal Corp.' },
  { city: 'Erode', district: 'Erode', mainPincode: '638001', category: 'Municipal Corp.' },
  { city: 'Vellore', district: 'Vellore', mainPincode: '632001', category: 'Municipal Corp.' },
  { city: 'Thoothukudi', district: 'Thoothukudi', mainPincode: '628001', category: 'Municipal Corp.' },
  { city: 'Thanjavur', district: 'Thanjavur', mainPincode: '613001', category: 'Municipal Corp.' },
  { city: 'Hosur', district: 'Hosur', mainPincode: '635109', category: 'Municipal Corp. / Industrial' }
] as const;

TAMIL_NADU_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Tamil Nadu');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


// Telangana city directory supplied by the user; PIN codes and categories are retained as supplied.
export const TELANGANA_CITY_DIRECTORY = [
  { city: 'Hyderabad', district: 'Hyderabad', mainPincode: '500001', category: 'Capital / Major City' },
  { city: 'Secunderabad', district: 'Secunderabad', mainPincode: '500003', category: 'Twin City' },
  { city: 'Warangal', district: 'Warangal', mainPincode: '506002', category: 'Municipal Corp.' },
  { city: 'Nizamabad', district: 'Nizamabad', mainPincode: '503001', category: 'Municipal Corp.' },
  { city: 'Karimnagar', district: 'Karimnagar', mainPincode: '505001', category: 'Municipal Corp.' },
  { city: 'Khammam', district: 'Khammam', mainPincode: '507001', category: 'Municipal Corp.' },
  { city: 'Ramagundam', district: 'Ramagundam', mainPincode: '505208', category: 'Municipal Corp.' },
  { city: 'Mahabubnagar', district: 'Mahabubnagar', mainPincode: '509001', category: 'District HQ' },
  { city: 'Nalgonda', district: 'Nalgonda', mainPincode: '508001', category: 'District HQ' },
  { city: 'Adilabad', district: 'Adilabad', mainPincode: '504001', category: 'District HQ' },
  { city: 'Sangareddy', district: 'Sangareddy', mainPincode: '502001', category: 'District HQ' },
  { city: 'Siddipet', district: 'Siddipet', mainPincode: '502103', category: 'District HQ' }
] as const;

TELANGANA_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Telangana');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});


// Andhra Pradesh city directory supplied by the user; PIN codes and categories are retained as supplied.
export const ANDHRA_PRADESH_CITY_DIRECTORY = [
  { city: 'Amaravati', district: 'Amaravati', mainPincode: '522020', category: 'Capital Region' },
  { city: 'Visakhapatnam', district: 'Visakhapatnam', mainPincode: '530001', category: 'Major City / Municipal Corp.' },
  { city: 'Vijayawada', district: 'Vijayawada', mainPincode: '520001', category: 'Major City / Municipal Corp.' },
  { city: 'Guntur', district: 'Guntur', mainPincode: '522001', category: 'Municipal Corp.' },
  { city: 'Tirupati', district: 'Tirupati', mainPincode: '517501', category: 'Municipal Corp.' },
  { city: 'Kakinada', district: 'Kakinada', mainPincode: '533001', category: 'Municipal Corp.' },
  { city: 'Rajahmundry', district: 'Rajahmundry', mainPincode: '533101', category: 'Municipal Corp.' },
  { city: 'Nellore', district: 'Nellore', mainPincode: '524001', category: 'Municipal Corp.' },
  { city: 'Kurnool', district: 'Kurnool', mainPincode: '518001', category: 'Municipal Corp.' },
  { city: 'Kadapa', district: 'Kadapa', mainPincode: '516001', category: 'Municipal Corp.' },
  { city: 'Anantapur', district: 'Anantapur', mainPincode: '515001', category: 'Municipal Corp.' },
  { city: 'Eluru', district: 'Eluru', mainPincode: '534001', category: 'Municipal Corp.' }
] as const;

ANDHRA_PRADESH_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name?.toLowerCase() === entry.city.toLowerCase() && item?.state === 'Andhra Pradesh');
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});

// Delhi zones and Union Territory directory supplied by the user; PIN codes and categories retained as supplied.
export const DELHI_UT_CITY_DIRECTORY = [
  { city: "New Delhi (Connaught Place / Central)", district: "New Delhi", mainPincode: "110001", category: "Capital / NDMC", state: "Delhi NCR" },
  { city: "Old Delhi (Chandni Chowk / North)", district: "Central Delhi", mainPincode: "110006", category: "Historic / MCD", state: "Delhi NCR" },
  { city: "South Delhi (Saket / Hauz Khas / Nehru Place)", district: "South Delhi", mainPincode: "110017", category: "Major Zone", state: "Delhi NCR" },
  { city: "Dwarka (South West)", district: "South West Delhi", mainPincode: "110075", category: "Sub-city", state: "Delhi NCR" },
  { city: "Rohini (North West)", district: "North West Delhi", mainPincode: "110085", category: "Sub-city", state: "Delhi NCR" },
  { city: "Shahdara / East Delhi", district: "Shahdara", mainPincode: "110032", category: "Major Zone", state: "Delhi NCR" },
  { city: "Janakpuri / West Delhi", district: "West Delhi", mainPincode: "110058", category: "Major Zone", state: "Delhi NCR" },
  { city: "Chandigarh GPO (Sector 17)", district: "Chandigarh", mainPincode: "160017", category: "Capital / Commercial Hub", state: "Chandigarh (UT)" },
  { city: "Sector 1–16 (Capitol / Central)", district: "Chandigarh", mainPincode: "160001", category: "Administrative", state: "Chandigarh (UT)" },
  { city: "Mani Majra", district: "Chandigarh", mainPincode: "160101", category: "Town / Suburb", state: "Chandigarh (UT)" },
  { city: "Industrial Area (Phase 1 & 2)", district: "Chandigarh", mainPincode: "160002", category: "Industrial", state: "Chandigarh (UT)" },
  { city: "Leh", district: "Leh", mainPincode: "194101", category: "Capital / District HQ", state: "Ladakh" },
  { city: "Kargil", district: "Kargil", mainPincode: "194103", category: "District HQ", state: "Ladakh" },
  { city: "Nubra (Diskit)", district: "Leh", mainPincode: "194401", category: "Sub-division HQ", state: "Ladakh" },
  { city: "Zanskar (Padum)", district: "Kargil", mainPincode: "194302", category: "Sub-division HQ", state: "Ladakh" },
  { city: "Puducherry (Pondicherry)", district: "Puducherry", mainPincode: "605001", category: "Capital / HQ", state: "Puducherry (UT)" },
  { city: "Karaikal", district: "Karaikal", mainPincode: "609602", category: "Enclave HQ", state: "Puducherry (UT)" },
  { city: "Mahe", district: "Mahe", mainPincode: "673310", category: "Enclave HQ", state: "Puducherry (UT)" },
  { city: "Yanam", district: "Yanam", mainPincode: "533464", category: "Enclave HQ", state: "Puducherry (UT)" },
  { city: "Villianur / Ozhukarai", district: "Puducherry", mainPincode: "605110", category: "Major Town", state: "Puducherry (UT)" },
  { city: "Sri Vijaya Puram (Port Blair)", district: "South Andaman", mainPincode: "744101", category: "Capital / HQ", state: "Andaman and Nicobar Islands" },
  { city: "Rangat", district: "North & Middle Andaman", mainPincode: "744205", category: "Major Town", state: "Andaman and Nicobar Islands" },
  { city: "Mayabunder", district: "North & Middle Andaman", mainPincode: "744204", category: "District HQ", state: "Andaman and Nicobar Islands" },
  { city: "Diglipur", district: "North & Middle Andaman", mainPincode: "744202", category: "Town", state: "Andaman and Nicobar Islands" },
  { city: "Car Nicobar", district: "Nicobar", mainPincode: "744301", category: "District HQ", state: "Andaman and Nicobar Islands" },
  { city: "Daman", district: "Daman", mainPincode: "396210", category: "HQ / Coastal City", state: "Dadra and Nagar Haveli and Daman and Diu" },
  { city: "Diu", district: "Diu", mainPincode: "362520", category: "HQ / Island Town", state: "Dadra and Nagar Haveli and Daman and Diu" },
  { city: "Silvassa", district: "Dadra & Nagar Haveli", mainPincode: "396230", category: "HQ / Industrial", state: "Dadra and Nagar Haveli and Daman and Diu" },
  { city: "Vapi Border / Naroli", district: "Dadra & Nagar Haveli", mainPincode: "396235", category: "Industrial Belt", state: "Dadra and Nagar Haveli and Daman and Diu" },
  { city: "Kavaratti", district: "Kavaratti", mainPincode: "682555", category: "Capital / HQ", state: "Lakshadweep" },
  { city: "Agatti", district: "Agatti", mainPincode: "682553", category: "Island / Airport", state: "Lakshadweep" },
  { city: "Minicoy", district: "Minicoy", mainPincode: "682559", category: "Major Island", state: "Lakshadweep" },
  { city: "Andrott", district: "Andrott", mainPincode: "682551", category: "Largest Island", state: "Lakshadweep" },
  { city: "Amini", district: "Amini", mainPincode: "682552", category: "Island", state: "Lakshadweep" },
] as const;

DELHI_UT_CITY_DIRECTORY.forEach((entry) => {
  const city = CITIES_DATA.find((item) => item?.name === entry.city && item?.state === entry.state);
  if (city) { city.district = entry.district; city.mainPincode = entry.mainPincode; city.directoryCategory = entry.category; }
});
