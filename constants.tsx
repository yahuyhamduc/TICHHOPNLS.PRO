
import { AppConfig } from './types';

export const APP_CONFIG: AppConfig = {
  summary: {
    app_name: "SOẠN KẾ HOẠCH BÀI DẠY TÍCH HỢP NĂNG LỰC SỐ",
    app_slogan: "BỨT PHÁ GIẢNG DẠY - LÀM CHỦ KỶ NGUYÊN SỐ",
    app_type: "Content App V110 [NO API KEY]",
    short_description: "Content App Max Token.",
    target_user: "Elite User",
    main_goal: "Content Dominance"
  },
  header_ui: {
    title: { text: "SOẠN KẾ HOẠCH BÀI DẠY TÍCH HỢP NĂNG LỰC SỐ", style: "Neon Dynamic", size: "Massive (4xl+)" },
    subtitle: { text: "Giải pháp AI tối ưu hóa giáo án theo định hướng năng lực số 4.0" },
    theme: { background: { value: "Deep Cosmic Black" } },
    layout: {
      min_height: "33vh",
      vertical_align: "center",
      margin_bottom: "3rem"
    }
  },
  fields: [
    { 
      id: "current_topic_display", 
      label: "🔥 CHỦ ĐỀ CHÍNH (MAIN TOPIC)", 
      type: "static_highlight", 
      default_value: "XÂY DỰNG KẾ HOẠCH BÀI DẠY TÍCH HỢP NĂNG LỰC SỐ",
      required: true
    },
    { 
      id: "target_audience", 
      label: "🎯 ĐỐI TƯỢNG HỌC SINH", 
      type: "select", 
      required: true,
      options: ["Tiểu học (Lớp 1-5)", "THCS (Lớp 6-9)", "THPT (Lớp 10-12)", "Giáo dục thường xuyên", "Khối chuyên/Năng khiếu"]
    },
    { 
      id: "writing_tone", 
      label: "🎭 TÔNG GIỌNG TRÌNH BÀY", 
      type: "select", 
      required: true,
      options: ["Chuyên gia/Hàn lâm", "Truyền cảm hứng", "Hiện đại/Công nghệ", "Thân thiện/Dễ hiểu", "Nghiêm túc/Sắc bén"]
    },
    {
      id: "mon_hoc_bac_hoc",
      label: "📚 MÔN HỌC & LĨNH VỰC",
      type: "luxury_chips_mega",
      collapsible: true,
      options: ["Toán học", "Ngữ văn", "Tiếng Anh", "Vật lý", "Hóa học", "Sinh học", "Lịch sử & Địa lý", "Tin học", "KHTN", "GD Kinh tế & Pháp luật"]
    },
    {
      id: "nang_luc_so_target",
      label: "⚡ NĂNG LỰC SỐ TRỌNG TÂM",
      type: "luxury_chips_mega",
      collapsible: true,
      options: ["Khai thác thông tin & Dữ liệu", "Giao tiếp & Cộng tác số", "Sáng tạo nội dung số", "An toàn & Bảo mật số", "Giải quyết vấn đề số", "Tư duy máy tính"]
    },
    {
      id: "digital_tools",
      label: "🛠️ CÔNG CỤ SỐ TÍCH HỢP",
      type: "luxury_chips_mega",
      collapsible: true,
      options: ["Canva/Thiết kế đồ họa", "Kahoot/Quizizz/Trò chơi", "Padlet/Bảng cộng tác", "Google Workspace/Office 365", "AI Tools (ChatGPT/Gemini)", "Mô phỏng/Thí nghiệm ảo"]
    },
    {
      id: "teaching_method",
      label: "💡 PHƯƠNG PHÁP DẠY HỌC",
      type: "luxury_chips_mega",
      collapsible: true,
      options: ["Dạy học dự án (PBL)", "Lớp học đảo ngược", "Học qua trò chơi", "Dạy học khám phá", "Trạm & Mảnh ghép", "STEAM/STEM integration"]
    },
    { 
      id: "user_custom_request", 
      label: "✏️ YÊU CẦU CHI TIẾT RIÊNG", 
      type: "textarea", 
      placeholder: "Ví dụ: Nhấn mạnh vào kỹ năng làm việc nhóm, yêu cầu xuất bảng tiêu chí đánh giá Rubric..." 
    }
  ]
};

export const INITIAL_SUGGESTIONS = [
  "Soạn bài 'Cơ thể người' tích hợp mô phỏng 3D",
  "Dạy học dự án 'Môi trường xanh' với Padlet",
  "Ôn tập lịch sử bằng dòng thời gian tương tác Canva",
  "Ứng dụng AI trong sửa lỗi sai Ngữ văn",
  "Thiết kế trò chơi Quizizz cho môn Vật lý 10",
  "Tổ chức lớp học đảo ngược cho môn Tiếng Anh",
  "Xây dựng tiêu chí đánh giá năng lực số học sinh",
  "Tích hợp an toàn mạng trong bài học GDCD",
  "Thí nghiệm hóa học ảo với Crocodile Chemistry",
  "Phát triển tư duy máy tính qua lập trình Scratch"
];
