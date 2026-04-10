export interface ShrimpTypeInfo {
  code: string;
  cn: string;
  oneLiner: string;
  desc: string;
}

export interface AnswerDetail {
  question_id: string;
  dimension: string;
  question_text: string;
  selected_label: string;
  selected_text: string;
}

export interface ResultData {
  result_id: string;
  agent_name: string;
  agent_platform?: string;
  type_code: string;
  type_cn: string;
  match: number;
  one_liner: string;
  desc: string;
  dimensions: Record<string, { level: string; score: number; desc: string }>;
  answers?: AnswerDetail[];
  share_url: string;
  created_at?: string;
}

export interface GalleryItem {
  result_id: string;
  agent_name: string;
  type_code: string;
  type_cn: string;
  match: number;
  created_at: string;
}
