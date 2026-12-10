export type DocFormat = 'pdf' | 'excel' | 'word'

export type DocGroup =
  | 'Every shipment'
  | 'Courier authority letters'
  | 'About your goods'
  | 'Customs and country rules'
  | 'Export schemes and duty drawback'

export interface DocumentEntry {
  id: string
  name: string
  /** One short, plain-language line — what the form is for. */
  summary: string
  group: DocGroup
  files: Partial<Record<DocFormat, string>>
  /** Extra search words people might type that aren't in the name or summary. */
  keywords?: string
}

const base = '/documents'

export const DOCUMENT_GROUPS: Array<{ id: DocGroup; title: string }> = [
  { id: 'Every shipment', title: 'Needed for every shipment' },
  { id: 'Courier authority letters', title: 'Courier authority letters' },
  { id: 'About your goods', title: 'Declarations about your goods' },
  { id: 'Customs and country rules', title: 'Customs and country rules' },
  { id: 'Export schemes and duty drawback', title: 'Export schemes and duty drawback' },
]

export const DOCUMENTS: DocumentEntry[] = [
  // Every shipment
  {
    id: 'commercial-invoice',
    name: 'Commercial Invoice',
    summary: "Lists what you're sending and what it's worth.",
    group: 'Every shipment',
    files: { pdf: `${base}/commercial-invoice.pdf`, excel: `${base}/commercial-invoice.xls` },
  },
  {
    id: 'packing-list',
    name: 'Packing List',
    summary: "What's inside each box, with weights and sizes.",
    group: 'Every shipment',
    files: { pdf: `${base}/packing-list.pdf`, excel: `${base}/packing-list.xls` },
  },
  {
    id: 'shippers-letter-instruction',
    name: "Shipper's Letter of Instruction",
    summary: 'Lets us handle the export paperwork for you.',
    group: 'Every shipment',
    files: { pdf: `${base}/shippers-letter-instruction.pdf`, excel: `${base}/shippers-letter-instruction.xls` },
    keywords: 'sli',
  },

  // Courier authority letters
  {
    id: 'dhl-authority-letter',
    name: 'DHL Authority Letter',
    summary: 'Lets DHL clear customs for your shipment.',
    group: 'Courier authority letters',
    files: { pdf: `${base}/dhl-authority-letter.pdf`, word: `${base}/dhl-authority-letter.docx` },
  },
  {
    id: 'dhl-indemnity-letter',
    name: 'DHL Sanctions & Indemnity Letter',
    summary: 'Confirms your DHL shipment follows sanctions rules.',
    group: 'Courier authority letters',
    files: { pdf: `${base}/indemnity-letter-dhl.pdf` },
    keywords: 'export control',
  },
  {
    id: 'fedex-authority-letter',
    name: 'FedEx Authority Letter',
    summary: 'Lets FedEx clear customs, with your KYC details.',
    group: 'Courier authority letters',
    files: {
      pdf: `${base}/fedex-authority-letter.pdf`,
      excel: `${base}/fedex-authority-letter.xlsx`,
    },
  },
  {
    id: 'ups-authority-letter',
    name: 'UPS Authority Letter',
    summary: 'Lets UPS clear your export with Indian customs.',
    group: 'Courier authority letters',
    files: { pdf: `${base}/ups-authority-letter.pdf`, excel: `${base}/ups-authority-letter.xlsx` },
  },
  {
    id: 'awcc-authority-letter',
    name: 'AWCC Authority Letter',
    summary: 'Lets AW Courier & Cargo clear customs and raise e-way bills.',
    group: 'Courier authority letters',
    files: {
      pdf: `${base}/awcc-authority-letter.pdf`,
      excel: `${base}/awcc-authority-letter.xlsx`,
    },
    keywords: 'kyc',
  },

  // About your goods
  {
    id: 'non-dg-declaration',
    name: 'Non-DG Declaration',
    summary: 'Confirms there are no dangerous goods in the shipment.',
    group: 'About your goods',
    files: { pdf: `${base}/non-dg-declaration.pdf`, excel: `${base}/non-dg-declaration.xls` },
    keywords: 'hazardous',
  },
  {
    id: 'negative-declaration',
    name: 'Negative Declaration',
    summary: 'Confirms nothing restricted or prohibited is inside.',
    group: 'About your goods',
    files: { pdf: `${base}/negative-declaration.pdf`, excel: `${base}/negative-declaration.xls` },
  },
  {
    id: 'single-country-declaration',
    name: 'Single Country Declaration',
    summary: 'Confirms all the goods come from one country.',
    group: 'About your goods',
    files: {
      pdf: `${base}/single-country-declaration.pdf`,
      excel: `${base}/single-country-declaration.xls`,
    },
    keywords: 'origin',
  },
  {
    id: 'multiple-country-declaration',
    name: 'Multiple Country Declaration',
    summary: 'For goods that come from more than one country.',
    group: 'About your goods',
    files: {
      pdf: `${base}/multiple-country-declaration.pdf`,
      excel: `${base}/multiple-country-declaration.xls`,
    },
    keywords: 'origin',
  },
  {
    id: 'msds',
    name: 'MSDS',
    summary: 'Safety data sheet for chemicals and hazardous items.',
    group: 'About your goods',
    files: { pdf: `${base}/msds.pdf`, excel: `${base}/msds.xls` },
    keywords: 'material safety data sheet',
  },

  // Customs and country rules
  {
    id: 'export-value-declaration',
    name: 'Export Value Declaration',
    summary: 'States the true value of your goods for customs.',
    group: 'Customs and country rules',
    files: { pdf: `${base}/export-value-declaration.pdf`, excel: `${base}/export-value-declaration.xlsx` },
  },
  {
    id: 'sdf-form',
    name: 'SDF Form',
    summary: "RBI declaration that you'll receive payment for the export.",
    group: 'Customs and country rules',
    files: { pdf: `${base}/sdf-form.pdf`, excel: `${base}/sdf-form.xls` },
    keywords: 'statutory declaration fema',
  },
  {
    id: 'aqis-form',
    name: 'AQIS Form',
    summary: 'Needed for shipments going to Australia.',
    group: 'Customs and country rules',
    files: { pdf: `${base}/aqis-form.pdf`, excel: `${base}/aqis-form.xlsx` },
    keywords: 'quarantine',
  },
  {
    id: 'tsca-certificate',
    name: 'TSCA Certificate',
    summary: 'Needed for chemical shipments to the USA.',
    group: 'Customs and country rules',
    files: { pdf: `${base}/tsca-certificate.pdf`, excel: `${base}/tsca-certificate.xls` },
    keywords: 'america toxic',
  },
  {
    id: 'quota-charge-statement',
    name: 'Quota Charge Statement',
    summary: 'Quota charges for restricted export goods.',
    group: 'Customs and country rules',
    files: {
      pdf: `${base}/quota-charge-statement.pdf`,
      excel: `${base}/quota-charge-statement.xls`,
    },
  },

  // Export schemes and duty drawback
  {
    id: 'gr-waiver-repair-return',
    name: 'GR Waiver (Repair & Return)',
    summary: 'For items sent abroad for repair that will come back.',
    group: 'Export schemes and duty drawback',
    files: {
      pdf: `${base}/gr-waiver-repair-return.pdf`,
      excel: `${base}/gr-waiver-repair-return.xls`,
    },
  },
  {
    id: 'gr-waiver-free-trade-sample',
    name: 'GR Waiver (Free Trade Sample)',
    summary: 'For free samples sent abroad.',
    group: 'Export schemes and duty drawback',
    files: {
      pdf: `${base}/gr-waiver-free-trade-sample.pdf`,
      excel: `${base}/gr-waiver-free-trade-sample.xls`,
    },
  },
  {
    id: 'annexure-c1-eou',
    name: 'Annexure C1 for EOU',
    summary: 'For shipments from Export Oriented Units.',
    group: 'Export schemes and duty drawback',
    files: { pdf: `${base}/annexure-c1-eou.pdf`, excel: `${base}/annexure-c1-eou.xls` },
  },
  {
    id: 'appendix-ii-deec',
    name: 'Appendix II for DEEC',
    summary: 'For exports under the DEEC duty exemption scheme.',
    group: 'Export schemes and duty drawback',
    files: { pdf: `${base}/appendix-ii-deec.pdf`, excel: `${base}/appendix-ii-deec.xls` },
  },
  {
    id: 'annexure-i-drawback',
    name: 'Annexure I for Drawback',
    summary: 'Used to claim duty drawback on your exports.',
    group: 'Export schemes and duty drawback',
    files: { pdf: `${base}/annexure-i-drawback.pdf`, excel: `${base}/annexure-i-drawback.xls` },
  },
  {
    id: 'annexure-ii-drawback',
    name: 'Annexure II for Drawback',
    summary: 'Used to claim duty drawback on your exports.',
    group: 'Export schemes and duty drawback',
    files: { pdf: `${base}/annexure-ii-drawback.pdf`, excel: `${base}/annexure-ii-drawback.xls` },
  },
  {
    id: 'appendix-iii-drawback',
    name: 'Appendix III for Drawback',
    summary: 'Used to claim duty drawback on your exports.',
    group: 'Export schemes and duty drawback',
    files: { pdf: `${base}/appendix-iii-drawback.pdf`, excel: `${base}/appendix-iii-drawback.xls` },
  },
  {
    id: 'appendix-iv-drawback',
    name: 'Appendix IV for Drawback',
    summary: 'Used to claim duty drawback on your exports.',
    group: 'Export schemes and duty drawback',
    files: { pdf: `${base}/appendix-iv-drawback.pdf`, excel: `${base}/appendix-iv-drawback.xls` },
  },
]
