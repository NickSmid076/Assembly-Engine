/** Scripts for the "agent at work" replay. All names and figures are fictional. */
export type AgentNode = {
  sys: string;
  label: string;
  time?: string;
  flag?: string;
};
export type AgentScene = {
  tab: string;
  ask: string;
  doc: string;
  fields: [string, string, string];
  draft: string;
  go: string;
  ok: string;
  sent: string;
  nodes: AgentNode[];
};
const n = (
  sys: string,
  label: string,
  time?: string,
  flag?: string,
): AgentNode => ({ sys, label, time, flag });

export const HOME_SCENES: AgentScene[] = [
  {
    tab: "Chase missing documents",
    ask: "“Chase the missing onboarding documents for me.”",
    doc: "Client file 0412",
    fields: [
      "ID copy: received",
      "Signed contract: missing",
      "Bank details: received",
    ],
    draft: "“Dear Ms Jansen, we are still missing your signed contract.”",
    go: "Approve and send",
    ok: "Approved and sent",
    sent: "sent",
    nodes: [
      n("Outlook", "Read the inbox", "3 s"),
      n("CRM", "Check the client file", "2 s"),
      n("AI model, EU", "Find what is missing", "4 s", "1 missing"),
      n("Your tone of voice", "Draft a reminder", "2 s"),
      n("Teams", "Ask Marit to approve"),
      n("Email", "Client gets the reminder"),
    ],
  },
  {
    tab: "Process invoices",
    ask: "“Process this week’s purchase invoices.”",
    doc: "Invoice 2026-1184",
    fields: [
      "Supplier: Veldkamp BV",
      "Ledger: unsure, 4400 or 4410",
      "Amount: €1,284.50",
    ],
    draft: "38 invoices coded. 2 need a second look before booking.",
    go: "Approve bookings",
    ok: "Approved and booked",
    sent: "booked",
    nodes: [
      n("Outlook", "Collect the invoices", "4 s"),
      n("Finance system", "Look up supplier and ledger", "2 s"),
      n("AI model, EU", "Read and code each invoice", "9 s", "2 unsure"),
      n("Booking proposal", "Prepare the entries", "3 s"),
      n("Teams", "Ask Marit about the unsure ones"),
      n("Finance system", "Entries booked"),
    ],
  },
  {
    tab: "Answer from your own files",
    ask: "“What is our notice period for supplier contracts?”",
    doc: "Supplier handbook, page 14",
    fields: [
      "Notice period: 3 months",
      "Older version found: 2 months",
      "Clause: 8.2",
    ],
    draft:
      "Three months, in writing. Source: Supplier handbook, clause 8.2. An older version says two.",
    go: "Mark as correct",
    ok: "Confirmed and saved",
    sent: "saved",
    nodes: [
      n("Teams", "Receive the question", "1 s"),
      n("SharePoint", "Search your own documents", "2 s"),
      n("AI model, EU", "Read the relevant pages", "3 s", "1 conflict"),
      n("Answer", "Write it with sources", "2 s"),
      n("Teams", "Ask Marit which version holds"),
      n("Knowledge base", "Answer kept for next time"),
    ],
  },
  {
    tab: "Check a report before review",
    ask: "“Check the quarterly report before I review it.”",
    doc: "Q4 report, draft 2",
    fields: [
      "Revenue: matches the books",
      "Headcount: differs by 3",
      "Note 7: source missing",
    ],
    draft: "2 differences and 1 missing source, listed for the reviewer.",
    go: "Send to reviewer",
    ok: "Sent to the reviewer",
    sent: "ready to review",
    nodes: [
      n("SharePoint", "Read the draft report", "5 s"),
      n("Finance system", "Pull the figures", "2 s"),
      n("AI model, EU", "Compare text and numbers", "8 s", "2 differences"),
      n("Review file", "List the open points", "3 s"),
      n("Teams", "Ask Marit to check the list"),
      n("Reviewer", "Gets a prepared file"),
    ],
  },
];

export const ACCOUNTING_SCENES: AgentScene[] = [
  {
    tab: "Chase missing documents",
    ask: "“Chase the missing year-end documents for me.”",
    doc: "Client file 0412, tax return",
    fields: [
      "Annual statement: received",
      "Q4 bank statement: missing",
      "Payslips: received",
    ],
    draft: "“Beste mevrouw Jansen, wij missen nog het bankafschrift van Q4.”",
    go: "Approve and send",
    ok: "Approved and sent",
    sent: "sent",
    nodes: [
      n("Outlook", "Read the inbox", "3 s"),
      n("Exact Online", "Check the client file", "2 s"),
      n("AI model, EU", "Find what is missing", "4 s", "1 missing"),
      n("Your tone of voice", "Draft a reminder", "2 s"),
      n("Teams", "Ask Marit to approve"),
      n("Email", "Client gets the reminder"),
    ],
  },
  {
    tab: "Check the annual accounts",
    ask: "“Check the Jansen annual accounts before the review.”",
    doc: "Annual accounts 2026, draft",
    fields: [
      "Revenue: matches the ledger",
      "Provisions: differ by €4,200",
      "Loan agreement: missing",
    ],
    draft:
      "2 differences with the ledger and 1 missing document, listed for the accountant.",
    go: "Send to the accountant",
    ok: "Sent for review",
    sent: "ready to review",
    nodes: [
      n("SharePoint", "Read the draft accounts", "5 s"),
      n("Exact Online", "Pull the trial balance", "2 s"),
      n("AI model, EU", "Compare figures and notes", "8 s", "2 differences"),
      n("Review file", "List open points and missing documents", "3 s"),
      n("Teams", "Ask Marit to check the list"),
      n("Accountant", "Reviews a prepared file"),
    ],
  },
  {
    tab: "Process invoices",
    ask: "“Process this week’s purchase invoices for client 0388.”",
    doc: "Invoice 2026-1184",
    fields: [
      "Supplier: Veldkamp BV",
      "Ledger: unsure, 4400 or 4410",
      "VAT: 21%, €222.93",
    ],
    draft: "38 invoices coded. 2 need a second look before booking.",
    go: "Approve bookings",
    ok: "Approved and booked",
    sent: "booked",
    nodes: [
      n("Outlook", "Collect the invoices", "4 s"),
      n("Exact Online", "Look up supplier and ledger", "2 s"),
      n("AI model, EU", "Read and code each invoice", "9 s", "2 unsure"),
      n("Booking proposal", "Prepare the entries", "3 s"),
      n("Teams", "Ask Marit about the unsure ones"),
      n("Exact Online", "Entries booked"),
    ],
  },
  {
    tab: "Sort the shared inbox",
    ask: "“Sort what came into the shared inbox overnight.”",
    doc: "Scan_0031.pdf",
    fields: [
      "Type: payslip, December",
      "Client: unclear, 0412 or 0421",
      "Period: 2026-12",
    ],
    draft: "14 attachments filed. 1 could belong to two clients.",
    go: "Confirm client 0412",
    ok: "Confirmed and filed",
    sent: "filed",
    nodes: [
      n("Outlook", "Open new mail", "2 s"),
      n("SharePoint", "Look up client folders", "1 s"),
      n("AI model, EU", "Recognise each document", "5 s", "1 unclear"),
      n("File plan", "Name and sort the files", "2 s"),
      n("Teams", "Ask Marit about the unclear one"),
      n("SharePoint", "Filed with the right client"),
    ],
  },
];

export const PROFESSIONAL_SCENES: AgentScene[] = [
  {
    tab: "Answer a security questionnaire",
    ask: "“Fill in the security questionnaire from Noordkade.”",
    doc: "Questionnaire, 42 questions",
    fields: [
      "Access control: answered",
      "Backup test: evidence is too old",
      "Data location: answered",
    ],
    draft: "41 answers drafted, each with its source. 1 needs newer evidence.",
    go: "Send to the security lead",
    ok: "Sent for review",
    sent: "ready to review",
    nodes: [
      n("Outlook", "Open the questionnaire", "2 s"),
      n("SharePoint", "Find your policies and evidence", "4 s"),
      n("AI model, EU", "Match each question to a source", "9 s", "1 outdated"),
      n("Answer", "Draft the answers with sources", "5 s"),
      n("Teams", "Ask Marit to check the list"),
      n("Security lead", "Reviews a prepared file"),
    ],
  },
  {
    tab: "Prepare the project invoices",
    ask: "“Prepare the December invoices from the timesheets.”",
    doc: "Project 2210, December",
    fields: [
      "Hours booked: 312",
      "Project code: unsure, 2201 or 2210",
      "Budget used: 78%",
    ],
    draft: "14 invoice proposals ready. 6 hours sit on an unclear project code.",
    go: "Approve proposals",
    ok: "Approved for invoicing",
    sent: "ready to send",
    nodes: [
      n("Project system", "Collect the timesheets", "3 s"),
      n("CRM", "Look up rates and agreements", "2 s"),
      n("AI model, EU", "Compare hours with the agreement", "6 s", "6 hours unclear"),
      n("Invoice proposal", "Prepare one per project", "3 s"),
      n("Teams", "Ask Marit about the unclear hours"),
      n("Finance system", "Proposals ready to send"),
    ],
  },
  {
    tab: "Reuse earlier proposals",
    ask: "“Find what we wrote before about warehouse audits.”",
    doc: "Proposal 2025-071",
    fields: [
      "Approach: four phases",
      "Rates: from the old price list",
      "Team: two consultants",
    ],
    draft: "Three earlier proposals fit. The rates in one of them are outdated.",
    go: "Use as a starting point",
    ok: "Saved as a draft",
    sent: "saved",
    nodes: [
      n("Teams", "Receive the question", "1 s"),
      n("SharePoint", "Search your own proposals", "3 s"),
      n("AI model, EU", "Read the relevant pages", "5 s", "old rates"),
      n("Answer", "Summarise with sources", "2 s"),
      n("Teams", "Ask Marit which one to use"),
      n("SharePoint", "Draft saved in the project folder"),
    ],
  },
  {
    tab: "Onboard a freelancer",
    ask: "“Is everything in for the freelancer who starts Monday?”",
    doc: "Onboarding file, D. Smit",
    fields: [
      "Contract: signed",
      "Confidentiality agreement: missing",
      "Start date: Monday",
    ],
    draft: "“Hi Daan, could you sign the confidentiality agreement before Monday?”",
    go: "Approve and send",
    ok: "Approved and sent",
    sent: "sent",
    nodes: [
      n("Outlook", "Read the latest mail", "2 s"),
      n("SharePoint", "Check the onboarding file", "2 s"),
      n("AI model, EU", "Find what is missing", "3 s", "1 missing"),
      n("Your tone of voice", "Draft a reminder", "2 s"),
      n("Teams", "Ask Marit to approve"),
      n("Email", "Freelancer gets the reminder"),
    ],
  },
];

export const LEGAL_SCENES: AgentScene[] = [
  {
    tab: "Complete a deed file",
    ask: "“Is the file for the Linden transfer complete?”",
    doc: "Transfer file 2026-311",
    fields: [
      "Purchase agreement: received",
      "Mortgage instruction: missing",
      "Land registry extract: received",
    ],
    draft: "“Goedemorgen, voor dossier 2026-311 missen wij nog de hypotheekopdracht.”",
    go: "Approve and send",
    ok: "Approved and sent",
    sent: "sent",
    nodes: [
      n("Outlook", "Read the inbox", "3 s"),
      n("Practice system", "Open the file checklist", "2 s"),
      n("AI model, EU", "Find what is missing", "4 s", "1 missing"),
      n("Your tone of voice", "Draft the request", "2 s"),
      n("Teams", "Ask Marit to approve"),
      n("Email", "Bank gets the request"),
    ],
  },
  {
    tab: "Read a contract",
    ask: "“List the key terms of this lease for the review.”",
    doc: "Lease agreement, draft 3",
    fields: [
      "Term: 5 years",
      "Notice: clause 4.2 and annex B differ",
      "Rent: €4,250 a month",
    ],
    draft: "Key terms listed with their clause. The notice period appears twice, differently.",
    go: "Send to the lawyer",
    ok: "Sent for review",
    sent: "ready to review",
    nodes: [
      n("Document system", "Open the draft", "2 s"),
      n("AI model, EU", "Read clauses and annexes", "7 s"),
      n("AI model, EU", "Compare them with each other", "4 s", "1 conflict"),
      n("Review file", "List the terms with their clause", "3 s"),
      n("Teams", "Ask Marit to check the list"),
      n("Lawyer", "Reviews a prepared file"),
    ],
  },
  {
    tab: "Sort new documents",
    ask: "“File what came in for our open matters overnight.”",
    doc: "Scan_0031.pdf",
    fields: [
      "Type: power of attorney",
      "Matter: unclear, 2026-311 or 2026-318",
      "Signed: yes",
    ],
    draft: "11 documents filed. 1 could belong to two matters.",
    go: "Confirm matter 2026-311",
    ok: "Confirmed and filed",
    sent: "filed",
    nodes: [
      n("Outlook", "Open new mail", "2 s"),
      n("Practice system", "Look up the open matters", "1 s"),
      n("AI model, EU", "Recognise each document", "5 s", "1 unclear"),
      n("File plan", "Name and sort the files", "2 s"),
      n("Teams", "Ask Marit about the unclear one"),
      n("Document system", "Filed in the right matter"),
    ],
  },
  {
    tab: "Find your own model clause",
    ask: "“Which non-compete clause do we use at the moment?”",
    doc: "Model clauses, page 6",
    fields: [
      "Current version: March 2026",
      "Older version found: 2022",
      "Used for: employment contracts",
    ],
    draft: "The March 2026 version, page 6. A 2022 version is still in two folders.",
    go: "Mark as correct",
    ok: "Confirmed and saved",
    sent: "saved",
    nodes: [
      n("Teams", "Receive the question", "1 s"),
      n("Document system", "Search your own models", "2 s"),
      n("AI model, EU", "Read the relevant pages", "3 s", "2 versions"),
      n("Answer", "Write it with sources", "2 s"),
      n("Teams", "Ask Marit which version holds"),
      n("Knowledge base", "Answer kept for next time"),
    ],
  },
];
