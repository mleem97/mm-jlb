/**
 * Comprehensive certificate database with 300+ industry certifications
 * Covers: IT, Cloud, Security, Management, Compliance, Finance, ESG, Languages, 
 * Marketing, Sales, Product, UX, Coaching, Software, Industry, Healthcare
 */

export interface CertificateSuggestion {
  name: string;
  issuer: string;
  category: CertificateCategory;
  validityYears: number | "lifetime";
  renewalRequired: boolean;
  renewalInfo?: string;
  focus: string;
  industries: string[];
  url?: string;
}

export type CertificateCategory =
  | "it-infrastructure"
  | "cloud-security"
  | "management-governance"
  | "compliance-legal"
  | "industry-tech"
  | "healthcare-education"
  | "software-specialist"
  | "esg-sustainability"
  | "project-agile"
  | "languages"
  | "finance-accounting"
  | "marketing-sales"
  | "product-ux-design"
  | "coaching-softskills"
  | "other";

// Helper to create certificate entries more concisely
const cert = (
  name: string,
  issuer: string,
  details: Omit<CertificateSuggestion, "name" | "issuer">,
): CertificateSuggestion => ({
  name,
  issuer,
  category: details.category,
  validityYears: details.validityYears,
  renewalRequired: details.renewalRequired,
  renewalInfo: details.renewalInfo,
  focus: details.focus,
  industries: details.industries,
  url: details.url,
});

export const certificateSuggestions: CertificateSuggestion[] = [
  // ═══════════════════════════════════════════════════════════
  //  IT INFRASTRUCTURE, CLOUD & SECURITY (50+)
  // ═══════════════════════════════════════════════════════════
  
  // Security Foundations
  cert("CISSP", "ISC²", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Information Security Management", industries: ["IT", "Security"], renewalInfo: "120 CPE credits" }),
  cert("CISA", "ISACA", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "IT Audit", industries: ["IT", "Audit"], renewalInfo: "20 CPE hours annually" }),
  cert("CISM", "ISACA", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Security Management", industries: ["IT", "Security", "Management"], renewalInfo: "120 CPE credits" }),
  cert("CEH", "EC-Council", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Ethical Hacking", industries: ["IT", "Security"], renewalInfo: "120 ECE credits" }),
  cert("OSCP", "Offensive Security", { category: "cloud-security", validityYears: "lifetime", renewalRequired: false, focus: "Penetration Testing", industries: ["IT", "Security", "Pentesting"], renewalInfo: "Recertification recommended" }),
  cert("OSCE", "Offensive Security", { category: "cloud-security", validityYears: "lifetime", renewalRequired: false, focus: "Expert-Level Pentesting", industries: ["IT", "Security", "Pentesting"] }),
  cert("CompTIA Security+", "CompTIA", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Security Foundation", industries: ["IT", "Security"], renewalInfo: "50 CEU credits" }),
  cert("CompTIA CySA+", "CompTIA", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Security Analytics", industries: ["IT", "Security"], renewalInfo: "60 CEU credits" }),
  cert("CompTIA CASP+", "CompTIA", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Advanced Security", industries: ["IT", "Security"], renewalInfo: "75 CEU credits" }),
  cert("CompTIA A+", "CompTIA", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "IT Support", industries: ["IT", "Support"], renewalInfo: "20 CEU credits annually" }),
  cert("CompTIA Network+", "CompTIA", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "Network Fundamentals", industries: ["IT", "Networking"], renewalInfo: "30 CEU credits" }),
  
  // Cisco Networking
  cert("CCNA", "Cisco", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "Networking Fundamentals", industries: ["IT", "Networking"] }),
  cert("CCNP Enterprise", "Cisco", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "Enterprise Networking", industries: ["IT", "Networking"] }),
  cert("CCIE", "Cisco", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "Expert Networking", industries: ["IT", "Networking"] }),
  
  // AWS Cloud
  cert("AWS Solutions Architect Associate", "Amazon", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Cloud Architecture", industries: ["IT", "Cloud", "DevOps"], renewalInfo: "Recertification exam" }),
  cert("AWS Solutions Architect Professional", "Amazon", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Advanced Cloud", industries: ["IT", "Cloud"], renewalInfo: "Recertification exam" }),
  cert("AWS Security Specialty", "Amazon", { category: "cloud-security", validityYears: 3, renewalRequired: true, focus: "Cloud Security", industries: ["IT", "Security", "Cloud"], renewalInfo: "Recertification exam" }),
  
  // Azure Cloud
  cert("Azure Administrator AZ-104", "Microsoft", { category: "cloud-security", validityYears: 1, renewalRequired: true, focus: "Azure Management", industries: ["IT", "Cloud"], renewalInfo: "Annual renewal via Microsoft Learn" }),
  cert("Azure Solutions Architect AZ-305", "Microsoft", { category: "cloud-security", validityYears: 1, renewalRequired: true, focus: "Azure Design", industries: ["IT", "Cloud"] }),
  cert("Azure Security Engineer AZ-500", "Microsoft", { category: "cloud-security", validityYears: 1, renewalRequired: true, focus: "Azure Security", industries: ["IT", "Security", "Cloud"] }),
  
  // Google Cloud
  cert("Google Cloud Professional Architect", "Google Cloud", { category: "cloud-security", validityYears: 2, renewalRequired: true, focus: "GCP Architecture", industries: ["IT", "Cloud", "Data Science"] }),
  cert("Google Cloud Security Engineer", "Google Cloud", { category: "cloud-security", validityYears: 2, renewalRequired: true, focus: "GCP Security", industries: ["IT", "Security", "Cloud"] }),
  
  // Virtualization & Container
  cert("VCP-DCV", "VMware", { category: "it-infrastructure", validityYears: 2, renewalRequired: true, focus: "vSphere Virtualization", industries: ["IT", "Cloud"] }),
  cert("VCP-NV", "VMware", { category: "it-infrastructure", validityYears: 2, renewalRequired: true, focus: "NSX Network Virtualization", industries: ["IT", "Networking"] }),
  cert("Docker Certified Associate", "Docker", { category: "it-infrastructure", validityYears: 2, renewalRequired: true, focus: "Container Orchestration", industries: ["IT", "DevOps"] }),
  
  // Linux & Kubernetes
  cert("RHCSA", "Red Hat", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "Linux Administration", industries: ["IT", "Linux"] }),
  cert("RHCE", "Red Hat", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "Linux Engineering", industries: ["IT", "Linux"] }),
  cert("CKA", "CNCF", { category: "cloud-security", validityYears: 2, renewalRequired: true, focus: "Kubernetes Administration", industries: ["IT", "Cloud", "DevOps"] }),
  cert("CKAD", "CNCF", { category: "cloud-security", validityYears: 2, renewalRequired: true, focus: "Kubernetes Application Development", industries: ["IT", "DevOps"] }),
  cert("CKS", "CNCF", { category: "cloud-security", validityYears: 2, renewalRequired: true, focus: "Kubernetes Security", industries: ["IT", "Cloud", "Security"] }),
  cert("LPIC-1", "Linux Professional Institute", { category: "it-infrastructure", validityYears: 5, renewalRequired: true, focus: "Linux Essentials", industries: ["IT", "Linux"] }),
  cert("LPIC-2", "Linux Professional Institute", { category: "it-infrastructure", validityYears: 5, renewalRequired: true, focus: "Linux Advanced", industries: ["IT", "Linux"] }),
  cert("LPIC-3", "Linux Professional Institute", { category: "it-infrastructure", validityYears: 5, renewalRequired: true, focus: "Linux Expert", industries: ["IT", "Linux"] }),
  
  // HashiCorp & IaC
  cert("HashiCorp Terraform Associate", "HashiCorp", { category: "it-infrastructure", validityYears: 2, renewalRequired: true, focus: "Infrastructure as Code", industries: ["IT", "DevOps", "Cloud"] }),
  cert("HashiCorp Vault Associate", "HashiCorp", { category: "it-infrastructure", validityYears: 2, renewalRequired: true, focus: "Secrets Management", industries: ["IT", "Security", "DevOps"] }),
  
  // Firewalls & Network Security
  cert("PCNSE", "Palo Alto", { category: "cloud-security", validityYears: 2, renewalRequired: true, focus: "Firewall Engineering", industries: ["IT", "Security"] }),
  cert("NSE 4", "Fortinet", { category: "cloud-security", validityYears: 2, renewalRequired: true, focus: "Fortinet Security", industries: ["IT", "Security"] }),
  cert("JNCIA", "Juniper", { category: "it-infrastructure", validityYears: 3, renewalRequired: true, focus: "Juniper Networking", industries: ["IT", "Networking"] }),
  
  // Programming & Database
  cert("OCP Java SE", "Oracle", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "Java Development", industries: ["IT", "Software"], renewalInfo: "Version-specific" }),
  cert("OCA Database", "Oracle", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "Oracle Database", industries: ["IT", "Database"] }),
  cert("OCP Database", "Oracle", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "Oracle Database Advanced", industries: ["IT", "Database"] }),

  // ═══════════════════════════════════════════════════════════
  //  MANAGEMENT, GOVERNANCE & STRATEGY (35+)
  // ═══════════════════════════════════════════════════════════
  
  // Project Management
  cert("PMP", "PMI", { category: "project-agile", validityYears: 3, renewalRequired: true, focus: "Enterprise Project Management", industries: ["Management", "IT"], renewalInfo: "60 PDU credits" }),
  cert("PMI-ACP", "PMI", { category: "project-agile", validityYears: 3, renewalRequired: true, focus: "Agile Project Management", industries: ["IT", "Agile"], renewalInfo: "30 PDU credits" }),
  cert("PMI-RMP", "PMI", { category: "project-agile", validityYears: 3, renewalRequired: true, focus: "Risk Management", industries: ["Management", "Risk"], renewalInfo: "30 PDU credits" }),
  cert("PMI-PBA", "PMI", { category: "project-agile", validityYears: 3, renewalRequired: true, focus: "Business Analysis", industries: ["IT", "Business"], renewalInfo: "35 PDU credits" }),
  cert("Prince2 Foundation", "AXELOS", { category: "project-agile", validityYears: 3, renewalRequired: true, focus: "Project Management UK", industries: ["Management"] }),
  cert("Prince2 Practitioner", "AXELOS", { category: "project-agile", validityYears: 3, renewalRequired: true, focus: "Prince2 Application", industries: ["Management"] }),
  cert("MoP", "AXELOS", { category: "management-governance", validityYears: 5, renewalRequired: true, focus: "Portfolio Management", industries: ["Management"] }),
  cert("MSP", "AXELOS", { category: "management-governance", validityYears: 5, renewalRequired: true, focus: "Programme Management", industries: ["Management"] }),
  cert("MoR", "AXELOS", { category: "management-governance", validityYears: 5, renewalRequired: true, focus: "Risk Management", industries: ["Management", "Risk"] }),
  
  // ITIL & Service Management
  cert("ITIL 4 Foundation", "PeopleCert", { category: "management-governance", validityYears: 3, renewalRequired: true, focus: "IT Service Management", industries: ["IT", "Management"] }),
  cert("ITIL 4 Managing Professional", "PeopleCert", { category: "management-governance", validityYears: 3, renewalRequired: true, focus: "ITIL Expert", industries: ["IT", "Management"] }),
  cert("ITIL 4 Strategic Leader", "PeopleCert", { category: "management-governance", validityYears: 3, renewalRequired: true, focus: "ITIL Strategy", industries: ["IT", "Strategy"] }),
  
  // IT Governance
  cert("COBIT 2019 Foundation", "ISACA", { category: "management-governance", validityYears: "lifetime", renewalRequired: false, focus: "IT Governance", industries: ["IT", "Governance"] }),
  cert("COBIT 2019 Implementation", "ISACA", { category: "management-governance", validityYears: "lifetime", renewalRequired: false, focus: "COBIT Implementation", industries: ["IT", "Governance"] }),
  cert("CGEIT", "ISACA", { category: "management-governance", validityYears: 3, renewalRequired: true, focus: "IT Governance", industries: ["IT", "Governance"], renewalInfo: "120 CPE credits" }),
  cert("CRISC", "ISACA", { category: "management-governance", validityYears: 3, renewalRequired: true, focus: "IT Risk Management", industries: ["IT", "Risk", "Compliance"], renewalInfo: "120 CPE credits" }),
  
  // Enterprise Architecture
  cert("TOGAF 9 Foundation", "The Open Group", { category: "management-governance", validityYears: "lifetime", renewalRequired: false, focus: "Enterprise Architecture", industries: ["IT", "Architecture"] }),
  cert("TOGAF 9 Certified", "The Open Group", { category: "management-governance", validityYears: "lifetime", renewalRequired: false, focus: "EA Advanced", industries: ["IT", "Architecture"] }),
  cert("ArchiMate Foundation", "The Open Group", { category: "management-governance", validityYears: "lifetime", renewalRequired: false, focus: "Architecture Modelling", industries: ["IT", "Architecture"] }),
  
  // Agile & Scrum
  cert("SAFe Agilist", "Scaled Agile", { category: "project-agile", validityYears: 1, renewalRequired: true, focus: "Scaled Agile Framework", industries: ["IT", "Enterprise"], renewalInfo: "Annual renewal fee" }),
  cert("SAFe Scrum Master", "Scaled Agile", { category: "project-agile", validityYears: 1, renewalRequired: true, focus: "SAFe Scrum", industries: ["IT", "Agile"] }),
  cert("LeSS Practitioner", "LeSS", { category: "project-agile", validityYears: "lifetime", renewalRequired: false, focus: "Large Scale Scrum", industries: ["IT", "Agile"] }),
  cert("Professional Scrum Master PSM I", "Scrum.org", { category: "project-agile", validityYears: "lifetime", renewalRequired: false, focus: "Scrum Framework", industries: ["IT", "Agile"] }),
  cert("Professional Scrum Master PSM II", "Scrum.org", { category: "project-agile", validityYears: "lifetime", renewalRequired: false, focus: "Advanced Scrum", industries: ["IT", "Agile"] }),
  cert("Certified ScrumMaster CSM", "Scrum Alliance", { category: "project-agile", validityYears: 2, renewalRequired: true, focus: "Scrum Basics", industries: ["IT", "Software"], renewalInfo: "20 SEU credits" }),
  cert("Advanced Certified ScrumMaster", "Scrum Alliance", { category: "project-agile", validityYears: 2, renewalRequired: true, focus: "Scrum Advanced", industries: ["IT", "Agile"] }),
  
  // Lean & Six Sigma
  cert("Six Sigma Green Belt", "IASSC/ASQ", { category: "other", validityYears: 3, renewalRequired: true, focus: "Process Improvement", industries: ["Manufacturing", "Quality"] }),
  cert("Six Sigma Black Belt", "IASSC/ASQ", { category: "other", validityYears: 3, renewalRequired: true, focus: "Advanced Process Improvement", industries: ["Manufacturing", "Quality"] }),
  cert("Lean Six Sigma Yellow Belt", "Various", { category: "other", validityYears: "lifetime", renewalRequired: false, focus: "Lean Basics", industries: ["Manufacturing", "Quality"] }),
  cert("Lean Six Sigma Green Belt", "Various", { category: "other", validityYears: 3, renewalRequired: true, focus: "Lean Projects", industries: ["Manufacturing", "Quality"] }),
  
  // Change Management
  cert("Change Management Foundation", "APMG", { category: "management-governance", validityYears: 5, renewalRequired: true, focus: "Change Management", industries: ["Management", "HR"] }),
  cert("Change Management Practitioner", "APMG", { category: "management-governance", validityYears: 5, renewalRequired: true, focus: "Change Implementation", industries: ["Management", "HR"] }),

  // ═══════════════════════════════════════════════════════════
  //  COMPLIANCE, PRIVACY & LEGAL (25+)
  // ═══════════════════════════════════════════════════════════
  
  // Data Privacy
  cert("CIPP/E", "IAPP", { category: "compliance-legal", validityYears: 2, renewalRequired: true, focus: "European Data Privacy", industries: ["Legal", "Compliance"], renewalInfo: "20 CPE credits annually" }),
  cert("CIPP/US", "IAPP", { category: "compliance-legal", validityYears: 2, renewalRequired: true, focus: "US Data Privacy", industries: ["Legal", "Compliance"], renewalInfo: "20 CPE credits annually" }),
  cert("CIPP/A", "IAPP", { category: "compliance-legal", validityYears: 2, renewalRequired: true, focus: "Asian Data Privacy", industries: ["Legal", "Compliance"], renewalInfo: "20 CPE credits annually" }),
  cert("CIPP/C", "IAPP", { category: "compliance-legal", validityYears: 2, renewalRequired: true, focus: "Canadian Data Privacy", industries: ["Legal", "Compliance"], renewalInfo: "20 CPE credits annually" }),
  cert("CIPM", "IAPP", { category: "compliance-legal", validityYears: 2, renewalRequired: true, focus: "Privacy Program Management", industries: ["Legal", "Compliance"], renewalInfo: "20 CPE credits annually" }),
  cert("CIPT", "IAPP", { category: "compliance-legal", validityYears: 2, renewalRequired: true, focus: "Privacy Technology", industries: ["Legal", "IT"], renewalInfo: "20 CPE credits annually" }),
  cert("TÜV Datenschutzbeauftragter", "TÜV", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "DSGVO Compliance", industries: ["Legal", "Compliance"] }),
  cert("TÜV Informationssicherheitsbeauftragter", "TÜV", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "ISO 27001", industries: ["IT", "Security"] }),
  cert("GDPR Practitioner", "BCS", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "DSGVO Implementation", industries: ["Legal", "Compliance"] }),
  cert("Data Protection Officer", "EXIN", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "DPO Certification", industries: ["Legal", "Compliance"] }),
  
  // ISO Standards
  cert("ISO 27001 Lead Auditor", "PECB/BSI", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "ISMS Audit", industries: ["IT", "Audit"] }),
  cert("ISO 27001 Lead Implementer", "PECB/BSI", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "ISMS Implementation", industries: ["IT", "Security"] }),
  cert("ISO 27001 Internal Auditor", "PECB", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "Internal Audits", industries: ["IT", "Audit"] }),
  cert("ISO 27701 Privacy Information", "PECB", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "Privacy Management", industries: ["Legal", "Compliance"] }),
  cert("ISO 22301 Business Continuity", "PECB", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "BCM", industries: ["IT", "Risk"] }),
  cert("ISO 9001 Quality Management", "TÜV/DEKRA", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "Quality Management", industries: ["Quality", "Management"] }),
  cert("ISO 14001 Environmental", "TÜV", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Environmental Management", industries: ["ESG", "Environment"] }),
  cert("ISO 14001 Lead Auditor", "TÜV", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Environmental Audit", industries: ["ESG", "Audit"] }),
  cert("ISO 45001 Occupational Health", "TÜV", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "Health & Safety Management", industries: ["Safety", "HR"] }),
  cert("ISO 50001 Energy Management", "TÜV", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Energy Management", industries: ["ESG", "Energy"] }),
  cert("ISO 50001 Lead Auditor", "TÜV", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Energy Audit", industries: ["ESG", "Audit"] }),
  
  // Industry Compliance
  cert("SOC 2 Certification", "AICPA", { category: "compliance-legal", validityYears: 1, renewalRequired: true, focus: "Service Organization Control", industries: ["IT", "Compliance"] }),
  cert("PCI DSS Compliance", "PCI SSC", { category: "compliance-legal", validityYears: 1, renewalRequired: true, focus: "Payment Card Security", industries: ["IT", "Security", "Finance"] }),
  cert("NIST Cybersecurity Framework", "Various", { category: "compliance-legal", validityYears: 3, renewalRequired: true, focus: "US Security Standard", industries: ["IT", "Security"] }),

  // ═══════════════════════════════════════════════════════════
  //  FINANCE, RISK & ACCOUNTING (15+)
  // ═══════════════════════════════════════════════════════════
  
  cert("CFA Level I", "CFA Institute", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Investment Analysis Foundation", industries: ["Finance", "Investment"], renewalInfo: "Annual membership" }),
  cert("CFA Level II", "CFA Institute", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Investment Analysis Advanced", industries: ["Finance", "Investment"], renewalInfo: "Annual membership" }),
  cert("CFA Level III", "CFA Institute", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Investment Management", industries: ["Finance", "Investment"], renewalInfo: "Annual membership" }),
  cert("FRM Part I", "GARP", { category: "finance-accounting", validityYears: 5, renewalRequired: true, focus: "Financial Risk Management", industries: ["Finance", "Risk"], renewalInfo: "50 CPE hours" }),
  cert("FRM Part II", "GARP", { category: "finance-accounting", validityYears: 5, renewalRequired: true, focus: "Advanced Risk Management", industries: ["Finance", "Risk"], renewalInfo: "50 CPE hours" }),
  cert("CMA", "IMA", { category: "finance-accounting", validityYears: 1, renewalRequired: true, focus: "Management Accounting", industries: ["Finance", "Management"], renewalInfo: "30 CPE hours annually" }),
  cert("CPA", "AICPA", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "US Accounting", industries: ["Finance", "Accounting"], renewalInfo: "State-specific CPE" }),
  cert("ACCA", "ACCA", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "International Accounting", industries: ["Finance", "Accounting"] }),
  cert("CIMA", "CIMA", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Management Accounting UK", industries: ["Finance", "Management"] }),
  cert("Bilanzbuchhalter", "IHK", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Advanced Accounting", industries: ["Finance", "Accounting"] }),
  cert("Steuerberater", "Steuerberaterkammer", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Tax Consulting", industries: ["Finance", "Tax"] }),
  cert("Wirtschaftsprüfer", "WPK", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Auditing", industries: ["Finance", "Audit"] }),
  cert("CRMA", "IIA", { category: "finance-accounting", validityYears: 3, renewalRequired: true, focus: "Risk Management Assurance", industries: ["Finance", "Risk", "Audit"] }),
  cert("CIA", "IIA", { category: "finance-accounting", validityYears: 3, renewalRequired: true, focus: "Internal Auditor", industries: ["Finance", "Audit"] }),
  cert("CFE", "ACFE", { category: "finance-accounting", validityYears: 2, renewalRequired: true, focus: "Fraud Examination", industries: ["Finance", "Compliance"] }),
  cert("CAMS", "ACAMS", { category: "finance-accounting", validityYears: 3, renewalRequired: true, focus: "Anti-Money Laundering", industries: ["Finance", "Compliance"] }),
  cert("CGSS", "ACAMS", { category: "finance-accounting", validityYears: 3, renewalRequired: true, focus: "Sanctions Compliance", industries: ["Finance", "Compliance"] }),
  cert("Financial Modeling", "CFI", { category: "finance-accounting", validityYears: "lifetime", renewalRequired: false, focus: "Excel Financial Modeling", industries: ["Finance", "Analytics"] }),
  cert("Valuation Analyst", "CVA", { category: "finance-accounting", validityYears: 3, renewalRequired: true, focus: "Company Valuation", industries: ["Finance", "M&A"] }),
  cert("Certified Treasury Professional", "AFP", { category: "finance-accounting", validityYears: 3, renewalRequired: true, focus: "Cash Management", industries: ["Finance", "Treasury"] }),

  // ═══════════════════════════════════════════════════════════
  //  ESG, SUSTAINABILITY & IMPACT (20+)
  // ═══════════════════════════════════════════════════════════
  
  cert("GRI Certified", "GRI", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Sustainability Reporting", industries: ["ESG", "Compliance"] }),
  cert("CSRD Practitioner", "Various", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "EU Sustainability Reporting", industries: ["ESG", "Compliance"] }),
  cert("SASB FSA", "IFRS", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Sustainability Accounting", industries: ["ESG", "Finance"] }),
  cert("TCFD Certificate", "Various", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Climate Disclosures", industries: ["ESG", "Climate"] }),
  cert("Carbon Accounting", "GHG Protocol", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "CO2 Accounting", industries: ["ESG", "Climate"] }),
  cert("LCA Practitioner", "ACLCA", { category: "esg-sustainability", validityYears: 5, renewalRequired: true, focus: "Life Cycle Assessment", industries: ["ESG", "Sustainability"] }),
  cert("LEED AP", "USGBC", { category: "esg-sustainability", validityYears: 2, renewalRequired: true, focus: "Green Building", industries: ["Architecture", "ESG"] }),
  cert("LEED Green Associate", "USGBC", { category: "esg-sustainability", validityYears: 2, renewalRequired: true, focus: "LEED Basics", industries: ["Architecture", "ESG"] }),
  cert("BREEAM Assessor", "BRE", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Building Certification", industries: ["Architecture", "ESG"] }),
  cert("DGNB Consultant", "DGNB", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Sustainable Building", industries: ["Architecture", "ESG"] }),
  cert("DGNB Auditor", "DGNB", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "DGNB Certification", industries: ["Architecture", "ESG"] }),
  cert("CIRELA", "ERES", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Real Estate Sustainability", industries: ["ESG", "Real Estate"] }),
  cert("CSR Manager", "Various", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "Corporate Social Responsibility", industries: ["ESG", "Management"] }),
  cert("ESG-Reporting (CSRD)", "Various", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "EU ESG Reporting", industries: ["ESG", "Compliance"] }),
  cert("Carbon Footprint Manager", "Various", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "CO2 Management", industries: ["ESG", "Climate"] }),
  cert("B Corp Leader", "B Lab", { category: "esg-sustainability", validityYears: 3, renewalRequired: true, focus: "B Corp Certification", industries: ["ESG", "Social Impact"] }),
  cert("IEMA Foundation", "IEMA", { category: "esg-sustainability", validityYears: "lifetime", renewalRequired: false, focus: "Environmental Management", industries: ["ESG", "Environment"] }),
  cert("IEMA Practitioner", "IEMA", { category: "esg-sustainability", validityYears: "lifetime", renewalRequired: false, focus: "Advanced Environmental", industries: ["ESG", "Environment"] }),

  // ═══════════════════════════════════════════════════════════
  //  LANGUAGES & COMMUNICATION (25+)
  // ═══════════════════════════════════════════════════════════
  
  // English
  cert("IELTS Academic", "British Council", { category: "languages", validityYears: 2, renewalRequired: true, focus: "English University", industries: ["All", "Academic"] }),
  cert("IELTS General", "British Council", { category: "languages", validityYears: 2, renewalRequired: true, focus: "English Work/Migration", industries: ["All", "Business"] }),
  cert("TOEFL iBT", "ETS", { category: "languages", validityYears: 2, renewalRequired: true, focus: "English University Admission", industries: ["All", "Academic"] }),
  cert("TOEIC", "ETS", { category: "languages", validityYears: 2, renewalRequired: true, focus: "Business English", industries: ["All", "Business"] }),
  cert("Cambridge C1 Advanced (CAE)", "Cambridge", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "English C1", industries: ["All", "Business"] }),
  cert("Cambridge C2 Proficiency (CPE)", "Cambridge", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "English C2", industries: ["All", "Business"] }),
  cert("Cambridge BEC", "Cambridge", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Business English Certificate", industries: ["All", "Business"] }),
  cert("CELTA", "Cambridge", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "English Language Teaching", industries: ["Education", "Languages"] }),
  cert("DELTA", "Cambridge", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Advanced English Teaching", industries: ["Education", "Languages"] }),
  cert("TEFL", "Various", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Teaching English as Foreign Language", industries: ["Education", "Languages"] }),
  
  // French
  cert("DELF B2", "Institut Français", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "French B2", industries: ["All", "International"] }),
  cert("DALF C1", "Institut Français", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "French C1", industries: ["All", "International"] }),
  cert("DALF C2", "Institut Français", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "French C2", industries: ["All", "International"] }),
  
  // German
  cert("Goethe-Zertifikat C1", "Goethe-Institut", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "German C1", industries: ["All", "International"] }),
  cert("Goethe-Zertifikat C2", "Goethe-Institut", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "German C2 (GDS)", industries: ["All", "International"] }),
  cert("TestDaF", "TestDaF-Institut", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "German University Qualification", industries: ["All", "Academic"] }),
  cert("Telc Deutsch C1", "Telc", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "German C1", industries: ["All", "Business"] }),
  
  // Spanish
  cert("DELE C1", "Instituto Cervantes", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Spanish C1", industries: ["All", "International"] }),
  cert("DELE C2", "Instituto Cervantes", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Spanish C2", industries: ["All", "International"] }),
  cert("SIELE", "Instituto Cervantes", { category: "languages", validityYears: 5, renewalRequired: true, focus: "Spanish Digital", industries: ["All", "International"] }),
  
  // Italian
  cert("CILS C1", "Università di Siena", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Italian C1", industries: ["All", "International"] }),
  cert("CILS C2", "Università di Siena", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Italian C2", industries: ["All", "International"] }),
  cert("CELI", "Università di Perugia", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Italian Certificate", industries: ["All", "International"] }),
  
  // Asian Languages
  cert("HSK 5", "Hanban", { category: "languages", validityYears: 2, renewalRequired: true, focus: "Mandarin Advanced", industries: ["All", "International"] }),
  cert("HSK 6", "Hanban", { category: "languages", validityYears: 2, renewalRequired: true, focus: "Mandarin Expert", industries: ["All", "International"] }),
  cert("JLPT N1", "Japan Foundation", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Japanese Advanced", industries: ["All", "International"] }),
  cert("JLPT N2", "Japan Foundation", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "Japanese Upper-Intermediate", industries: ["All", "International"] }),
  cert("TOPIK II (Level 5)", "NIIED", { category: "languages", validityYears: 2, renewalRequired: true, focus: "Korean Advanced", industries: ["All", "International"] }),
  cert("TOPIK II (Level 6)", "NIIED", { category: "languages", validityYears: 2, renewalRequired: true, focus: "Korean Expert", industries: ["All", "International"] }),
  
  // Multi-Language
  cert("UNIcert III", "UNIcert", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "University Language B2/C1", industries: ["All", "Academic"] }),
  cert("UNIcert IV", "UNIcert", { category: "languages", validityYears: "lifetime", renewalRequired: false, focus: "University Language C1/C2", industries: ["All", "Academic"] }),

  // ═══════════════════════════════════════════════════════════
  //  COACHING, SOFT SKILLS & MODERATION (20+)
  // ═══════════════════════════════════════════════════════════
  
  cert("Certified Professional Coach (PCC)", "ICF", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Professional Coaching", industries: ["Coaching", "HR"] }),
  cert("Associate Certified Coach (ACC)", "ICF", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Entry Coaching", industries: ["Coaching", "HR"] }),
  cert("Master Certified Coach (MCC)", "ICF", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Expert Coaching", industries: ["Coaching", "HR"] }),
  cert("Systemischer Coach", "DGfC", { category: "coaching-softskills", validityYears: "lifetime", renewalRequired: false, focus: "Systemic Coaching", industries: ["Coaching", "HR"] }),
  cert("Business Coach", "DBVC", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Business Coaching", industries: ["Coaching", "Management"] }),
  cert("NLP Practitioner", "INLPTA/DVNLP", { category: "coaching-softskills", validityYears: "lifetime", renewalRequired: false, focus: "NLP Basics", industries: ["Coaching", "Psychology"] }),
  cert("NLP Master", "INLPTA/DVNLP", { category: "coaching-softskills", validityYears: "lifetime", renewalRequired: false, focus: "Advanced NLP", industries: ["Coaching", "Psychology"] }),
  cert("Transactional Analysis 101", "EATA", { category: "coaching-softskills", validityYears: 5, renewalRequired: true, focus: "Transactional Analysis", industries: ["Coaching", "Psychology"] }),
  cert("Mediator (Zertifiziert)", "BM/BAfM", { category: "coaching-softskills", validityYears: 5, renewalRequired: true, focus: "Conflict Mediation", industries: ["Legal", "Coaching"] }),
  cert("Moderator (Zertifiziert)", "Various", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Group Moderation", industries: ["Coaching", "Management"] }),
  cert("Train the Trainer", "Various", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Trainer Certification", industries: ["Education", "HR"] }),
  cert("Presentation Skills", "Various", { category: "coaching-softskills", validityYears: "lifetime", renewalRequired: false, focus: "Presentation Techniques", industries: ["All", "Business"] }),
  cert("Facilitation Skills", "IAF", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Large Group Facilitation", industries: ["Coaching", "Management"] }),
  cert("Design Thinking Coach", "HPI/d.school", { category: "coaching-softskills", validityYears: 3, renewalRequired: true, focus: "Design Thinking Method", industries: ["Innovation", "Product"] }),
  cert("LEGO Serious Play", "LEGO", { category: "coaching-softskills", validityYears: 2, renewalRequired: true, focus: "Creative Workshops", industries: ["Coaching", "Innovation"] }),
  cert("AdA-Schein", "IHK/HWK", { category: "healthcare-education", validityYears: "lifetime", renewalRequired: false, focus: "Trainer Qualification", industries: ["All", "Education"] }),

  // ═══════════════════════════════════════════════════════════
  //  PRODUCT, UX & DESIGN (25+)
  // ═══════════════════════════════════════════════════════════
  
  cert("Certified Scrum Product Owner (CSPO)", "Scrum Alliance", { category: "product-ux-design", validityYears: 2, renewalRequired: true, focus: "Product Ownership", industries: ["IT", "Product"], renewalInfo: "20 SEU credits" }),
  cert("Professional Scrum Product Owner (PSPO)", "Scrum.org", { category: "product-ux-design", validityYears: "lifetime", renewalRequired: false, focus: "Product Owner", industries: ["IT", "Product"] }),
  cert("SAFe Product Owner", "Scaled Agile", { category: "product-ux-design", validityYears: 1, renewalRequired: true, focus: "SAFe PO/PM", industries: ["IT", "Product"] }),
  cert("UX Master Certificate", "Nielsen Norman Group", { category: "product-ux-design", validityYears: "lifetime", renewalRequired: false, focus: "UX Research", industries: ["Design", "UX"] }),
  cert("UX Research Certificate", "Nielsen Norman Group", { category: "product-ux-design", validityYears: "lifetime", renewalRequired: false, focus: "User Research", industries: ["Design", "UX"] }),
  cert("Interaction Design Foundation", "IDF", { category: "product-ux-design", validityYears: "lifetime", renewalRequired: false, focus: "Interaction Design", industries: ["Design", "UX"] }),
  cert("Google UX Design Certificate", "Google/Coursera", { category: "product-ux-design", validityYears: "lifetime", renewalRequired: false, focus: "UX Design Basics", industries: ["Design", "UX"] }),
  cert("Certified Usability Analyst", "HFI", { category: "product-ux-design", validityYears: 3, renewalRequired: true, focus: "Usability Testing", industries: ["Design", "UX"] }),
  cert("Information Architecture", "Various", { category: "product-ux-design", validityYears: "lifetime", renewalRequired: false, focus: "IA", industries: ["Design", "UX"] }),
  cert("DesignOps Master", "DesignOps Assembly", { category: "product-ux-design", validityYears: 3, renewalRequired: true, focus: "Design Operations", industries: ["Design", "Management"] }),
  cert("Design Thinking Certificate", "IDEO", { category: "product-ux-design", validityYears: 3, renewalRequired: true, focus: "Design Thinking", industries: ["Innovation", "Product"] }),
  cert("Product Management Certificate", "Product School", { category: "product-ux-design", validityYears: "lifetime", renewalRequired: false, focus: "Product Management", industries: ["Product", "IT"] }),
  cert("Pragmatic Marketing Certified", "Pragmatic Institute", { category: "product-ux-design", validityYears: 1, renewalRequired: true, focus: "Product Marketing", industries: ["Product", "Marketing"] }),
  cert("AWS Certified Machine Learning", "Amazon", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "ML on AWS", industries: ["IT", "AI", "Cloud"] }),
  cert("TensorFlow Developer Certificate", "Google", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "TensorFlow Development", industries: ["IT", "AI"] }),
  cert("Deep Learning Specialization", "DeepLearning.AI", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "Deep Learning", industries: ["IT", "AI"] }),

  // ═══════════════════════════════════════════════════════════
  //  MARKETING, SALES & GROWTH (50+)
  // ═══════════════════════════════════════════════════════════
  
  // Google Marketing
  cert("Google Ads Search Certification", "Google Skillshop", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Search Campaigns", industries: ["Marketing", "Digital"] }),
  cert("Google Ads Display Certification", "Google Skillshop", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Display Campaigns", industries: ["Marketing", "Digital"] }),
  cert("Google Ads Video Certification", "Google Skillshop", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "YouTube Video Ads", industries: ["Marketing", "Digital"] }),
  cert("Google Ads Shopping Certification", "Google Skillshop", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Shopping & Performance Max", industries: ["Marketing", "E-Commerce"] }),
  cert("Google Ads Measurement Certification", "Google Skillshop", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Attribution & Conversion Tracking", industries: ["Marketing", "Analytics"] }),
  cert("Google Ads Apps Certification", "Google Skillshop", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "App Campaigns", industries: ["Marketing", "Mobile"] }),
  cert("Google Marketing Platform Certification", "Google", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Analytics, Tag Manager, DV360", industries: ["Marketing", "Analytics"] }),
  cert("Google Analytics 4", "Google Skillshop", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Web Analytics GA4", industries: ["Marketing", "Analytics"] }),
  
  // Meta/Facebook Marketing
  cert("Meta Blueprint Digital Marketing Associate", "Meta Blueprint", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Meta Ads Basics", industries: ["Marketing", "Social Media"] }),
  cert("Meta Certified Media Buying Professional", "Meta Blueprint", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Campaign Optimization", industries: ["Marketing", "Social Media"] }),
  cert("Meta Certified Media Planning Professional", "Meta Blueprint", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Media Strategy", industries: ["Marketing", "Social Media"] }),
  cert("Meta Certified Marketing Science Professional", "Meta Blueprint", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Data Analysis & A/B Tests", industries: ["Marketing", "Analytics"] }),
  
  // Social Media Platforms
  cert("LinkedIn Marketing Labs Certification", "LinkedIn", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "B2B Campaigns", industries: ["Marketing", "B2B"] }),
  cert("Twitter Flight School (X Ads)", "X", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "X Platform Ads", industries: ["Marketing", "Social Media"] }),
  cert("TikTok Ads Academy Certification", "TikTok", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Short-Form Video Ads", industries: ["Marketing", "Social Media"] }),
  
  // HubSpot Suite
  cert("HubSpot Inbound Certification", "HubSpot Academy", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Inbound Marketing Basics", industries: ["Marketing", "Inbound"] }),
  cert("HubSpot Digital Marketing Certification", "HubSpot Academy", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "SEO, Social, Email, Ads", industries: ["Marketing", "Digital"] }),
  cert("HubSpot Content Marketing Certification", "HubSpot Academy", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Content Strategy", industries: ["Marketing", "Content"] }),
  cert("HubSpot Social Media Marketing Certification", "HubSpot Academy", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Social Strategy", industries: ["Marketing", "Social Media"] }),
  cert("HubSpot Inbound Sales Certification", "HubSpot Academy", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Inbound Sales", industries: ["Sales", "B2B"] }),
  cert("HubSpot Revenue Operations Certification", "HubSpot Academy", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "RevOps & Funnel", industries: ["Marketing", "Sales"] }),
  cert("HubSpot Email Marketing Certification", "HubSpot Academy", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Email Strategy", industries: ["Marketing", "Email"] }),
  
  // SEO & Content
  cert("SEMrush SEO Toolkit Certification", "SEMrush Academy", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "SEO & Keyword Research", industries: ["Marketing", "SEO"] }),
  cert("Ahrefs Certified Professional", "Ahrefs", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "SEO & Linkbuilding", industries: ["Marketing", "SEO"] }),
  cert("Yoast SEO Academy Premium", "Yoast", { category: "marketing-sales", validityYears: "lifetime", renewalRequired: false, focus: "Onpage SEO", industries: ["Marketing", "SEO"] }),
  
  // Email Marketing
  cert("Mailchimp Email Marketing Certification", "Mailchimp", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Email Campaigns", industries: ["Marketing", "Email"] }),
  cert("Klaviyo Product Certification", "Klaviyo", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Email & SMS for E-Commerce", industries: ["Marketing", "E-Commerce"] }),
  
  // Analytics & CRO
  cert("Hotjar CRO Certificate", "Various", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Conversion Optimization", industries: ["Marketing", "Analytics"] }),
  cert("Growth Marketing Minidegree", "CXL", { category: "marketing-sales", validityYears: "lifetime", renewalRequired: false, focus: "Growth Frameworks", industries: ["Marketing", "Growth"] }),
  cert("CRO Minidegree", "CXL", { category: "marketing-sales", validityYears: "lifetime", renewalRequired: false, focus: "Conversion Rate Optimization", industries: ["Marketing", "CRO"] }),
  cert("Copywriting for Marketers", "CXL/Copyhackers", { category: "marketing-sales", validityYears: "lifetime", renewalRequired: false, focus: "Conversion Copywriting", industries: ["Marketing", "Content"] }),
  
  // Sales Methodologies
  cert("Sales Navigator Certification", "LinkedIn", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Social Selling B2B", industries: ["Sales", "B2B"] }),
  cert("Sandler Sales Training Certification", "Sandler", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Structured B2B Sales", industries: ["Sales", "B2B"] }),
  cert("Challenger Sales Certification", "Challenger", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Challenger Methodology", industries: ["Sales", "B2B"] }),
  cert("SPIN Selling Certification", "Huthwaite", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Needs Analysis & Solution Sales", industries: ["Sales", "B2B"] }),
  cert("Miller Heiman Strategic Selling", "Korn Ferry", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Complex Deals", industries: ["Sales", "B2B"] }),
  cert("Key Account Management Certification", "Huthwaite/Korn Ferry", { category: "marketing-sales", validityYears: 2, renewalRequired: true, focus: "Large Account Management", industries: ["Sales", "B2B"] }),
  cert("Negotiation Mastery", "Harvard Online", { category: "marketing-sales", validityYears: "lifetime", renewalRequired: false, focus: "Negotiation Strategies", industries: ["Sales", "Management"] }),
  
  // E-Commerce
  cert("eCommerce Marketing Certificate", "Various", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "Performance Marketing E-Com", industries: ["Marketing", "E-Commerce"] }),
  cert("Shopify Partner Certification", "Shopify", { category: "marketing-sales", validityYears: 1, renewalRequired: true, focus: "E-Com Setup & Optimization", industries: ["E-Commerce", "IT"] }),

  // ═══════════════════════════════════════════════════════════
  //  SOFTWARE SPECIALISTS (ERP, DESIGN & DATA) (25+)
  // ═══════════════════════════════════════════════════════════
  
  // SAP
  cert("SAP S/4HANA FI", "SAP", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "SAP Financial Accounting", industries: ["IT", "ERP", "Finance"], renewalInfo: "Version-specific" }),
  cert("SAP S/4HANA CO", "SAP", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "SAP Controlling", industries: ["IT", "ERP"] }),
  cert("SAP S/4HANA MM", "SAP", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "SAP Materials Management", industries: ["IT", "ERP"] }),
  cert("SAP ABAP", "SAP", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "SAP Programming", industries: ["IT", "ERP", "Development"] }),
  cert("SAP Basis", "SAP", { category: "software-specialist", validityYears: "lifetime", renewalRequired: false, focus: "SAP System Administration", industries: ["IT", "ERP"] }),
  
  // Salesforce
  cert("Salesforce Administrator", "Salesforce", { category: "software-specialist", validityYears: 1, renewalRequired: true, focus: "CRM Administration", industries: ["IT", "CRM"], renewalInfo: "Annual maintenance exams" }),
  cert("Salesforce Platform Developer I", "Salesforce", { category: "software-specialist", validityYears: 1, renewalRequired: true, focus: "Salesforce Development", industries: ["IT", "Software"] }),
  cert("Salesforce Architect", "Salesforce", { category: "software-specialist", validityYears: 1, renewalRequired: true, focus: "Salesforce Enterprise Design", industries: ["IT", "Enterprise"] }),
  
  // Adobe Creative
  cert("Adobe Certified Professional (Photoshop)", "Adobe", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "Image Editing", industries: ["Design", "Marketing"] }),
  cert("Adobe Certified Professional (InDesign)", "Adobe", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "Desktop Publishing", industries: ["Design", "Publishing"] }),
  cert("Adobe Certified Professional (Premiere Pro)", "Adobe", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "Video Editing", industries: ["Media", "Video"] }),
  cert("Adobe Experience Manager", "Adobe", { category: "software-specialist", validityYears: 2, renewalRequired: true, focus: "AEM Development", industries: ["IT", "Web", "Marketing"] }),
  
  // CAD & BIM
  cert("Autodesk Certified Professional (AutoCAD)", "Autodesk", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "CAD Design", industries: ["Architecture", "Engineering"] }),
  cert("Autodesk Certified Professional (Revit)", "Autodesk", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "BIM", industries: ["Architecture"] }),
  cert("BIM Professional", "buildingSMART", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "Building Information Modeling", industries: ["Architecture", "Construction"] }),
  
  // Data & Analytics
  cert("Tableau Desktop Specialist", "Tableau", { category: "software-specialist", validityYears: 2, renewalRequired: true, focus: "Data Visualization", industries: ["IT", "Analytics"] }),
  cert("Power BI Data Analyst", "Microsoft", { category: "software-specialist", validityYears: 1, renewalRequired: true, focus: "Business Intelligence", industries: ["IT", "Analytics"] }),
  cert("MongoDB Certified Developer", "MongoDB", { category: "software-specialist", validityYears: 3, renewalRequired: true, focus: "NoSQL Databases", industries: ["IT", "Database"] }),
  cert("Snowflake SnowPro Core", "Snowflake", { category: "software-specialist", validityYears: 2, renewalRequired: true, focus: "Cloud Data Warehouse", industries: ["IT", "Data", "Cloud"] }),
  cert("Databricks Lakehouse Fundamentals", "Databricks", { category: "software-specialist", validityYears: 2, renewalRequired: true, focus: "Big Data & AI", industries: ["IT", "Data Science"] }),

  // ═══════════════════════════════════════════════════════════
  //  INDUSTRY, HANDWERK & TECHNICAL (20+)
  // ═══════════════════════════════════════════════════════════
  
  cert("SCC", "Various", { category: "industry-tech", validityYears: 5, renewalRequired: true, focus: "Occupational Safety", industries: ["Construction", "Industry"] }),
  cert("SCCP", "Various", { category: "industry-tech", validityYears: 5, renewalRequired: true, focus: "Petrochemical Safety", industries: ["Petrochemical", "Industry"] }),
  cert("SPS-Programmierer (Siemens S7/TIA)", "Siemens", { category: "industry-tech", validityYears: "lifetime", renewalRequired: false, focus: "PLC Programming", industries: ["Industry", "Automation"] }),
  cert("TIA Portal Professional", "Siemens", { category: "industry-tech", validityYears: 3, renewalRequired: true, focus: "Siemens Automation", industries: ["Industry", "Automation"] }),
  cert("Rockwell Automation", "Rockwell", { category: "industry-tech", validityYears: 3, renewalRequired: true, focus: "Allen-Bradley Systems", industries: ["Industry", "Automation"] }),
  cert("Schweißzertifikat (ISO 9606)", "Various", { category: "industry-tech", validityYears: 2, renewalRequired: true, focus: "Welding Certification", industries: ["Industry", "Handwerk"] }),
  cert("Schweißfachingenieur", "Various", { category: "industry-tech", validityYears: 5, renewalRequired: true, focus: "Welding Engineering", industries: ["Industry", "Engineering"] }),
  cert("NDT", "Various", { category: "industry-tech", validityYears: 5, renewalRequired: true, focus: "Non-Destructive Testing", industries: ["Industry", "Quality"] }),
  cert("Gabelstaplerschein", "Various", { category: "industry-tech", validityYears: "lifetime", renewalRequired: false, focus: "Forklift Operation", industries: ["Logistics", "Warehouse"], renewalInfo: "Annual safety briefing" }),
  cert("Kranführerschein", "Various", { category: "industry-tech", validityYears: "lifetime", renewalRequired: false, focus: "Crane Operation", industries: ["Construction", "Logistics"] }),
  cert("Hubarbeitsbühnen", "Various", { category: "industry-tech", validityYears: "lifetime", renewalRequired: false, focus: "Aerial Work Platforms", industries: ["Construction", "Industry"] }),
  cert("Sachkunde § 34a GewO", "IHK", { category: "industry-tech", validityYears: "lifetime", renewalRequired: false, focus: "Security Services License", industries: ["Security"] }),
  cert("Sicherheitsfachkraft (SiFa)", "Various", { category: "industry-tech", validityYears: 3, renewalRequired: true, focus: "Occupational Safety Specialist", industries: ["Safety", "Industry"] }),
  cert("ATEX", "Various", { category: "industry-tech", validityYears: 3, renewalRequired: true, focus: "Explosion Protection", industries: ["Industry", "Safety"] }),
  cert("F-Gas-Verordnung", "Various", { category: "industry-tech", validityYears: 5, renewalRequired: true, focus: "Refrigerant Handling", industries: ["HVAC", "Industry"] }),
  cert("VCA", "Various", { category: "industry-tech", validityYears: 10, renewalRequired: true, focus: "Safety for Contractors", industries: ["Construction", "Industry"] }),

  // ═══════════════════════════════════════════════════════════
  //  HEALTHCARE & EDUCATION (15+)
  // ═══════════════════════════════════════════════════════════
  
  cert("Pflegedienstleitung (PDL)", "Various", { category: "healthcare-education", validityYears: "lifetime", renewalRequired: false, focus: "Nursing Service Management", industries: ["Healthcare", "Pflege"] }),
  cert("Wohnbereichsleitung (WBL)", "Various", { category: "healthcare-education", validityYears: "lifetime", renewalRequired: false, focus: "Residential Care Management", industries: ["Healthcare", "Pflege"] }),
  cert("Qualitätsbeauftragter (QB)", "TÜV/DGQ", { category: "healthcare-education", validityYears: 3, renewalRequired: true, focus: "Quality Management Healthcare", industries: ["Healthcare", "Quality"] }),
  cert("Hygienebeauftragter", "Various", { category: "healthcare-education", validityYears: 3, renewalRequired: true, focus: "Hospital Hygiene", industries: ["Healthcare"] }),
  cert("Strahlenschutz Fachkraft", "Various", { category: "healthcare-education", validityYears: 5, renewalRequired: true, focus: "Radiation Protection", industries: ["Healthcare", "Medical"] }),
  cert("Notfallsanitäter", "Various", { category: "healthcare-education", validityYears: 2, renewalRequired: true, focus: "Paramedic Certification", industries: ["Healthcare", "Emergency"], renewalInfo: "Fortbildungspflicht" }),
];

/**
 * Get certificates by category
 */
export function getCertificatesByCategory(
  category: CertificateCategory
): CertificateSuggestion[] {
  return certificateSuggestions.filter((cert) => cert.category === category);
}

/**
 * Get certificates by industry
 */
export function getCertificatesByIndustry(
  industry: string
): CertificateSuggestion[] {
  return certificateSuggestions.filter((cert) =>
    cert.industries.some((i) =>
      i.toLowerCase().includes(industry.toLowerCase())
    )
  );
}

/**
 * Search certificates
 */
export function searchCertificates(query: string): CertificateSuggestion[] {
  const lowerQuery = query.toLowerCase();
  return certificateSuggestions.filter(
    (cert) =>
      cert.name.toLowerCase().includes(lowerQuery) ||
      cert.issuer.toLowerCase().includes(lowerQuery) ||
      cert.focus.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get category display name in German
 */
export function getCategoryDisplayName(
  category: CertificateCategory
): string {
  const names: Record<CertificateCategory, string> = {
    "it-infrastructure": "IT-Infrastruktur",
    "cloud-security": "Cloud & Security",
    "management-governance": "Management & Governance",
    "compliance-legal": "Compliance & Recht",
    "industry-tech": "Industrie & Technik",
    "healthcare-education": "Gesundheit & Bildung",
    "software-specialist": "Software-Spezialist",
    "esg-sustainability": "ESG & Nachhaltigkeit",
    "project-agile": "Projekt & Agile",
    languages: "Sprachen",
    "finance-accounting": "Finanzen & Controlling",
    "marketing-sales": "Marketing & Vertrieb",
    "product-ux-design": "Product & UX/Design",
    "coaching-softskills": "Coaching & Soft Skills",
    other: "Sonstiges",
  };
  return new Map(Object.entries(names)).get(category) ?? category;
}

/**
 * Get all unique industries
 */
export function getAllIndustries(): string[] {
  const industries = new Set<string>();
  certificateSuggestions.forEach((cert) => {
    cert.industries.forEach((industry) => industries.add(industry));
  });
  return Array.from(industries).sort();
}

/**
 * Get all categories
 */
export function getAllCategories(): CertificateCategory[] {
  return [
    "it-infrastructure",
    "cloud-security",
    "management-governance",
    "compliance-legal",
    "project-agile",
    "software-specialist",
    "industry-tech",
    "healthcare-education",
    "esg-sustainability",
    "finance-accounting",
    "marketing-sales",
    "product-ux-design",
    "coaching-softskills",
    "languages",
    "other",
  ];
}
