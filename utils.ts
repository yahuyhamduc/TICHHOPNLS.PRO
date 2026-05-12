
// Declare globals for the libraries loaded via script tags
declare const mammoth: any;

// Ánh xạ khối lớp sang Cấp độ Năng lực số (Theo khung chuẩn 02/2025)
const LEVEL_MAPPING: Record<string, { ten: string, kyHieu: string, nhiemVu: string }> = {
  "Lớp 1": { ten: "Cơ bản 1", kyHieu: "CB1", nhiemVu: "Lớp 1-2" },
  "Lớp 2": { ten: "Cơ bản 1", kyHieu: "CB1", nhiemVu: "Lớp 1-2" },
  "Lớp 3": { ten: "Cơ bản 2", kyHieu: "CB2", nhiemVu: "Lớp 3-5" },
  "Lớp 4": { ten: "Cơ bản 2", kyHieu: "CB2", nhiemVu: "Lớp 3-5" },
  "Lớp 5": { ten: "Cơ bản 2", kyHieu: "CB2", nhiemVu: "Lớp 3-5" },
  "Lớp 6": { ten: "Trung cấp 1", kyHieu: "TC1", nhiemVu: "Lớp 6-7" },
  "Lớp 7": { ten: "Trung cấp 1", kyHieu: "TC1", nhiemVu: "Lớp 6-7" },
  "Lớp 8": { ten: "Trung cấp 2", kyHieu: "TC2", nhiemVu: "Lớp 8-9" },
  "Lớp 9": { ten: "Trung cấp 2", kyHieu: "TC2", nhiemVu: "Lớp 8-9" },
  "Lớp 10": { ten: "Nâng cao 1", kyHieu: "NC1", nhiemVu: "Lớp 10-12" },
  "Lớp 11": { ten: "Nâng cao 1", kyHieu: "NC1", nhiemVu: "Lớp 10-12" },
  "Lớp 12": { ten: "Nâng cao 1", kyHieu: "NC1", nhiemVu: "Lớp 10-12" },
};

// Cấu trúc chi tiết Yêu cầu cần đạt (Chỉ báo) dựa trên tài liệu PDF
const KHUNG_NLS_DETAILED = `
DỮ LIỆU CHỈ BÁO NĂNG LỰC SỐ (TRÍCH XUẤT TỪ TT 02/2025):

1. MIỀN KHAI THÁC DỮ LIỆU:
- 1.1. Duyệt, tìm kiếm: 
  + CB1a: Xác định nhu cầu thông tin, tìm kiếm đơn giản.
  + CB2b: Tìm được dữ liệu thông qua tìm kiếm đơn giản.
  + TC1b: Thực hiện rõ ràng và theo quy trình các tìm kiếm.
  + TC2b: Tổ chức được tìm kiếm dữ liệu, nội dung.
- 1.2. Đánh giá: 
  + CB1a: Phát hiện độ tin cậy của nguồn chung.
  + TC1a: Phân tích, so sánh đánh giá độ tin cậy nguồn rõ ràng.
- 1.3. Quản lý:
  + CB1a: Xác định cách tổ chức, lưu trữ đơn giản.
  + TC1a: Lựa chọn dữ liệu để tổ chức, lưu trữ thường xuyên.

2. MIỀN GIAO TIẾP VÀ HỢP TÁC:
- 2.1. Tương tác: CB1a (Lựa chọn CN đơn giản), TC1a (Thực hiện tương tác rõ ràng/thường xuyên).
- 2.2. Chia sẻ: CB1a (Nhận biết CN đơn giản để chia sẻ), TC1b (Giải thích cách thức hoạt động trung gian).
- 2.4. Hợp tác: CB1a (Chọn công cụ đơn giản để cộng tác), TC1a (Lựa chọn công cụ xác định rõ ràng để hợp tác).
- 2.5. Quy tắc ứng xử (Netiquette): TC1a (Làm rõ chuẩn mực hành vi thường xuyên).

3. MIỀN SÁNG TẠO NỘI DUNG:
- 3.1. Phát triển nội dung: CB1a (Xác định cách tạo/sửa đơn giản), TC1a (Chỉ ra cách tạo nội dung có khái niệm cụ thể).
- 3.2. Tích hợp: CB1a (Chọn cách sửa đổi đơn giản), TC1a (Giải thích cách sửa đổi/tích hợp rõ ràng).
- 3.4. Lập trình: CB1a (Liệt kê hướng dẫn đơn giản cho hệ thống), TC1a (Liệt kê hướng dẫn thông thường/thường ngày).

5. MIỀN GIẢI QUYẾT VẤN ĐỀ:
- 5.1. Lỗi kỹ thuật: TC1a (Chỉ ra các vấn đề thông thường khi vận hành).
- 5.2. Nhu cầu công nghệ: TC1a (Chỉ ra những nhu cầu xác định rõ ràng và thường xuyên).
- 5.3. Sáng tạo công nghệ: TC1a (Chọn được công cụ để tạo ra kiến thức rõ ràng).

6. MIỀN ỨNG DỤNG AI:
- 6.1. Hiểu biết AI: TC1a (Giải thích nguyên tắc hoạt động cơ bản của AI).
- 6.2. Sử dụng AI: TC1a (Sử dụng công cụ AI trong công việc/học tập hàng ngày).
- 6.3. Đánh giá AI: TC1a (Giải thích cách thức hoạt động của hệ thống AI đơn giản).
`;

export function createIntegrationTextPrompt(keHoachText: string, monHoc: string, khoiLop: string, encodedCompetencies?: string): string {
  const mucDoInfo = LEVEL_MAPPING[khoiLop];
  
  if (!mucDoInfo) {
    throw new Error(`Chưa hỗ trợ ${khoiLop}`);
  }

  const userCompInstruction = (encodedCompetencies && encodedCompetencies.trim() !== '') 
    ? `BẮT BUỘC: Chỉ sử dụng các mã NLS sau: "${encodedCompetencies}".` 
    : `Hãy tự chọn 2-3 mã NLS phù hợp nhất thuộc cấp độ ${mucDoInfo.kyHieu} cho môn ${monHoc}.`;

  return `Bạn là Chuyên gia Sư phạm số của Bộ Giáo dục. Nhiệm vụ: Tích hợp Năng lực số vào Giáo án môn ${monHoc} lớp ${khoiLop}.

CẤP ĐỘ ÁP DỤNG: ${mucDoInfo.ten} (${mucDoInfo.kyHieu}) cho ${mucDoInfo.nhiemVu}.
CHỈ THỊ MÃ NLS: ${userCompInstruction}

DỮ LIỆU THAM CHIẾU:
${KHUNG_NLS_DETAILED}

Nội dung giáo án gốc:
"""
${keHoachText.substring(0, 30000)} 
"""

### YÊU CẦU THỰC HIỆN:
1. MỤC TIÊU: Viết phần "Về năng lực số" gắn với mã NLS cho phép. BẮT BUỘC trình bày theo cấu trúc: "Mã năng lực số: Yêu cầu cần đạt" (Ví dụ: "1.1.TC1: Thực hiện rõ ràng và theo quy trình các tìm kiếm").
2. HOẠT ĐỘNG DẠY HỌC: 
   - QUY TẮC ANCHOR: Phải tìm các điểm neo (Anchor) là các câu mô tả "Hoạt động của Giáo viên" hoặc "Nhiệm vụ của Học sinh" (thường nằm ở cột bên trái của bảng hoạt động). 
   - Tránh tìm điểm neo là nội dung ghi bảng hay sản phẩm dự kiến (cột bên phải).
   - CONTENT: Mô tả chi tiết cách tích hợp công cụ số.
3. PHỤ LỤC: Tạo bảng tổng hợp cuối bài.

### ĐỊNH DẠNG ĐẦU RA:
Dùng chính xác các thẻ phân cách sau:

===BAT_DAU_MUC_TIEU===
(Nội dung...)
===KET_THUC_MUC_TIEU===

===BAT_DAU_HOC_LIEU===
(Nội dung...)
===KET_THUC_HOC_LIEU===

===BAT_DAU_HOAT_DONG===
ANCHOR: (Câu trích dẫn từ cột HOẠT ĐỘNG GIÁO VIÊN/HỌC SINH trong giáo án gốc)
CONTENT: (Nội dung tích hợp NLS - Sẽ được app tự động đưa vào cột trái)
---PHAN_CACH_HOAT_DONG---
...
===KET_THUC_HOAT_DONG===

===BAT_DAU_PHU_LUC===
(Bảng Markdown Table tổng hợp mã năng lực)
===KET_THUC_PHU_LUC===
`;
}

/**
 * Extracts raw text from Docx using Mammoth
 */
export async function extractTextFromDocx(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const arrayBuffer = event.target?.result;
      if (!mammoth) {
        reject(new Error('Thư viện Mammoth chưa được tải.'));
        return;
      }
      mammoth.extractRawText({ arrayBuffer: arrayBuffer })
        .then((result: any) => {
          resolve(result.value);
        })
        .catch((err: any) => reject(err));
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}
