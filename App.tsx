
import React, { useState } from 'react';
import { 
  FileUp, Wand2, FileCheck, Info, Download, 
  Layout, BookOpen, GraduationCap, Sparkles, Zap, ChevronRight, Hash,
  Star, Heart, ShieldCheck, ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppState, SubjectType, GradeType } from './types';
import { extractTextFromDocx, createIntegrationTextPrompt } from './utils';
import { generateCompetencyIntegration } from './services/geminiService';
import { injectContentIntoDocx } from './services/docxManipulator';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activationCode, setActivationCode] = useState('');
  const [loginError, setLoginError] = useState('');

  const [state, setState] = useState<AppState>({
    file: null,
    subject: '',
    grade: '',
    encodedCompetencies: '',
    isProcessing: false,
    logs: [],
    config: {
      insertObjectives: true,
      insertMaterials: true,
      insertActivities: true,
      appendTable: true
    },
    result: null
  });

  const handleActivation = (e: React.FormEvent) => {
    e.preventDefault();
    if (activationCode.trim().toUpperCase() === "GIAHUYAI") {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Mã kích hoạt không chính xác. Vui lòng thử lại!');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.name.endsWith('.docx')) {
      setState(prev => ({ 
        ...prev, 
        file, 
        result: null, 
        logs: [`✓ Đã tải lên: ${file.name}`] 
      }));
    } else {
        alert("Vui lòng chọn file Word (.docx)");
    }
  };

  const addLog = (msg: string) => {
    setState(prev => ({ ...prev, logs: [...prev.logs, msg] }));
  };

  const handleProcess = async () => {
    if (!state.file || !state.subject || !state.grade) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    setState(prev => ({ 
        ...prev, 
        isProcessing: true, 
        logs: ["🚀 Khởi động quy trình xử lý thông minh..."] 
    }));

    try {
      addLog("Đang đọc và phân tích cấu trúc file...");
      const textContext = await extractTextFromDocx(state.file);
      if (!textContext || textContext.length < 50) {
          throw new Error("File không có nội dung văn bản để xử lý.");
      }

      addLog("Đang kích hoạt AI Teacher Assistant...");
      const prompt = createIntegrationTextPrompt(textContext, state.subject, state.grade, state.encodedCompetencies);
      
      const generatedContent = await generateCompetencyIntegration(prompt);
      addLog("✓ AI đã thiết kế xong kịch bản Năng lực số.");

      addLog("Đang tích hợp nội dung vào file gốc (Giữ nguyên định dạng)...");
      const newBlob = await injectContentIntoDocx(state.file, generatedContent, addLog);
      
      setState(prev => ({ 
        ...prev, 
        isProcessing: false, 
        result: {
            fileName: `NLS_${state.file?.name}`,
            blob: newBlob
        },
        logs: [...prev.logs, "✨ Thành công! File của bạn đã sẵn sàng."] 
      }));

    } catch (error) {
      addLog(`❌ Lỗi: ${error instanceof Error ? error.message : "Unknown error"}`);
      setState(prev => ({ ...prev, isProcessing: false }));
    }
  };

 if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#f0f7ff] flex items-center justify-center p-4 relative overflow-hidden font-sans">
        {/* Decorative Floating Elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-[10%] text-blue-200 opacity-40"
          >
            <Sparkles size={40} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-40 right-[15%] text-purple-200 opacity-40"
          >
            <Star size={32} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 left-[5%] text-pink-200 opacity-40"
          >
            <Heart size={36} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 25, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 right-[10%] text-emerald-200 opacity-40"
          >
            <GraduationCap size={44} />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-2xl shadow-blue-200/50 border border-white/50 relative z-10"
        >
          <div className="text-center mb-10 text-[#ef17bc]">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-3xl flex items-center justify-center shadow-xl shadow-blue-200 mx-auto mb-6"
            >
              <GraduationCap className="text-white w-10 h-10" />
            </motion.div>
            <h1 className="text-3xl font-black text-[#d813eb] tracking-tight mb-2 uppercase text-center">SOẠN KẾ HOẠCH BÀI DẠY TÍCH HỢP NĂNG LỰC SỐ PRO</h1>
            <p className="text-blue-600 font-bold text-lg mb-4">Thầy Gia Huy chào mừng bạn đến với AI soạn giảng thông minh</p>
            <p className="text-slate-500 font-medium">Nhập mã kích hoạt để truy cập hệ thống</p>
          </div>

          <form onSubmit={handleActivation} className="space-y-8">
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="activationCode" className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Mã kích hoạt</label>
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    <ShieldCheck size={20} />
                  </div>
                  <input 
                    type="text"
                    name="activationCode"
                    id="activationCode"
                    value={activationCode}
                    onChange={(e) => setActivationCode(e.target.value)}
                    placeholder="Nhập mã kích hoạt..."
                    className="w-full pl-14 pr-5 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-blue-400 outline-none transition-all font-bold text-slate-700"
                  />
                </div>
                {loginError && (
                  <motion.p 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs text-pink-500 font-bold ml-2"
                  >
                    {loginError}
                  </motion.p>
                )}
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl font-black text-xl shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
            >
              VÀO HỆ THỐNG
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 p-4 md:p-8 flex flex-col items-center pb-20 font-sans">
      <div className="w-full max-w-6xl animate-fade-in">
        
        {/* Modern Header */}
        <header className="mb-12 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-50 -z-10"></div>
          <div className="inline-flex items-center justify-center p-3 bg-white border border-primary-100 rounded-2xl mb-6 shadow-xl shadow-primary-100/50">
            <Sparkles className="w-8 h-8 text-primary-600" />
          </div>
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            KẾ HOẠCH BÀI DẠY <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">TÍCH HỢP NĂNG LỰC SỐ</span> Pro
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Trợ lý AI tích hợp Năng lực số vào Kế hoạch bài dạy. <br/>
            Tự động, Thông minh và Giữ nguyên định dạng gốc.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Action Area */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Input Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl shadow-primary-900/5 border border-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="w-32 h-32 text-primary-600" />
              </div>

              <div className="relative z-10 space-y-6">
                 <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent-500" /> Thiết lập Bài dạy
                 </h3>

                 <div className="grid grid-cols-2 gap-5">
                     <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Môn học</label>
                        <select 
                            className="w-full p-4 rounded-xl border-2 border-primary-50 bg-primary-50/50 focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-slate-700 font-medium appearance-none"
                            value={state.subject}
                            onChange={(e) => setState(prev => ({...prev, subject: e.target.value as SubjectType}))}
                        >
                            <option value="">Chọn môn học...</option>
                            <option value="Toán">Toán học</option>
                            <option value="Vật lý">Vật lý</option>
                            <option value="Hóa học">Hóa học</option>
                            <option value="Sinh học">Sinh học</option>
                            <option value="Khoa học tự nhiên">KHTN</option>
                            <option value="Ngữ văn">Ngữ văn</option>
                            <option value="Tiếng Anh">Tiếng Anh</option>
                            <option value="Tin học">Tin học</option>
                            <option value="Lịch sử">Lịch sử</option>
                            <option value="Địa lý">Địa lý</option>
                            <option value="GDCD">GDCD</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Khối lớp</label>
                        <select 
                            className="w-full p-4 rounded-xl border-2 border-primary-50 bg-primary-50/50 focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-slate-700 font-medium appearance-none"
                            value={state.grade}
                            onChange={(e) => setState(prev => ({...prev, grade: e.target.value as GradeType}))}
                        >
                            <option value="">Chọn khối...</option>
                            <option value="Lớp 6">Lớp 6 (TC1)</option>
                            <option value="Lớp 7">Lớp 7 (TC1)</option>
                            <option value="Lớp 8">Lớp 8 (TC2)</option>
                            <option value="Lớp 9">Lớp 9 (TC2)</option>
                            <option value="Lớp 10">Lớp 10 (NC1)</option>
                            <option value="Lớp 11">Lớp 11 (NC1)</option>
                            <option value="Lớp 12">Lớp 12 (NC1)</option>
                        </select>
                     </div>
                 </div>

                 {/* New Encoded Competencies Field */}
                 <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-2">
                      <Hash className="w-4 h-4 text-primary-500" /> Năng lực số dự kiến (Mã hoá)
                    </label>
                    <textarea 
                        className="w-full p-4 rounded-xl border-2 border-primary-50 bg-primary-50/50 focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all outline-none text-slate-700 font-mono text-sm min-h-[80px]"
                        placeholder="Ví dụ: 1.1.TC1, 2.4.TC2, 3.1.NC1..."
                        value={state.encodedCompetencies}
                        onChange={(e) => setState(prev => ({...prev, encodedCompetencies: e.target.value}))}
                    />
                    <p className="text-[10px] text-slate-400 italic">Nhập các mã năng lực bạn muốn AI ưu tiên tích hợp (ngăn cách bởi dấu phẩy).</p>
                 </div>

                 {/* Upload Zone */}
                 <div className="mt-6">
                    <label className={`relative flex flex-col items-center justify-center w-full h-48 rounded-2xl border-3 border-dashed transition-all cursor-pointer group/upload overflow-hidden
                        ${state.file 
                            ? 'border-primary-400 bg-primary-50' 
                            : 'border-slate-200 bg-slate-50 hover:bg-white hover:border-primary-300 hover:shadow-lg'
                        }`}
                    >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center z-10">
                            {state.file ? (
                                <>
                                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md mb-3 text-primary-600">
                                        <FileCheck className="w-8 h-8" />
                                    </div>
                                    <p className="text-lg font-bold text-primary-800">{state.file.name}</p>
                                    <p className="text-sm text-primary-600">Click để thay đổi file khác</p>
                                </>
                            ) : (
                                <>
                                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 text-slate-400 group-hover/upload:text-primary-500 group-hover/upload:scale-110 transition-transform">
                                        <FileUp className="w-7 h-7" />
                                    </div>
                                    <p className="mb-2 text-sm text-slate-500 font-medium">
                                        <span className="font-bold text-slate-700">TẢI LÊN KẾ HOẠCH BÀI DẠY (.docx)</span>
                                    </p>
                                    <p className="text-xs text-slate-400">Hỗ trợ MathType, OLE & Hình ảnh</p>
                                </>
                            )}
                        </div>
                        <input type="file" accept=".docx" className="hidden" onChange={handleFileChange} />
                        
                        {/* Decorative background gradient on hover */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary-100/0 via-primary-100/0 to-primary-100/30 opacity-0 group-hover/upload:opacity-100 transition-opacity pointer-events-none"/>
                    </label>
                 </div>

                 {/* Action Button */}
                 <button
                  disabled={!state.file || state.isProcessing}
                  onClick={handleProcess}
                  className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] ${
                    !state.file || state.isProcessing 
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50'
                  }`}
                >
                  {state.isProcessing ? (
                    <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Đang xử lý...</>
                  ) : (
                    <><Wand2 className="w-5 h-5" /> Tích hợp Năng lực số ngay</>
                  )}
                </button>
              </div>
            </div>
            
            {/* Success Result Card */}
            {state.result && (
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-primary-100 animate-slide-up flex flex-col md:flex-row items-center gap-6">
                 <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                    <Sparkles className="w-8 h-8" />
                 </div>
                 <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-bold text-slate-800">Xử lý hoàn tất!</h3>
                    <p className="text-slate-500">File giáo án mới đã được tích hợp đầy đủ mã NLS và Phụ lục.</p>
                 </div>
                 <button 
                    onClick={() => {
                       if (state.result) {
                          const url = URL.createObjectURL(state.result.blob);
                          const a = document.createElement('a');
                          a.href = url; a.download = state.result.fileName; a.click();
                       }
                    }}
                    className="whitespace-nowrap px-8 py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg hover:-translate-y-1"
                 >
                    <Download className="w-4 h-4" /> Tải về máy
                 </button>
              </div>
            )}
          </div>

          {/* Sidebar / Logs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
             <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden min-h-[400px]">
                {/* Decorative blobs */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-500 rounded-full blur-3xl opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-500 rounded-full blur-3xl opacity-20"></div>

                <h3 className="font-bold text-primary-300 mb-6 flex items-center gap-2 uppercase text-xs tracking-[0.2em] relative z-10">
                  <Info className="w-4 h-4" /> Nhật ký hệ thống
                </h3>
                
                <div className="space-y-4 font-mono text-sm max-h-[400px] overflow-y-auto custom-scrollbar relative z-10 pr-2">
                   {state.logs.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-48 text-slate-600">
                          <Layout className="w-8 h-8 mb-2 opacity-50" />
                          <p>Sẵn sàng xử lý...</p>
                      </div>
                   ) : (
                      state.logs.map((log, i) => (
                         <div key={i} className="flex gap-3 animate-fade-in group">
                            <span className="text-primary-500 mt-0.5 opacity-50 group-hover:opacity-100 transition-opacity">➜</span>
                            <span className={log.includes("Lỗi") ? "text-red-400" : "text-slate-300"}>{log}</span>
                         </div>
                      ))
                   )}
                   {state.isProcessing && (
                       <div className="flex gap-1 items-center text-primary-400 animate-pulse">
                           <span className="w-1.5 h-1.5 bg-primary-400 rounded-full"></span>
                           <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animation-delay-200"></span>
                           <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animation-delay-400"></span>
                       </div>
                   )}
                </div>
             </div>

             <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-accent-500" /> 
                    Góc sư phạm
                </h4>
                <div className="space-y-3">
                    {[
                        "Tự động tìm vị trí 'Mục tiêu', 'Thiết bị' để chèn.",
                        "Gợi ý công cụ số phù hợp đặc thù môn học.",
                        "Tạo bảng phụ lục đối chiếu mã NLS cuối bài.",
                        "Giữ nguyên 100% công thức MathType và hình ảnh."
                    ].map((item, i) => (
                        <div key={i} className="flex gap-3 text-sm text-slate-600">
                            <ChevronRight className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                            {item}
                        </div>
                    ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
