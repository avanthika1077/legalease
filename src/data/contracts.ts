import type { ContractDocument } from '../types/contract';

export const SAMPLE_CONTRACTS: ContractDocument[] = [
  {
    id: 'msa-meridian-2026',
    shortLabel: 'Master Services Agreement',
    title: 'Master Services Agreement — Meridian Digital Systems',
    fileName: 'Meridian_Digital_MSA_v2.4_Redacted.pdf',
    fileSize: '2.4 MB',
    pageCount: 14,
    uploadedAt: 'Today, 09:42 AM',
    parties: {
      you: 'Northstar Advisory Group LLC',
      youRole: 'Service Provider ("Consultant")',
      counterparty: 'Meridian Digital Systems, Inc.',
      counterpartyRole: 'Client ("Company")',
    },
    effectiveDate: 'January 15, 2027',
    termLabel: '12 Months (Auto-Renewing)',
    governingLaw: 'State of Delaware',
    contractValue: '$184,000 / year',
    balanceScore: 72,
    balanceVerdict:
      'Strongly favors Meridian Digital Systems on liability exposure, intellectual property transfer, and termination convenience. Targeted redlines can bring this near balanced.',
    baseGrade: 'C+',
    preamble:
      'This Master Services Agreement (this "Agreement") is entered into as of January 15, 2027 (the "Effective Date"), by and between Meridian Digital Systems, Inc., a Delaware corporation with its principal office at 420 Market Street, Suite 1800, Wilmington, DE 19801 ("Company"), and Northstar Advisory Group LLC, a limited liability company ("Consultant").',
    recitals:
      'WHEREAS, Company desires to engage Consultant to perform specialized product strategy, architecture design, and software advisory services as detailed in mutually executed Statements of Work ("SOWs"); and WHEREAS, Consultant desires to perform such services subject strictly to the terms, conditions, and risk allocations set forth herein. NOW, THEREFORE, in consideration of the mutual covenants herein, the parties agree as follows:',
    clauses: [
      {
        id: 'sec-1',
        sectionNumber: '1.1',
        title: 'Scope of Services & Statements of Work',
        page: 1,
        category: 'Scope',
        risk: 'safe',
        confidence: 'direct_quote',
        confidencePercent: 99,
        sourceQuote:
          'Consultant shall perform the Services strictly as described in each executed Statement of Work, and no verbal modification shall bind either party.',
        fullText:
          '1.1 Scope of Services. Consultant shall perform the Services strictly as described in each executed Statement of Work ("SOW") signed by authorized representatives of both parties. Each SOW shall specify deliverables, milestones, acceptance criteria, and applicable fees. No verbal modification or email exchange shall constitute a binding change order unless executed as a written amendment hereto.',
        summaries: {
          plain:
            'You only have to do the work written down in a signed project sheet. Casual emails or phone calls cannot add free extra work.',
          business:
            'Clean scope protection. Eliminates scope creep by requiring mutually signed SOW amendments for any out-of-scope requests or fee adjustments.',
          legal:
            'Enforceable integration requirement for SOW-level obligations under Delaware contract law. Written amendment condition mitigates implied-in-fact modification claims.',
        },
        jargonTerms: [],
      },
      {
        id: 'sec-2',
        sectionNumber: '2.2',
        title: 'Fees, Invoicing & Late Payment Terms',
        page: 3,
        category: 'Payment',
        risk: 'caution',
        confidence: 'direct_quote',
        confidencePercent: 96,
        sourceQuote:
          'Company shall pay undisputed invoices within forty-five (45) calendar days of receipt. Company may withhold payment for any portion questioned in good faith without incurring late fees.',
        fullText:
          '2.2 Invoicing and Payment. Consultant shall invoice Company monthly in arrears. Company shall pay all undisputed invoices within forty-five (45) calendar days of receipt ("Net 45"). Company may withhold payment for any portion of an invoice questioned in good faith by written notice delivered within thirty (30) days of receipt, without incurring interest, suspension of Services, or liquidated damages. Overdue undisputed amounts shall accrue interest at 0.5% per month, or the maximum rate permitted by law, whichever is lower.',
        summaries: {
          plain:
            'The client has 45 days to pay you. If they say part of an invoice looks wrong, they can delay paying that part with zero late fee, and you still have to keep working.',
          business:
            'Net 45 strains cash flow compared to market-standard Net 30. The broad dispute-withholding clause lacks a clear resolution deadline or right to pause work on unpaid undisputed invoices.',
          legal:
            'Unilateral good-faith withholding right coupled with a no-suspension obligation creates asymmetric leverage. Absent a defined dispute-resolution window and late-payment cure period, collection remedies remain deferred.',
        },
        jargonTerms: [
          {
            term: 'liquidated damages',
            plainDefinition: 'A pre-agreed fixed penalty fee charged for breaking a specific contract rule.',
            contextualMeaning:
              'Here, Meridian bars you from charging any fixed penalty fee even when they withhold disputed portions of your invoice past 45 days.',
          },
        ],
        redline: {
          proposedText:
            'Company shall pay all undisputed invoices within thirty (30) calendar days of receipt ("Net 30"). If Company disputes any portion of an invoice in good faith, it shall notify Consultant in writing within ten (10) business days specifying the disputed items and shall timely pay all undisputed amounts. Undisputed amounts overdue by more than fifteen (15) days following written notice shall accrue interest at 1.5% per month and permit Consultant to suspend Services upon five (5) business days’ notice.',
          rationale:
            'Aligns payment cadence to standard Net 30, narrows the dispute notice window, and restores your leverage to pause work if undisputed invoices go unpaid.',
          emailSubject: 'MSA Section 2.2 — Payment Terms Adjustment',
          emailBody:
            'Hi team,\n\nIn reviewing Section 2.2, we propose aligning payment terms to our standard Net 30 schedule with a 10-business-day notice window for disputed line items, ensuring undisputed portions continue to be paid on time and adding a brief suspension right only after a 15-day cure window.\n\nLet us know if this works for your accounts payable team.\n\nBest regards,',
          impactSummary: 'Reduces cash-flow lag by 15 days and caps indefinite payment withholding.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'sec-3',
        sectionNumber: '3.4',
        title: 'Intellectual Property & Work Made for Hire',
        page: 5,
        category: 'IP & Portfolio',
        risk: 'high',
        confidence: 'direct_quote',
        confidencePercent: 98,
        sourceQuote:
          'All Deliverables, methodologies, templates, and pre-existing tools incorporated or referenced in performing the Services shall be deemed "work made for hire" and assigned exclusively to Company.',
        fullText:
          '3.4 Ownership of Deliverables. All Deliverables, draft concepts, methodologies, reusable templates, code snippets, and pre-existing tools incorporated or referenced by Consultant in performing the Services shall be deemed "work made for hire" under the United States Copyright Act and are hereby irrevocably assigned exclusively to Company worldwide, in perpetuity, without further compensation. Consultant waives all moral rights and shall not display, reference, or describe Company’s name, project outcomes, or Deliverable screenshots in any portfolio, website, or pitch deck without prior written consent signed by an officer of Company.',
        summaries: {
          plain:
            'The client takes full ownership of everything you create—including your own reusable templates and tools you brought into the project. You also cannot show this work in your portfolio or mention them as a client.',
          business:
            'Critical IP contamination risk. Assigning pre-existing tools and frameworks could prevent you from reusing core agency assets for future clients. Portfolio restrictions also block future sales proof.',
          legal:
            'Overbroad present assignment purporting to transfer Consultant background IP alongside foreground Deliverables via Work Made for Hire doctrine. Contains an affirmative publicity prohibition requiring officer-level consent.',
        },
        jargonTerms: [
          {
            term: 'work made for hire',
            plainDefinition: 'A copyright rule where the paying client automatically becomes the legal author and owner from day one.',
            contextualMeaning:
              'Meridian extends this beyond custom deliverables to sweep in your own pre-existing frameworks, templates, and reusable code snippets.',
          },
          {
            term: 'moral rights',
            plainDefinition: 'Rights allowing a creator to be credited for their work and protect it from distortion.',
            contextualMeaning:
              'Waiving these means Meridian can alter or republish your designs and advisory materials without crediting Northstar.',
          },
        ],
        redline: {
          proposedText:
            'Upon full payment of applicable fees, all custom Deliverables created exclusively for Company under an SOW shall be assigned to Company. Notwithstanding the foregoing, Consultant retains sole ownership of all pre-existing tools, methodologies, frameworks, and reusable templates ("Background IP") and grants Company a non-exclusive, perpetual, royalty-free license to use Background IP solely as embedded in the Deliverables. Consultant may display generic, non-confidential visual excerpts of the completed work in its portfolio solely for self-promotion after public launch.',
          rationale:
            'Protects your reusable frameworks and internal tooling while giving the client everything they actually paid for once invoices clear.',
          emailSubject: 'MSA Section 3.4 — Carve-Out for Background IP & Portfolio Rights',
          emailBody:
            'Hi team,\n\nFor Section 3.4, we are happy to assign full ownership of all custom Deliverables upon payment, while carving out our pre-existing Background IP (frameworks and templates) with a perpetual license back to Meridian so you have unrestricted use inside the Deliverables.\n\nWe also proposed a narrow right to show publicly launched, non-confidential work in our portfolio. Happy to keep client metrics omitted.\n\nBest regards,',
          impactSummary: 'Prevents accidental loss of your core reusable tools and unlocks conditional portfolio display.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'sec-4',
        sectionNumber: '4.1',
        title: 'Indemnification Obligations (One-Sided)',
        page: 7,
        category: 'Liability',
        risk: 'high',
        confidence: 'direct_quote',
        confidencePercent: 99,
        sourceQuote:
          'Consultant shall indemnify, defend, and hold harmless Company from and against any and all claims, damages, losses, and attorney fees arising out of or relating to the Services, including third-party claims of any kind.',
        fullText:
          '4.1 Indemnification. Consultant shall indemnify, defend, and hold harmless Company, its affiliates, officers, directors, and employees from and against any and all claims, demands, suits, liabilities, damages, settlements, losses, costs, and reasonable attorneys’ fees arising out of or relating to: (a) any breach of this Agreement by Consultant; (b) any alleged infringement of third-party rights; or (c) any acts, omissions, or negligence of Consultant or its subcontractors in connection with the Services. Company shall have no reciprocal obligation to indemnify Consultant.',
        summaries: {
          plain:
            'If someone sues the client for almost anything connected to your work—even something accidental or minor—you have to pay their legal defense and any settlement costs. They offer zero similar protection back to you.',
          business:
            'Severe uninsurable downside. One-sided indemnification tied to broad "relating to" language acts like an uncapped blank check for Meridian’s legal bills without covering claims caused by Meridian’s own data or materials.',
          legal:
            'Unilateral, uncapped defense-and-indemnify covenant triggering immediate duty to defend. Lacks carve-out for Company-provided materials, modifications, or third-party combinations, and expressly disclaims reciprocity.',
        },
        jargonTerms: [
          {
            term: 'indemnify, defend, and hold harmless',
            plainDefinition: 'A legal promise to pay another party’s lawsuits, hire their lawyers, and cover losses if a third party sues them.',
            contextualMeaning:
              'Here it requires Northstar to fund Meridian’s legal defense immediately on demand for any claim linked to the engagement, with no dollar cap.',
          },
        ],
        redline: {
          proposedText:
            'Each party shall mutually indemnify, defend, and hold harmless the other party from third-party claims solely to the extent resulting from: (a) the indemnifying party’s gross negligence or willful misconduct; or (b) materials provided by the indemnifying party infringing a third party’s registered U.S. IP rights, excluding modifications made by the other party. Indemnification obligations shall be subject to the liability cap in Section 5.1 and prompt written notice.',
          rationale:
            'Converts a one-way blank check into balanced mutual protection limited to gross negligence, willful misconduct, and direct IP infringement within the contract cap.',
          emailSubject: 'MSA Section 4.1 — Mutual Indemnification Proposal',
          emailBody:
            'Hi team,\n\nIn Section 4.1, we proposed making indemnification mutual and narrowing the trigger to gross negligence, willful misconduct, and third-party IP claims tied to materials each party provides (excluding unauthorized modifications), all governed by our liability cap.\n\nThis aligns with standard commercial risk allocation so both sides stand behind their own inputs.\n\nBest regards,',
          impactSummary: 'Eliminates one-sided duty to defend for ordinary breaches and restores reciprocity.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'sec-5',
        sectionNumber: '5.1',
        title: 'Limitation of Liability (Asymmetric Cap)',
        page: 8,
        category: 'Liability',
        risk: 'high',
        confidence: 'direct_quote',
        confidencePercent: 97,
        sourceQuote:
          'Company’s total cumulative liability shall not exceed $5,000. Nothing in this Agreement shall limit or cap Consultant’s liability for indemnification, confidentiality, or breach of warranty.',
        fullText:
          '5.1 Limitation of Liability. IN NO EVENT SHALL COMPANY BE LIABLE FOR ANY CONSEQUENTIAL DAMAGES, LOST PROFITS, OR SPECIAL DAMAGES. COMPANY’S TOTAL CUMULATIVE LIABILITY UNDER THIS AGREEMENT, REGARDLESS OF FORM OF ACTION, SHALL NOT EXCEED FIVE THOUSAND DOLLARS ($5,000). NOTHING IN THIS AGREEMENT SHALL LIMIT, EXCLUDE, OR CAP CONSULTANT’S LIABILITY FOR INDEMNIFICATION, CONFIDENTIALITY, IP ASSIGNMENT, OR BREACH OF WARRANTY.',
        summaries: {
          plain:
            'If the client breaks the contract, the most they ever owe you is $5,000—even on a $184,000 deal. Meanwhile, if something goes wrong on your side, your financial liability has no upper limit at all.',
          business:
            'Extreme imbalance: a 36.8x asymmetry against you ($5k cap for them vs. unlimited for you). Effectively prevents you from recovering earned revenue while exposing company assets beyond insurance limits.',
          legal:
            'Unenforceable asymmetry risks aside under unconscionability review, commercial B2B entities in Delaware are generally bound to drafted caps. Carve-outs completely nullify any protective ceiling for Consultant.',
        },
        jargonTerms: [
          {
            term: 'consequential damages',
            plainDefinition: 'Indirect financial ripple-effect losses, like lost future sales or damaged reputation, caused by a contract breach.',
            contextualMeaning:
              'Meridian waives paying indirect damages to you, yet gives you no equivalent waiver—meaning you could be sued for Meridian’s lost enterprise profits.',
          },
        ],
        redline: {
          proposedText:
            'EXCEPT FOR EXCLUDED CLAIMS (WILLFUL MISCONDUCT OR FRAUD), NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, INCLUDING LOST PROFITS. EACH PARTY’S TOTAL CUMULATIVE LIABILITY UNDER THIS AGREEMENT SHALL NOT EXCEED THE TOTAL FEES ACTUALLY PAID BY COMPANY TO CONSULTANT IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.',
          rationale:
            'Establishes a mutual waiver of indirect damages and caps both parties at 12 months of fees paid—the gold standard across B2B SaaS and consulting agreements.',
          emailSubject: 'MSA Section 5.1 — Mutual Liability Cap (12 Months Fees)',
          emailBody:
            'Hi team,\n\nIn Section 5.1, our standard commercial requirement is a mutual consequential-damages waiver and a mutual aggregate liability cap equal to 12 months of fees paid under the applicable SOW, carving out only fraud and willful misconduct.\n\nHappy to discuss if your team requires a modest super-cap (e.g., 2x fees) specifically for confidentiality breaches.\n\nBest regards,',
          impactSummary: 'Replaces unlimited exposure with a standard mutual 12-month fees cap (~$184,000).',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'sec-6',
        sectionNumber: '6.2',
        title: 'Confidentiality & Non-Use Period',
        page: 9,
        category: 'Confidentiality',
        risk: 'caution',
        confidence: 'inferred',
        confidencePercent: 86,
        sourceQuote:
          'Consultant shall maintain all non-public information in strict confidence for ten (10) years following expiration or termination of this Agreement.',
        fullText:
          '6.2 Confidentiality Obligations. Consultant shall maintain all Confidential Information disclosed by Company in strict confidence using at least a reasonable standard of care, and shall refrain from disclosing or using such information outside the Services for a period of ten (10) years following expiration or termination of this Agreement. Standard exclusions apply for information independently developed or publicly available without breach. Company’s obligation to protect Consultant’s pricing and methodologies shall expire one (1) year after termination.',
        summaries: {
          plain:
            'You have to keep their secrets confidential for 10 years after the project ends, while they only have to protect your pricing and trade secrets for 1 year.',
          business:
            'Ten-year tracking creates long-tail operational compliance overhead. The 1-year limit on your pricing could allow Meridian to share your rate card with competitors shortly after wrap-up.',
          legal:
            'Inferred operational risk: 10-year post-term survival exceeds typical 3–5 year non-trade-secret standards, while asymmetric 1-year expiration weakens trade secret protection for Consultant rate cards.',
        },
        jargonTerms: [],
        redline: {
          proposedText:
            'Each party shall maintain the other party’s Confidential Information in strict confidence using reasonable care for a period of three (3) years following expiration or termination (and for so long as trade secrets remain legally protected under applicable law). Standard exclusions for publicly available or independently developed information apply mutually.',
          rationale:
            'Sets a clean mutual 3-year survival window while keeping true trade secrets protected indefinitely by statute.',
          emailSubject: 'MSA Section 6.2 — Balanced 3-Year Confidentiality Window',
          emailBody:
            'Hi team,\n\nWe suggest harmonizing the confidentiality survival period in Section 6.2 to a mutual three (3) years post-termination, with statutory trade-secret protection continuing for any qualifying trade secrets.\n\nBest regards,',
          impactSummary: 'Equalizes post-contract secrecy obligations from 10:1 years down to a mutual 3 years.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'sec-7',
        sectionNumber: '7.1',
        title: 'Auto-Renewal & Cancellation Notice Window',
        page: 10,
        category: 'Term & Renewal',
        risk: 'caution',
        confidence: 'direct_quote',
        confidencePercent: 95,
        sourceQuote:
          'This Agreement shall automatically renew for successive twelve (12) month terms unless either party delivers written notice of non-renewal at least sixty (60) days prior to the anniversary date.',
        fullText:
          '7.1 Term and Renewal. This Agreement commences on the Effective Date and continues for an initial term of twelve (12) months. Thereafter, this Agreement shall automatically renew for successive twelve (12) month terms unless either party delivers written notice of non-renewal at least sixty (60) days prior to the then-current anniversary date. Renewal terms shall automatically continue at current rates unless modified by mutual addendum.',
        summaries: {
          plain:
            'The contract automatically renews for another full year unless you send written notice at least 60 days before January 15 (so by November 16). Missing that date locks in rates with no automatic inflation adjustment.',
          business:
            'Requires proactive calendar tracking 60 days prior to anniversary. Rates remain frozen during auto-renewal, which can erode margins on multi-year engagements.',
          legal:
            'Evergreen renewal clause enforceable in B2B contexts without statutory consumer reminders. Lacks automatic price escalation (e.g., CPI or 5% cap) upon renewal term commencement.',
        },
        jargonTerms: [],
        redline: {
          proposedText:
            'This Agreement commences on the Effective Date for twelve (12) months and may be renewed for successive twelve (12) month terms upon mutual written agreement, or automatically unless either party provides thirty (30) days’ prior written notice of non-renewal. Rates for renewal terms may adjust annually by up to five percent (5%) upon sixty (60) days’ notice.',
          rationale:
            'Shortens the notice trap from 60 to 30 days and allows modest annual rate adjustments for renewals.',
          emailSubject: 'MSA Section 7.1 — Renewal Notice & Rate Adjustment',
          emailBody:
            'Hi team,\n\nIn Section 7.1, we ask to reduce the non-renewal notice window to 30 days and include a standard provision allowing up to a 5% annual rate adjustment on renewal terms with advance notice.\n\nBest regards,',
          impactSummary: 'Gives 30 extra days of renewal flexibility and prevents multi-year rate freeze.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'sec-8',
        sectionNumber: '7.3',
        title: 'Termination for Convenience (No Kill Fee)',
        page: 11,
        category: 'Termination',
        risk: 'high',
        confidence: 'ambiguous',
        confidencePercent: 74,
        sourceQuote:
          'Company may terminate this Agreement or any SOW immediately upon ten (10) days’ written notice without penalty. Payment obligations for partially completed milestones remain subject to Company’s discretionary acceptance.',
        fullText:
          '7.3 Termination for Convenience. Company may terminate this Agreement or any active SOW at any time upon ten (10) calendar days’ written notice, without penalty, cancellation fee, or further commitment. Payment obligations for partially completed milestones or work-in-progress performed prior to notice remain subject to Company’s discretionary acceptance. Consultant may terminate only upon material breach remaining uncured for sixty (60) days after written notice.',
        summaries: {
          plain:
            'The client can cancel on 10 days’ notice whenever they want and potentially refuse to pay for work you are halfway through finishing. You cannot quit unless they seriously break the contract and fail to fix it for 60 days.',
          business:
            'High revenue predictability risk. Ambiguous "discretionary acceptance" puts active WIP billings at risk of write-off. Staffing commitments cannot be unwound in 10 days.',
          legal:
            'Flagged ambiguous: "discretionary acceptance" introduces subjective satisfaction standard risking forfeiture of quantum meruit / pro-rata accrued compensation. Asymmetric notice and cure durations (10 vs. 60 days).',
        },
        jargonTerms: [
          {
            term: 'termination for convenience',
            plainDefinition: 'The right to cancel a contract early for any reason—even if the other side did nothing wrong.',
            contextualMeaning:
              'Meridian can walk away with just 10 days’ notice and withhold pay on unfinished milestones if they choose not to accept them.',
          },
        ],
        redline: {
          proposedText:
            'Either party may terminate an active SOW for convenience upon thirty (30) days’ prior written notice. Upon any termination by Company for convenience, Company shall pay Consultant for: (a) all Services completed and work-in-progress accrued pro-rata through the effective termination date; and (b) non-cancellable third-party commitments approved by Company. Either party may terminate for material breach uncured after thirty (30) days’ written notice.',
          rationale:
            'Guarantees you get paid for all honest work performed before cancellation and balances the breach cure period at 30 days.',
          emailSubject: 'MSA Section 7.3 — Fair WIP Payment Upon Early Termination',
          emailBody:
            'Hi team,\n\nRegarding Section 7.3, we understand Meridian needs flexibility to adjust projects, so we propose a 30-day termination notice with clear language confirming pro-rata payment for work performed up to the termination date (removing the discretionary acceptance qualifier).\n\nBest regards,',
          impactSummary: 'Protects accrued work-in-progress revenue and standardizes 30-day notice.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'sec-9',
        sectionNumber: '8.2',
        title: 'Force Majeure & Business Continuity',
        page: 12,
        category: 'General',
        risk: 'safe',
        confidence: 'direct_quote',
        confidencePercent: 98,
        sourceQuote:
          'Neither party shall be liable for failure or delay in performance caused by events beyond its reasonable control, excluding payment obligations.',
        fullText:
          '8.2 Force Majeure. Neither party shall be liable for any failure or delay in performing its obligations under this Agreement (other than payment obligations for Services already rendered) to the extent caused by events beyond its reasonable control, including natural disasters, utility outages, government orders, war, or widespread internet infrastructure failures, provided the affected party gives prompt written notice.',
        summaries: {
          plain:
            'Neither side gets blamed for delays caused by major emergencies outside their control (like storms or major outages). Payment for already-finished work still applies.',
          business:
            'Standard, fair protection for delivery delays. Explicitly preserves obligation to pay for completed work during external disruptions.',
          legal:
            'Well-drafted mutual Force Majeure clause with conventional notice requirement and payment-obligation carve-out.',
        },
        jargonTerms: [
          {
            term: 'Force Majeure',
            plainDefinition: 'A legal escape clause excusing delays caused by extraordinary events outside anyone’s control.',
            contextualMeaning:
              'Covers storms, power outages, and government mandates—protecting Northstar delivery deadlines, while still requiring Meridian to pay past invoices.',
          },
        ],
      },
      {
        id: 'sec-10',
        sectionNumber: '9.4',
        title: 'Non-Solicitation of Personnel',
        page: 13,
        category: 'Restrictive Covenants',
        risk: 'safe',
        confidence: 'direct_quote',
        confidencePercent: 95,
        sourceQuote:
          'For twelve (12) months following termination, neither party shall directly solicit the employment of any employee directly assigned to the Services.',
        fullText:
          '9.4 Mutual Non-Solicitation. During the term and for twelve (12) months following expiration or termination, neither party shall directly solicit for employment any employee or contractor of the other party who was directly assigned to perform Services under an active SOW. General, non-targeted job advertisements shall not constitute a violation of this section.',
        summaries: {
          plain:
            'Neither company can directly poach team members who worked together on the project for 1 year afterward. Public job postings are still completely fine.',
          business:
            'Fair, mutual talent protection with the standard carve-out for public job boards.',
          legal:
            'Balanced mutual 12-month non-solicitation narrowly tailored to directly assigned personnel with general-advertisement exception; generally enforceable under Delaware law.',
        },
        jargonTerms: [],
      },
      {
        id: 'sec-11',
        sectionNumber: '10.1',
        title: 'Severability & Governing Law',
        page: 14,
        category: 'General',
        risk: 'safe',
        confidence: 'direct_quote',
        confidencePercent: 99,
        sourceQuote:
          'This Agreement shall be governed by the laws of the State of Delaware. If any provision is held invalid, the remainder shall remain in full force.',
        fullText:
          '10.1 Governing Law and Severability. This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to conflict-of-laws principles. If any provision of this Agreement is held invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect and be interpreted to achieve the parties’ original intent.',
        summaries: {
          plain:
            'Delaware law governs any disputes. If a judge throws out one unfair sentence later, the rest of the agreement still stays valid.',
          business:
            'Neutral, widely accepted commercial jurisdiction (Delaware) with standard severability protection.',
          legal:
            'Routine choice-of-law and severability clause; Delaware Chancery/Superior Courts offer predictable commercial jurisprudence.',
        },
        jargonTerms: [
          {
            term: 'Severability',
            plainDefinition: 'A safety rule saying that if one clause is struck down as invalid, the rest of the contract stays intact.',
            contextualMeaning:
              'Ensures the entire MSA does not collapse if a court later voids an overly aggressive clause like the uncapped indemnity or $5,000 cap.',
          },
        ],
      },
    ],
    missingClauses: [
      {
        id: 'miss-1',
        title: 'Missing Mutual Indemnification',
        severity: 'high',
        whyItMatters:
          'If Meridian gives you unlicensed brand assets, flawed customer datasets, or unlawful instructions and a third party sues you, you currently have zero indemnity protection from them.',
        recommendedAddition:
          'Company shall indemnify Consultant against third-party claims arising from Company-supplied data, brand assets, or instructions.',
        emailLine: 'Please add reciprocal indemnification covering Company-supplied data, materials, and instructions.',
      },
      {
        id: 'miss-2',
        title: 'No Data Privacy Addendum (DPA)',
        severity: 'high',
        whyItMatters:
          'If your advisory work touches customer emails, analytics, or personal data under CCPA/GDPR, lacking a DPA leaves both sides exposed to regulatory compliance violations.',
        recommendedAddition:
          'Attach a mutual Data Processing Addendum defining processor roles, breach notification timeline (72 hours), and deletion duties.',
        emailLine: 'If personal data will be shared under any SOW, please include a standard mutual DPA.',
      },
      {
        id: 'miss-3',
        title: 'Vague Late-Payment Grace Period & Suspension Right',
        severity: 'caution',
        whyItMatters:
          'While interest accrues at 0.5%/mo on overdue undisputed invoices, there is no clear right to pause delivery if Meridian stops paying for months.',
        recommendedAddition:
          'Specify a 15-day written cure period after which Consultant may pause active SOWs without penalty until balance is cleared.',
        emailLine: 'We recommend adding a 15-day grace/cure period and suspension right for seriously overdue undisputed invoices.',
      },
      {
        id: 'miss-4',
        title: 'Missing Subcontractor / Remote Collaboration Approval',
        severity: 'caution',
        whyItMatters:
          'The contract holds you liable for subcontractors in Section 4.1 without confirming whether you are permitted to use vetted specialists.',
        recommendedAddition:
          'Permit use of vetted subcontractors subject to written confidentiality flow-downs, with Consultant remaining responsible for quality.',
        emailLine: 'Please confirm we may engage vetted specialists under matching NDAs to support delivery timelines.',
      },
    ],
    obligations: [
      {
        id: 'obl-1',
        party: 'me',
        title: 'Deliver Architecture Discovery Brief',
        description: 'Submit Phase 1 technical discovery brief and milestone roadmap under SOW #1.',
        dueLabel: 'Feb 12, 2027',
        isoDate: '2027-02-12',
        sectionNumber: '1.1',
        clauseId: 'sec-1',
        critical: false,
        type: 'deliverable',
      },
      {
        id: 'obl-2',
        party: 'them',
        title: 'Issue Net 45 Payment — Invoice #1',
        description: 'Pay first monthly retainer invoice ($15,333) unless disputed in writing within 30 days.',
        dueLabel: 'Mar 17, 2027',
        isoDate: '2027-03-17',
        sectionNumber: '2.2',
        clauseId: 'sec-2',
        critical: true,
        type: 'payment',
      },
      {
        id: 'obl-3',
        party: 'me',
        title: 'Quarterly Security & Confidentiality Review',
        description: 'Verify no client confidential artifacts are retained in personal cloud drives or pitch decks.',
        dueLabel: 'Apr 15, 2027',
        isoDate: '2027-04-15',
        sectionNumber: '6.2',
        clauseId: 'sec-6',
        critical: false,
        type: 'compliance',
      },
      {
        id: 'obl-4',
        party: 'them',
        title: 'Deliver Written Acceptance or Feedback',
        description: 'Review mid-year platform blueprint deliverable before milestone invoicing closes.',
        dueLabel: 'Jul 01, 2027',
        isoDate: '2027-07-01',
        sectionNumber: '1.1',
        clauseId: 'sec-1',
        critical: false,
        type: 'deliverable',
      },
      {
        id: 'obl-5',
        party: 'me',
        title: 'Auto-Renewal Opt-Out Deadline',
        description: 'Cancel 60 days prior to anniversary date to avoid automatic 12-month lock-in at frozen rates.',
        dueLabel: 'Nov 16, 2027',
        isoDate: '2027-11-16',
        sectionNumber: '7.1',
        clauseId: 'sec-7',
        critical: true,
        type: 'notice',
      },
      {
        id: 'obl-6',
        party: 'them',
        title: 'Annual Rate Review Window Closes',
        description: 'Final day to execute mutual addendum updating annual fees prior to Year 2 renewal.',
        dueLabel: 'Jan 15, 2028',
        isoDate: '2028-01-15',
        sectionNumber: '7.1',
        clauseId: 'sec-7',
        critical: true,
        type: 'renewal',
      },
    ],
    scenarios: [
      {
        id: 'scn-1',
        question: 'What happens if the client pays 10 days late?',
        riskImplication: 'caution',
        answers: {
          plain:
            'Technically they owe you a very small monthly interest charge (0.5% per month, or about $76 on a $15,333 invoice). You are NOT allowed to pause your work just because they are 10 days late—and if they claim part of the invoice is "in dispute," they owe zero interest.',
          business:
            'Minimal deterrence: 0.5%/mo equals 6% APR, far below commercial credit lines. You lack a contractual suspension trigger, so account escalation must rely on relationship management unless Section 2.2 is redlined.',
          legal:
            'Under Section 2.2, undisputed amounts overdue by 10 days accrue interest at 0.5%/month simple (or statutory ceiling). Absent an express suspension clause, halting Services risks constituting Consultant material breach.',
        },
        citations: [
          { clauseId: 'sec-2', sectionNumber: '§2.2', label: 'Fees & Late Payment Terms' },
        ],
        keywords: ['late', 'pay', 'invoice', 'overdue', 'delay', 'interest', 'net 45'],
      },
      {
        id: 'scn-2',
        question: 'Can I use this work in my portfolio?',
        riskImplication: 'high',
        answers: {
          plain:
            'No—not unless a company officer signs a written permission letter first. You cannot even mention Meridian’s name, describe the results, or share blurred screenshots on your website or sales deck.',
          business:
            'Total publicity blackout limits marketing ROI from this flagship engagement. Request our Section 3.4 redline allowing generic, non-confidential visual excerpts post-launch.',
          legal:
            'Expressly prohibited under Section 3.4’s negative covenant barring display, reference, or description of Company name, outcomes, or Deliverable screenshots without officer-level prior written consent.',
        },
        citations: [
          { clauseId: 'sec-3', sectionNumber: '§3.4', label: 'IP & Portfolio Restrictions' },
        ],
        keywords: ['portfolio', 'case study', 'logo', 'screenshot', 'website', 'marketing', 'show', 'reference'],
      },
      {
        id: 'scn-3',
        question: 'How do I terminate early if the project goes sideways?',
        riskImplication: 'high',
        answers: {
          plain:
            'You cannot walk away simply because the client is difficult. You can only terminate if Meridian breaks a major term of the contract and ignores your written warning for 60 full days. By contrast, they can cancel on you in just 10 days.',
          business:
            'Exit rights are heavily skewed against Northstar. If Meridian deprioritizes feedback or shifts strategy, you remain bound for 60 days post-notice unless you negotiate mutual 30-day termination for convenience.',
          legal:
            'Section 7.3 restricts Consultant exit strictly to termination for cause with an extended 60-day cure period. Company retains unilateral termination for convenience on 10 calendar days’ notice.',
        },
        citations: [
          { clauseId: 'sec-8', sectionNumber: '§7.3', label: 'Termination for Convenience' },
          { clauseId: 'sec-7', sectionNumber: '§7.1', label: 'Renewal Notice Window' },
        ],
        keywords: ['terminate', 'cancel', 'exit', 'quit', 'early', 'walk away', 'leave', 'break'],
      },
      {
        id: 'scn-4',
        question: 'Can I reuse my own slide templates for another client?',
        riskImplication: 'high',
        answers: {
          plain:
            'Danger zone: right now, no! Section 3.4 says any pre-existing tools, methodologies, or reusable templates you "incorporate or reference" become exclusively owned by Meridian forever.',
          business:
            'Major IP trap. Even linking a standard internal checklist or design kit in a deliverable could transfer ownership to Meridian. Do not sign without the Background IP carve-out redline.',
          legal:
            'Present assignment wording ("are hereby irrevocably assigned") coupled with "work made for hire" sweeps in Consultant pre-existing IP referenced during performance. Immediate redline priority.',
        },
        citations: [
          { clauseId: 'sec-3', sectionNumber: '§3.4', label: 'IP & Work Made for Hire' },
        ],
        keywords: ['template', 'reuse', 'tools', 'framework', 'code', 'ip', 'ownership', 'background'],
      },
      {
        id: 'scn-5',
        question: 'What is my maximum financial risk if something breaks?',
        riskImplication: 'high',
        answers: {
          plain:
            'Unlimited. While Meridian capped what they can ever owe you at just $5,000, there is zero dollar cap protecting you on indemnification, confidentiality, IP, or warranty claims.',
          business:
            'Uncapped exposure exceeds standard E&O / cyber insurance limits. Insist on the mutual 12-month fees cap (~$184,000) in Section 5.1 before signature.',
          legal:
            'Section 5.1 excludes Consultant from consequential damages protection and omits any monetary ceiling on enumerated carve-outs, leaving Consultant exposed to unlimited direct and indirect damages.',
        },
        citations: [
          { clauseId: 'sec-5', sectionNumber: '§5.1', label: 'Limitation of Liability' },
          { clauseId: 'sec-4', sectionNumber: '§4.1', label: 'Indemnification Obligations' },
        ],
        keywords: ['risk', 'sued', 'lawsuit', 'cap', 'limit', 'money', 'maximum', 'liability', 'indemnify'],
      },
    ],
    versionDiffs: [
      {
        id: 'diff-1',
        clauseId: 'sec-4',
        sectionNumber: '4.1',
        clauseTitle: 'Indemnification Obligations',
        meaningShiftTitle: 'Meaning Shift Alert: One-Way Defense → Balanced Mutual Risk',
        meaningShiftSeverity: 'high',
        meaningShiftExplanation:
          'Changing "shall indemnify, defend, and hold harmless ... relating to the Services" to "mutually indemnify ... gross negligence or willful misconduct" eliminates your immediate obligation to pay Meridian’s legal bills for minor errors or claims triggered by Meridian’s own inputs.',
        draftDateOriginal: 'Meridian Original Draft (v2.4)',
        draftDateRevised: 'ClauseLens Counter-Proposal (v2.5)',
        originalParagraph:
          'Consultant shall indemnify, defend, and hold harmless Company from and against any and all claims arising out of or relating to the Services, including breach of this Agreement. Company shall have no reciprocal obligation.',
        revisedParagraph:
          'Each party shall mutually indemnify, defend, and hold harmless the other party from third-party claims solely resulting from gross negligence, willful misconduct, or infringing materials supplied by that party, subject to Section 5.1.',
        tokens: [
          { text: 'Each party ', type: 'added' },
          { text: 'Consultant ', type: 'removed' },
          { text: 'shall ', type: 'same' },
          { text: 'mutually ', type: 'added' },
          { text: 'indemnify, defend, and hold harmless ', type: 'same' },
          { text: 'Company ', type: 'removed' },
          { text: 'the other party ', type: 'added' },
          { text: 'from ', type: 'same' },
          { text: 'and against any and all ', type: 'removed' },
          { text: 'third-party ', type: 'added' },
          { text: 'claims ', type: 'same' },
          { text: 'arising out of or relating to the Services, including ordinary breach. ', type: 'removed' },
          { text: 'solely resulting from gross negligence, willful misconduct, or infringing materials supplied by that party, subject to Section 5.1. ', type: 'added' },
          { text: 'Company shall have no reciprocal obligation.', type: 'removed' },
        ],
      },
      {
        id: 'diff-2',
        clauseId: 'sec-5',
        sectionNumber: '5.1',
        clauseTitle: 'Limitation of Liability',
        meaningShiftTitle: 'Meaning Shift Alert: 36.8× Asymmetry Eliminated',
        meaningShiftSeverity: 'high',
        meaningShiftExplanation:
          'Replacing Company’s $5,000 cap and Consultant’s uncapped liability with a mutual "12 months of fees paid" ceiling converts an uninsurable blank check into a predictable $184,000 mutual risk envelope.',
        draftDateOriginal: 'Meridian Original Draft (v2.4)',
        draftDateRevised: 'ClauseLens Counter-Proposal (v2.5)',
        originalParagraph:
          'Company’s total cumulative liability shall not exceed $5,000. Nothing shall limit Consultant’s liability for indemnification, confidentiality, or breach of warranty.',
        revisedParagraph:
          'Each party’s total cumulative liability shall not exceed total fees actually paid in the twelve (12) months preceding the claim. Neither party shall be liable for consequential damages.',
        tokens: [
          { text: 'Company’s ', type: 'removed' },
          { text: 'Each party’s ', type: 'added' },
          { text: 'total cumulative liability shall not exceed ', type: 'same' },
          { text: '$5,000. ', type: 'removed' },
          { text: 'total fees actually paid in the twelve (12) months preceding the claim. ', type: 'added' },
          { text: 'Nothing shall limit Consultant’s liability for indemnification, confidentiality, or breach of warranty.', type: 'removed' },
          { text: 'Neither party shall be liable for consequential damages or lost profits, excluding fraud or willful misconduct.', type: 'added' },
        ],
      },
      {
        id: 'diff-3',
        clauseId: 'sec-8',
        sectionNumber: '7.3',
        clauseTitle: 'Termination for Convenience',
        meaningShiftTitle: 'Meaning Shift Alert: Discretionary Withholding Removed',
        meaningShiftSeverity: 'caution',
        meaningShiftExplanation:
          'Removing "subject to Company’s discretionary acceptance" ensures that if Meridian cancels mid-project, they cannot legally refuse to pay for hours already spent on partially completed milestones.',
        draftDateOriginal: 'Meridian Original Draft (v2.4)',
        draftDateRevised: 'ClauseLens Counter-Proposal (v2.5)',
        originalParagraph:
          'Company may terminate upon 10 days’ notice without penalty. Payment for partially completed milestones remains subject to Company’s discretionary acceptance.',
        revisedParagraph:
          'Either party may terminate upon 30 days’ written notice. Company shall pay pro-rata for all Services and work-in-progress performed through the termination date.',
        tokens: [
          { text: 'Company ', type: 'removed' },
          { text: 'Either party ', type: 'added' },
          { text: 'may terminate upon ', type: 'same' },
          { text: '10 ', type: 'removed' },
          { text: '30 ', type: 'added' },
          { text: 'days’ written notice', type: 'same' },
          { text: ' without penalty. ', type: 'removed' },
          { text: '. Company shall pay pro-rata for ', type: 'added' },
          { text: 'Payment for ', type: 'removed' },
          { text: 'all Services and ', type: 'added' },
          { text: 'partially completed milestones ', type: 'removed' },
          { text: 'work-in-progress performed through the termination date.', type: 'added' },
          { text: 'remains subject to Company’s discretionary acceptance.', type: 'removed' },
        ],
      },
    ],
    signatureBlock: {
      partyAName: 'Elena Vance',
      partyATitle: 'VP of Legal & Operations, Meridian Digital Systems, Inc.',
      partyBName: 'Authorized Representative',
      partyBTitle: 'Managing Partner, Northstar Advisory Group LLC',
    },
  },
  {
    id: 'lease-harborview-2026',
    shortLabel: 'Commercial Office Lease',
    title: 'Commercial Lease Agreement — Harborview Tower LLC',
    fileName: 'Harborview_Suite410_Commercial_Lease.pdf',
    fileSize: '3.1 MB',
    pageCount: 18,
    uploadedAt: 'Sample Library',
    parties: {
      you: 'Kinetic BioLabs, Inc.',
      youRole: 'Tenant ("Lessee")',
      counterparty: 'Harborview Tower LLC',
      counterpartyRole: 'Landlord ("Lessor")',
    },
    effectiveDate: 'March 1, 2027',
    termLabel: '36 Months (Triple Net)',
    governingLaw: 'Commonwealth of Massachusetts',
    contractValue: '$118,800 / year + NNN',
    balanceScore: 68,
    balanceVerdict:
      'Tilts toward Harborview Tower via uncapped operating-expense pass-throughs, a 200% holdover penalty, and strict assignment restrictions.',
    baseGrade: 'B-',
    preamble:
      'This Commercial Office Lease (this "Lease") is made as of March 1, 2027, by and between Harborview Tower LLC, a Massachusetts limited liability company ("Landlord"), and Kinetic BioLabs, Inc., a Delaware corporation ("Tenant"), for Suite 410 comprising 3,300 rentable square feet.',
    recitals:
      'Landlord hereby leases to Tenant, and Tenant hereby leases from Landlord, the Premises located at 88 Seaport Boulevard, Boston, MA 02210, together with shared access to common lobbies, elevators, and bike storage facilities, subject to the following covenants:',
    clauses: [
      {
        id: 'lsec-1',
        sectionNumber: '1.2',
        title: 'Base Rent & Triple-Net Operating Expenses',
        page: 2,
        category: 'Financial',
        risk: 'caution',
        confidence: 'direct_quote',
        confidencePercent: 97,
        sourceQuote:
          'Base Rent of $9,900/month plus Tenant’s Pro Rata Share of Operating Expenses without annual cap.',
        fullText:
          '1.2 Rent and Operating Pass-Throughs. Tenant shall pay Base Rent of $9,900.00 per month on the first day of each calendar month, escalating 4% annually. In addition, Tenant shall pay its Pro Rata Share (6.8%) of all Operating Expenses, property taxes, building insurance, lobby renovations, and capital replacements without annual cap or prior audit right.',
        summaries: {
          plain:
            'Your base rent starts at $9,900/month and jumps 4% every year. On top of that, the landlord can pass along an unlimited share of building repair and renovation bills.',
          business:
            'Uncapped NNN pass-throughs including capital replacements create unpredictable occupancy cost variance. Negotiate a 5% annual cap on controllable OpEx and audit rights.',
          legal:
            'Triple-net allocation improperly merges capital replacements with ordinary operating expenses without useful-life amortization or audit verification clause.',
        },
        jargonTerms: [
          {
            term: 'Pro Rata Share',
            plainDefinition: 'Your percentage slice of the building’s total shared costs based on how many square feet you rent.',
            contextualMeaning:
              'Kinetic pays 6.8% of total Harborview building costs—including major capital replacements like new chillers or roof work.',
          },
        ],
        redline: {
          proposedText:
            'Base Rent escalates 3% annually. Tenant’s Pro Rata Share of controllable Operating Expenses shall not increase by more than five percent (5%) per calendar year on a non-cumulative basis. Capital replacements shall be amortized over their GAAP useful life, and Tenant retains annual audit rights upon 30 days’ notice.',
          rationale: 'Caps controllable expense spikes and prevents paying full upfront cost of multi-decade building upgrades.',
          emailSubject: 'Suite 410 Lease — Cap on Controllable OpEx & Capital Amortization',
          emailBody:
            'Hi Harborview team,\n\nIn Section 1.2, we propose capping annual increases in controllable Operating Expenses at 5%, amortizing capital improvements over their useful life, and adding standard annual reconciliation audit rights.\n\nBest regards,',
          impactSummary: 'Prevents surprise five-figure year-end building upgrade assessments.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'lsec-2',
        sectionNumber: '2.4',
        title: 'Security Deposit & Restoration Duties',
        page: 5,
        category: 'Financial',
        risk: 'safe',
        confidence: 'direct_quote',
        confidencePercent: 98,
        sourceQuote:
          'Security Deposit of two months’ Base Rent ($19,800) shall be returned within thirty (30) days after surrender, ordinary wear and tear excepted.',
        fullText:
          '2.4 Security Deposit. Upon execution, Tenant shall deposit $19,800.00 as security. Landlord shall return the unapplied balance within thirty (30) calendar days following Lease expiration and surrender of the Premises in broom-clean condition, ordinary wear and tear excepted.',
        summaries: {
          plain:
            'You put down a $19,800 deposit (2 months’ rent) and get it back within 30 days of moving out as long as you leave the office reasonably clean.',
          business:
            'Fair market deposit requirement with clear 30-day statutory return commitment.',
          legal:
            'Complies with standard commercial surrender expectations; ordinary wear-and-tear exception protects against routine depreciation claims.',
        },
        jargonTerms: [],
      },
      {
        id: 'lsec-3',
        sectionNumber: '4.3',
        title: 'Holdover Penalty Rate (200%)',
        page: 11,
        category: 'Termination',
        risk: 'high',
        confidence: 'direct_quote',
        confidencePercent: 99,
        sourceQuote:
          'If Tenant holds over after expiration, Base Rent shall immediately increase to 200% of the prior monthly rate plus consequential damages.',
        fullText:
          '4.3 Holdover. If Tenant remains in possession of the Premises after Lease expiration without Landlord’s written consent, Tenant shall pay Holdover Rent equal to two hundred percent (200%) of the Base Rent then in effect, prorated daily, and shall indemnify Landlord for all consequential damages, including lost prospective tenant leases.',
        summaries: {
          plain:
            'If your next office build-out is delayed by even two weeks past move-out day, rent instantly doubles to $19,800/month—and you could owe the landlord for any replacement tenant deal they claim to have lost.',
          business:
            'Severe move-out bottleneck penalty. A 150% step-up after a short grace window without consequential damages is standard market practice.',
          legal:
            'Punitive holdover rent coupled with uncapped consequential damages exposure creates severe transition risk if future lease build-out slips.',
        },
        jargonTerms: [
          {
            term: 'Holdover',
            plainDefinition: 'Staying in a leased space past the official contract end date without permission.',
            contextualMeaning:
              'Triggers double rent ($19,800/mo rate) plus liability for lost future lease contracts signed by Harborview.',
          },
        ],
        redline: {
          proposedText:
            'For the first sixty (60) days of holdover, Rent shall equal one hundred twenty-five percent (125%) of the final Base Rent, increasing to 150% thereafter. Landlord waives consequential damages unless holdover exceeds sixty (60) days after written notice.',
          rationale: 'Provides realistic buffer if your move-out contractor slips by a few weeks.',
          emailSubject: 'Suite 410 Lease — Holdover Step-Up Adjustment',
          emailBody:
            'Hi Harborview team,\n\nIn Section 4.3, we suggest a market-standard 125% holdover rate for the first 60 days (150% thereafter) and removing consequential-damage exposure during brief move-out delays.\n\nBest regards,',
          impactSummary: 'Cuts short-term holdover risk by $7,425/month and removes lost-lease liability.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'lsec-4',
        sectionNumber: '6.1',
        title: 'Subleasing & Change of Control',
        page: 14,
        category: 'Growth & M&A',
        risk: 'high',
        confidence: 'inferred',
        confidencePercent: 88,
        sourceQuote:
          'Any merger, acquisition, or transfer of 25% of Tenant’s voting stock shall require Landlord’s prior consent and triggers a 100% profit recapture.',
        fullText:
          '6.1 Assignment and Subletting. Tenant shall not assign this Lease or sublet any portion of the Premises without Landlord’s prior written consent. Any merger, acquisition, or cumulative transfer of twenty-five percent (25%) or more of Tenant’s voting stock shall constitute an assignment triggering Landlord’s right to terminate or recapture 100% of any sublease profit.',
        summaries: {
          plain:
            'If your startup raises a funding round or gets acquired, the landlord can treat that as breaking the lease, reject it, or cancel your office contract.',
          business:
            'Major blocker for venture-backed companies. Routine equity financing (Series A/B) commonly shifts >25% voting stock.',
          legal:
            'Overbroad deemed-assignment trigger captures standard equity financings and corporate reorganizations without a Permitted Transfer carve-out.',
        },
        jargonTerms: [
          {
            term: 'Subrogation',
            plainDefinition: 'An insurer’s right to step in and sue another party to recover money paid on a claim.',
            contextualMeaning:
              'Note: This lease omits a standard mutual waiver of subrogation, meaning Landlord’s insurer could sue Kinetic directly for building fire damage.',
          },
        ],
        redline: {
          proposedText:
            'Consent shall not be unreasonably withheld, conditioned, or delayed. Equity financings, mergers, or transfers to affiliates or acquirers with equal or greater net worth ("Permitted Transfers") shall NOT require consent and trigger no recapture. Any sublease profit shall be split 50/50 after Tenant’s transaction costs.',
          rationale: 'Ensures fundraising or an acquisition never gives a landlord veto power over your business.',
          emailSubject: 'Suite 410 Lease — Permitted Transfer Carve-Out',
          emailBody:
            'Hi Harborview team,\n\nBecause Kinetic BioLabs anticipates institutional equity rounds, please add a standard Permitted Transfer carve-out in Section 6.1 exempting bona fide financings, affiliates, and M&A transactions from consent requirements.\n\nBest regards,',
          impactSummary: 'Removes landlord veto risk during fundraising or M&A.',
        },
        isCounterpartyFavored: true,
      },
      {
        id: 'lsec-5',
        sectionNumber: '9.1',
        title: 'Quiet Enjoyment & Access Hours',
        page: 17,
        category: 'Operations',
        risk: 'safe',
        confidence: 'direct_quote',
        confidencePercent: 99,
        sourceQuote:
          'Tenant shall have 24/7/365 keycard access to the Premises and shall peaceably hold and enjoy the Premises without disturbance.',
        fullText:
          '9.1 Quiet Enjoyment. So long as Tenant pays Rent and performs its obligations, Tenant shall have 24/7/365 electronic keycard access to the Premises and shall peaceably hold and enjoy the Premises free from disturbance by Landlord.',
        summaries: {
          plain:
            'Your team can enter the office 24/7 all year long, and the landlord cannot disturb your business operations.',
          business:
            'Essential 24/7 lab/office operational access explicitly guaranteed.',
          legal:
            'Standard covenant of quiet enjoyment with unconditional electronic access rights.',
        },
        jargonTerms: [],
      },
    ],
    missingClauses: [
      {
        id: 'lmiss-1',
        title: 'Missing Mutual Waiver of Subrogation',
        severity: 'high',
        whyItMatters:
          'Without mutual waiver of subrogation, the landlord’s property insurance carrier can sue Kinetic after paying out a fire or sprinkler leak claim.',
        recommendedAddition: 'Both Landlord and Tenant waive claims covered by property insurance and agree to obtain matching insurer endorsements.',
        emailLine: 'Please add a standard mutual waiver of subrogation between both parties’ property insurers.',
      },
      {
        id: 'lmiss-2',
        title: 'No Early Exit / Expansion Option',
        severity: 'caution',
        whyItMatters:
          'Fast-growing startups often outgrow 3,300 sq ft within 18 months. Adding a right of first offer on adjacent suites reduces forced relocation costs.',
        recommendedAddition: 'Grant Tenant a Right of First Offer (ROFO) on Suite 420 adjacent to the Premises.',
        emailLine: 'We would appreciate adding a non-binding Right of First Offer on adjacent space as our team scales.',
      },
    ],
    obligations: [
      {
        id: 'lobl-1',
        party: 'me',
        title: 'Deliver Security Deposit & COI',
        description: 'Wire $19,800 deposit and provide Certificate of Commercial General Liability Insurance.',
        dueLabel: 'Feb 20, 2027',
        isoDate: '2027-02-20',
        sectionNumber: '2.4',
        clauseId: 'lsec-2',
        critical: true,
        type: 'payment',
      },
      {
        id: 'lobl-2',
        party: 'them',
        title: 'Handover Keys & 24/7 Keycards',
        description: 'Provide broom-clean possession and 20 active keycards for Suite 410.',
        dueLabel: 'Mar 01, 2027',
        isoDate: '2027-03-01',
        sectionNumber: '9.1',
        clauseId: 'lsec-5',
        critical: false,
        type: 'deliverable',
      },
      {
        id: 'lobl-3',
        party: 'them',
        title: 'Annual Operating Expense Statement',
        description: 'Deliver itemized reconciliation of prior year NNN expenses and taxes.',
        dueLabel: 'Mar 31, 2028',
        isoDate: '2028-03-31',
        sectionNumber: '1.2',
        clauseId: 'lsec-1',
        critical: false,
        type: 'compliance',
      },
      {
        id: 'lobl-4',
        party: 'me',
        title: 'Lease Surrender / Renewal Decision',
        description: 'Avoid 200% holdover rate by confirming move-out logistics or signing renewal addendum.',
        dueLabel: 'Dec 01, 2029',
        isoDate: '2029-12-01',
        sectionNumber: '4.3',
        clauseId: 'lsec-3',
        critical: true,
        type: 'notice',
      },
    ],
    scenarios: [
      {
        id: 'lscn-1',
        question: 'What if we raise a Series A funding round?',
        riskImplication: 'high',
        answers: {
          plain:
            'Because selling 25%+ of voting stock counts as an "assignment," the landlord could technically demand approval or even terminate your lease right when you close funding.',
          business:
            'Must be fixed before signature. Investors routinely flag deemed-assignment clauses during diligence.',
          legal:
            'Section 6.1 defines cumulative 25% voting-stock transfers as prohibited assignments lacking Permitted Transfer exemptions.',
        },
        citations: [{ clauseId: 'lsec-4', sectionNumber: '§6.1', label: 'Subleasing & Change of Control' }],
        keywords: ['funding', 'series a', 'investor', 'acquisition', 'merger', 'stock', 'equity'],
      },
      {
        id: 'lscn-2',
        question: 'What if our next office move slips by 2 weeks?',
        riskImplication: 'high',
        answers: {
          plain:
            'You would pay double rent for those two weeks (~$9,900 extra) AND could be sued for any losses the landlord claims from delaying the next tenant.',
          business:
            'Negotiate the 125% short-term buffer before committing to a hard move-out date.',
          legal:
            'Section 4.3 imposes 200% holdover Base Rent prorated daily plus consequential damages indemnification.',
        },
        citations: [{ clauseId: 'lsec-3', sectionNumber: '§4.3', label: 'Holdover Penalty Rate' }],
        keywords: ['move', 'late', 'holdover', 'expire', 'delay', 'rent'],
      },
    ],
    versionDiffs: [
      {
        id: 'ldiff-1',
        clauseId: 'lsec-3',
        sectionNumber: '4.3',
        clauseTitle: 'Holdover Penalty Rate',
        meaningShiftTitle: 'Meaning Shift Alert: 200% Penalty Reduced to 125% Buffer',
        meaningShiftSeverity: 'high',
        meaningShiftExplanation:
          'Cutting holdover rent from 200% to 125% for the first 60 days and deleting consequential damages eliminates catastrophic move-out slippage risk.',
        draftDateOriginal: 'Harborview Original Draft',
        draftDateRevised: 'ClauseLens Counter-Proposal',
        originalParagraph:
          'Tenant shall pay 200% of Base Rent and indemnify Landlord for all consequential damages.',
        revisedParagraph:
          'Tenant shall pay 125% of Base Rent for the first 60 days (150% thereafter), without consequential damages during that buffer.',
        tokens: [
          { text: 'Tenant shall pay ', type: 'same' },
          { text: '200% ', type: 'removed' },
          { text: '125% ', type: 'added' },
          { text: 'of Base Rent ', type: 'same' },
          { text: 'for the first 60 days (150% thereafter) ', type: 'added' },
          { text: 'and indemnify Landlord for all consequential damages.', type: 'removed' },
          { text: 'without consequential damages during that buffer.', type: 'added' },
        ],
      },
    ],
    signatureBlock: {
      partyAName: 'Marcus Sterling',
      partyATitle: 'Managing Director, Harborview Tower LLC',
      partyBName: 'Authorized Officer',
      partyBTitle: 'CEO, Kinetic BioLabs, Inc.',
    },
  },
];

export const DEFAULT_CONTRACT = SAMPLE_CONTRACTS[0];
