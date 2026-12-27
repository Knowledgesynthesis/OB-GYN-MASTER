export interface Source { id: string; label: string; year: number; url: string; note?: string }
export type SourceId = string;

export interface Block {
  title: string;
  /** "- " lines become a list; **bold**; [[playbook-id]] links */
  body: string;
  src: SourceId[];
  /** marks a number that practice varies on */
  varies?: boolean;
}

export interface Playbook {
  id: string;
  /** the scenario it belongs to, when there is one */
  scenario?: string;
  name: string;
  short: string;
  hue: number;
  icon: string;
  oneLiner: string;
  /** the sequence a team runs, in order */
  sequence: string[];
  blocks: Block[];
  /** figures worth knowing by heart */
  numbers: { label: string; value: string; src: SourceId[] }[];
  traps: string[];
  src: SourceId[];
}

export interface Question {
  id: string;
  topic: string;
  stem: string;
  choices: string[];
  answer: number;
  why: string;
  src: SourceId[];
}
