export type ProposalDirection =
  | "classic"
  | "modern"
  | "artistic";

export interface DesignProposal {
  id: string;
  title: string;
  direction: ProposalDirection;
  summary: string;
  designDetails: string[];
  estimatedWeight: string;
  estimatedBudget: string;
}