
export interface MucDoThanhThao {
  ten: string;
  kyHieu: string;
  moTa: string;
  nhiemVu: string;
  tuChu: string;
  lopApDung: string[];
}

export interface NangLucThanhPhan {
  ma: string;
  ten: string;
  moTa: string;
  chiSoTheoLop: Record<string, string[]>;
}

export interface MienNangLuc {
  ma: string;
  ten: string;
  moTaTongQuat: string;
  nangLucThanhPhan: NangLucThanhPhan[];
}

export interface KhungNLSData {
  thongTu: string;
  congVan3456: string;
  congVan405: string;
  mucDoThanhThao: Record<string, MucDoThanhThao>;
  mienNangLuc: MienNangLuc[];
}

export type SubjectType = 
  | 'Tin học' 
  | 'Toán' | 'Vật lý' | 'Hóa học' | 'Sinh học' | 'Khoa học tự nhiên'
  | 'Ngữ văn' | 'Tiếng Anh' | 'Lịch sử' | 'Địa lý' | 'GDCD' | 'Khoa học xã hội'
  | 'Công nghệ' | 'Âm nhạc' | 'Mỹ thuật' | 'Thể dục' | 'Hoạt động trải nghiệm';

export type GradeType = 
  | 'Lớp 1' | 'Lớp 2' 
  | 'Lớp 3' | 'Lớp 4' | 'Lớp 5' 
  | 'Lớp 6' | 'Lớp 7' 
  | 'Lớp 8' | 'Lớp 9' 
  | 'Lớp 10' | 'Lớp 11' | 'Lớp 12';

// New types for the AIOMT-style app
export interface ProcessingConfig {
  insertObjectives: boolean;
  insertMaterials: boolean;
  insertActivities: boolean;
  appendTable: boolean;
}

export interface GeneratedNLSContent {
  objectives_addition: string;
  materials_addition: string;
  activities_integration: Array<{
    anchor_text: string; // Text to find in the doc to insert after
    content: string;     // NLS content to insert
  }>;
  appendix_table: string; // Markdown or text for the table
}

export interface AppState {
  file: File | null;
  subject: SubjectType | '';
  grade: GradeType | '';
  encodedCompetencies: string; // New field for manually entered codes
  isProcessing: boolean;
  logs: string[];
  config: ProcessingConfig;
  result: {
    fileName: string;
    blob: Blob;
  } | null;
}

// Added missing AppConfig interface to resolve the "Module has no exported member 'AppConfig'" error
export interface AppConfig {
  summary: {
    app_name: string;
    app_slogan: string;
    app_type: string;
    short_description: string;
    target_user: string;
    main_goal: string;
  };
  header_ui: {
    title: { text: string; style: string; size: string };
    subtitle: { text: string };
    theme: { background: { value: string } };
    layout: {
      min_height: string;
      vertical_align: string;
      margin_bottom: string;
    };
  };
  fields: Array<{
    id: string;
    label: string;
    type: string;
    default_value?: string;
    required?: boolean;
    options?: string[];
    collapsible?: boolean;
    placeholder?: string;
  }>;
}
