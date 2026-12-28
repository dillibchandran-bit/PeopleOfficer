export interface SeoTakeaway {
  lead: string;
  body: string;
}

export interface SeoLabeledPoint {
  lead: string;
  body: string;
}

export interface SeoTableData {
  headers: string[];
  rows: string[][];
  numericCols?: number[]; // column indices aligned right with tabular-nums
  boldLastCol?: boolean;
}

export interface SeoDualCard {
  heading: string;
  items: SeoLabeledPoint[];
}

export interface SeoScenarioMetric {
  label: string;
  value: string;
  sublabel: string;
  tone?: 'default' | 'amber' | 'blue' | 'teal';
}

export interface ToolSeoGuideData {
  toolId: string;
  /** Element 1: 50–100 word direct declarative summary placed immediately after H1 */
  overviewSummary: string;
  /** Element 2: 3–5 bold lead-in executive takeaways above the calculator */
  executiveTakeaways: SeoTakeaway[];
  /** Element 3: Technical definition, scope & breakdown table */
  definitionHeading: string;
  definitionParagraphs: string[];
  definitionTable: SeoTableData;
  /** Element 4: Strategic value & US market drivers */
  driversHeading: string;
  driversIntro: string;
  driversPoints: SeoLabeledPoint[];
  /** Element 5: Key US geographic hubs, corridors & platforms */
  hubsHeading: string;
  hubsIntro: string;
  hubsTable: SeoTableData;
  platformsNote: string;
  /** Element 6: Timelines, reporting cadences & lifecycle stages */
  cyclesHeading: string;
  cyclesIntro: string;
  cyclesCards: [SeoDualCard, SeoDualCard];
  /** Element 7: Target audience & stakeholder alignment */
  stakeholdersHeading: string;
  stakeholdersTable: SeoTableData;
  /** Element 8: Step-by-step implementation blueprint */
  implementationHeading: string;
  prerequisites: SeoLabeledPoint[];
  executionSteps: string[];
  codeFilename: string;
  codeSnippet: string;
  qualityChecksTable: SeoTableData;
  /** Element 9: Primary benefits, ROI & strategic upside */
  benefitsHeading: string;
  benefitsPoints: SeoLabeledPoint[];
  /** Element 10: Friction points, cost distortions & risks */
  risksHeading: string;
  risksPoints: SeoLabeledPoint[];
  /** Element 11: Comparative breakdown vs sibling metrics */
  comparisonHeading: string;
  comparisonIntro: string;
  comparisonTable: SeoTableData;
  /** Element 12: Industry expert perspectives & counter-arguments */
  expertsHeading: string;
  expertsDebates: Array<{ heading: string; body: string }>;
  /** Element 13: Real-world concrete US scenario */
  scenarioHeading: string;
  scenarioContext: string;
  scenarioMetrics: SeoScenarioMetric[];
  scenarioFinding: string;
  /** Element 14: Emerging topics, modern stacks & current shifts */
  emergingHeading: string;
  emergingPoints: SeoLabeledPoint[];
  /** Element 15: Future trends & long-term trajectory */
  futureHeading: string;
  futureIntro: string;
  futurePoints: SeoLabeledPoint[];
  /** Element 17: Wrap-up & actionable next steps */
  nextStepsSummary: string;
  nextStepsList: string[];
  /** Optional custom short labels for right-hand sticky TOC */
  tocLabels?: {
    comparison?: string;
    scenario?: string;
  };
}
