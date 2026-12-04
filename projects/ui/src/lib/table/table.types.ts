export type NoahTableVariant = 'default' | 'list' | 'key-value';
export type NoahTableDensity = 'compact' | 'comfortable';

export type NoahTableHeader = string | {
  label: string;
  srOnly?: boolean;
  span?: number;
};

export type NoahTableCell = string | number | null | undefined | {
  text: string;
  title?: string;
  warning?: boolean;
  stamp?: string;
  route?: string | string[];
  className?: string;
  wrap?: boolean;
};

export interface NoahTableRow {
  key?: string | number;
  cells: NoahTableCell[];
  className?: string;
}

export interface NoahTableField {
  label: string;
  value: string | number | null | undefined;
  colspan?: number;
}

export type NoahTableFieldRow = NoahTableField | NoahTableField[];
