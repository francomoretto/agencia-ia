export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface ProblemCard {
  icon: string;
  title: string;
  description: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface UseCase {
  industry: string;
  title: string;
  before: { value: string; label: string };
  after: { value: string; label: string };
}

export interface FAQItem {
  question: string;
  answer: string;
}
