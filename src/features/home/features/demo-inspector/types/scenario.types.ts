export interface DemoParagraph {
  sectionId: number;
  label: string;
  text: string;
  highlight?: boolean;
}

export interface DemoCitation {
  id: number;
  page: number;
  label: string;
  sectionId: number;
}

export interface DemoFact {
  label: string;
  value: string;
}

export interface DemoScenario {
  id: string;
  category: string;
  filename: string;
  pages: number;
  question: string;
  document: {
    heading: string;
    subheading: string;
    paragraphs: DemoParagraph[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  };
  answer: {
    text: string;
    citations: DemoCitation[];
    keyFacts: DemoFact[];
  };
}
