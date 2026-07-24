import React, { useState, useRef, useEffect, useMemo } from "react";
import { Send, BookOpen, GraduationCap, ScrollText, ArrowLeft, Check, X, Sparkles, ChevronRight, RotateCcw, Shuffle, SlidersHorizontal, Map, MapPin, Landmark, Clock, Network } from "lucide-react";
import { CHU_DE } from "./data_chu_de.js";
import { DONG_THOI_GIAN } from "./data_dong_thoi_gian.js";
import { SO_DO } from "./data_so_do.js";
import { BAN_DO } from "./data_ban_do.js";
import { DE_KIEM_TRA } from "./data_de_kiem_tra.js";

// ============ NỘI DUNG CHƯƠNG TRÌNH (SGK Lịch sử 10 - Kết nối tri thức) ============


// ============ DÒNG THỜI GIAN ============


// ============ SƠ ĐỒ KHỐI ============


// ============ DỮ LIỆU BẢN ĐỒ LỊCH SỬ ============


// ============ NGÂN HÀNG ĐỀ KIỂM TRA (theo cấu trúc THPT - CT 2018) ============
// Phần I: Trắc nghiệm nhiều lựa chọn | Phần II: Đúng/Sai | Phần III: Trả lời ngắn


// ============ GIA SƯ AI ============
const CHE_DO = {
  ngan_gon: { ten: "Giải thích ngắn gọn", mo_ta: "Trả lời súc tích, đúng trọng tâm" },
  ke_chuyen: { ten: "Kể chuyện sinh động", mo_ta: "Kể như một câu chuyện hấp dẫn, dễ nhớ" },
  socratic: { ten: "Luyện tư duy (Socratic)", mo_ta: "Đặt câu hỏi gợi mở để em tự suy luận" },
};

function heThongGiaSu(cheDo) {
  const base =
    "Bạn là gia sư môn Lịch sử lớp 10 theo bộ sách 'Kết nối tri thức với cuộc sống' của Việt Nam. " +
    "Chỉ trả lời trong phạm vi chương trình Lịch sử lớp 10 (7 chủ đề: Sử học; Vai trò Sử học; Văn minh thế giới cổ-trung đại; Các cuộc cách mạng công nghiệp; Văn minh Đông Nam Á; Các nền văn minh trên đất nước Việt Nam; Cộng đồng các dân tộc Việt Nam). " +
    "Nếu câu hỏi ngoài phạm vi, nhẹ nhàng kéo về nội dung lớp 10. Dùng tiếng Việt, xưng 'thầy/cô' và gọi học sinh là 'em'. Không dùng markdown, trả lời gọn.";
  const theo = {
    ngan_gon: " Trả lời thật ngắn gọn, đi thẳng trọng tâm, tối đa vài câu.",
    ke_chuyen: " Trình bày kiến thức như một câu chuyện sinh động, có bối cảnh và chi tiết đáng nhớ.",
    socratic: " KHÔNG đưa đáp án ngay. Hãy đặt 1-2 câu hỏi gợi mở dẫn dắt để em tự suy luận ra câu trả lời trước.",
  };
  return base + theo[cheDo];
}

// ============ GIAO DIỆN ============
const C = {
  nen: "#1a1410",
  giay: "#f0e6d2",
  giayMo: "#e3d5b8",
  muc: "#2b1e14",
  son: "#8b3a2f",
  sonSang: "#b5533f",
  vang: "#c9a24b",
  luc: "#3d5a45",
};

// Font chữ: FONT_DOC (sans-serif) hiển thị tiếng Việt rõ ràng, dễ đọc cho nội dung.
// FONT_TIEU_DE (serif) dùng cho logo và tiêu đề trang trí để giữ phong cách.
const FONT_DOC = "'Be Vietnam Pro', 'Segoe UI', 'Roboto', 'Helvetica Neue', system-ui, -apple-system, 'Noto Sans', Arial, sans-serif";
const FONT_TIEU_DE = "'Be Vietnam Pro', 'Segoe UI', system-ui, -apple-system, Arial, sans-serif";

// ============ TRỐNG ĐỒNG (SVG vẽ tay) ============
function TrongDong({ size = 240, quay = true }) {
  const cx = 200, cy = 200;
  // Chim Lạc cách điệu, bay ngược chiều kim đồng hồ quanh vành ngoài
  const chimLac = Array.from({ length: 14 }).map((_, i) => {
    const g = (i / 14) * 360;
    return (
      <g key={i} transform={`rotate(${g} ${cx} ${cy})`}>
        <g transform={`translate(${cx} 46)`}>
          <path d="M0 0 C 5 -3 11 -3 16 1 C 12 1 9 3 7 6 C 5 3 2 2 0 3 Z M0 3 C -4 5 -9 5 -13 3 C -9 3 -6 4 -4 6 C -2 5 -1 4 0 4 Z"
            fill={C.vang} opacity="0.9" />
          <circle cx="15" cy="0.5" r="1.6" fill={C.vang} />
        </g>
      </g>
    );
  });
  // Răng lược / vạch nhỏ ở một vành
  const rangLuoc = Array.from({ length: 48 }).map((_, i) => {
    const g = (i / 48) * 360;
    return <line key={i} x1={cx} y1={78} x2={cx} y2={88} stroke={C.vang} strokeWidth="1.4" opacity="0.55" transform={`rotate(${g} ${cx} ${cy})`} />;
  });
  // Tia mặt trời ở tâm
  const tia = Array.from({ length: 14 }).map((_, i) => {
    const g = (i / 14) * 360;
    return <path key={i} d={`M ${cx} ${cy - 20} L ${cx - 7} ${cy - 52} L ${cx + 7} ${cy - 52} Z`} fill={C.vang} transform={`rotate(${g} ${cx} ${cy})`} />;
  });

  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{ display: "block" }}>
      <defs>
        <radialGradient id="dong" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#3a2a1a" />
          <stop offset="70%" stopColor="#241a12" />
          <stop offset="100%" stopColor="#160f0a" />
        </radialGradient>
      </defs>
      <g style={quay ? { transformOrigin: "200px 200px", animation: "xoay 90s linear infinite" } : undefined}>
        <circle cx={cx} cy={cy} r="196" fill="url(#dong)" stroke={C.vang} strokeWidth="2" opacity="0.95" />
        {/* các vành đồng tâm */}
        {[176, 150, 132, 96, 66].map((r, i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={C.vang} strokeWidth="1.3" opacity="0.5" />
        ))}
        {/* vành chim Lạc */}
        {chimLac}
        {rangLuoc}
        {/* vành hoa văn chấm tròn */}
        {Array.from({ length: 36 }).map((_, i) => {
          const g = (i / 36) * 360, rad = (g * Math.PI) / 180;
          return <circle key={i} cx={cx + 114 * Math.cos(rad)} cy={cy + 114 * Math.sin(rad)} r="2.3" fill={C.vang} opacity="0.7" />;
        })}
        {/* mặt trời trung tâm */}
        <circle cx={cx} cy={cy} r="54" fill="none" stroke={C.vang} strokeWidth="1.3" opacity="0.6" />
        {tia}
        <circle cx={cx} cy={cy} r="18" fill={C.vang} />
        <circle cx={cx} cy={cy} r="10" fill="#241a12" />
      </g>
    </svg>
  );
}

// ============ MÀN KHỞI ĐỘNG (SPLASH) ============
function Splash({ onXong }) {
  useEffect(() => {
    const t = setTimeout(onXong, 3200);
    return () => clearTimeout(t);
  }, [onXong]);
  return (
    <div onClick={onXong} style={{ minHeight: "100vh", background: C.nen, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 20, textAlign: "center", fontFamily: FONT_DOC }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
        @keyframes xoay { to { transform: rotate(360deg); } }
        @keyframes hienLen { from { opacity:0; transform: translateY(16px) scale(.96);} to {opacity:1; transform:none;} }
        @keyframes toaSang { 0%,100%{ text-shadow:0 0 18px ${C.vang}55;} 50%{ text-shadow:0 0 34px ${C.vang}aa;} }
      `}</style>
      <div style={{ animation: "hienLen .9s ease both", filter: `drop-shadow(0 0 26px ${C.vang}44)` }}>
        <TrongDong size={260} />
      </div>
      <div style={{ animation: "hienLen 1s .5s ease both", marginTop: 30 }}>
        <div style={{ fontSize: 42, letterSpacing: 10, color: C.vang, fontWeight: 400, animation: "toaSang 3s ease-in-out infinite" }}>THANH HUY</div>
        <div style={{ height: 1, width: 120, background: `${C.son}`, margin: "16px auto" }} />
        <div style={{ fontSize: 13, letterSpacing: 5, color: C.giayMo, textTransform: "uppercase", opacity: 0.8 }}>Ôn luyện Lịch sử lớp 10</div>
      </div>
      <div style={{ animation: "hienLen 1s 1.4s ease both", marginTop: 40, fontSize: 12, color: C.son, letterSpacing: 2 }}>chạm để bắt đầu</div>
    </div>
  );
}

export default function App() {
  const [khoiDong, setKhoiDong] = useState(true);
  const [man, setMan] = useState("home"); // home | chude | ontap | dethi | lam
  const [chudeChon, setChudeChon] = useState(null);
  const [deChon, setDeChon] = useState(null);
  const [banDoChon, setBanDoChon] = useState(null);

  if (khoiDong) return <Splash onXong={() => setKhoiDong(false)} />;

  return (
    <div style={{ minHeight: "100vh", background: C.nen, fontFamily: FONT_DOC, color: C.giay, WebkitFontSmoothing: "antialiased" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
        @keyframes xoay { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform: translateY(12px);} to {opacity:1; transform:none;} }
        .card { animation: fadeUp .4s ease both; }
        .btn:focus-visible, button:focus-visible { outline: 2px solid ${C.vang}; outline-offset: 2px; }
        ::-webkit-scrollbar { width: 8px; } ::-webkit-scrollbar-thumb { background:${C.son}; border-radius:8px; }
      `}</style>

      <header style={{ borderBottom: `1px solid ${C.son}44`, padding: "18px 20px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, background: C.nen, zIndex: 10 }}>
        <div style={{ width: 40, height: 40, flexShrink: 0, filter: `drop-shadow(0 0 6px ${C.vang}44)` }}>
          <TrongDong size={40} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 20, letterSpacing: 3, color: C.vang }}>THANH HUY</div>
          <div style={{ fontSize: 11, color: C.giayMo, letterSpacing: 2, textTransform: "uppercase", opacity: 0.8 }}>Ôn luyện Lịch sử 10 · Kết nối tri thức</div>
        </div>
        {man !== "home" && (
          <button onClick={() => { setMan("home"); setChudeChon(null); setDeChon(null); setBanDoChon(null); }} className="btn"
            style={{ background: "transparent", border: `1px solid ${C.son}`, color: C.giay, padding: "8px 14px", borderRadius: 4, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit", fontSize: 13 }}>
            <ArrowLeft size={15} /> Trang chủ
          </button>
        )}
      </header>

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "28px 20px 60px" }}>
        {man === "home" && <Home setMan={setMan} />}
        {man === "chude" && <DanhSachChuDe onChon={(cd) => { setChudeChon(cd); setMan("ontap"); }} />}
        {man === "ontap" && <OnTap chude={chudeChon} moBanDo={(id) => { setBanDoChon(id); setMan("xembando"); }} />}
        {man === "dethi" && <DanhSachDe onChon={(d) => { setDeChon(d); setMan("lam"); }} />}
        {man === "lam" && <LamBai deKey={deChon} onXong={() => setMan("dethi")} />}
        {man === "bando" && <ChonBanDo onChon={(loai, id) => { setBanDoChon({ loai, id }); setMan("xembando"); }} />}
        {man === "xembando" && banDoChon && (
          <div className="card">
            {banDoChon.loai === "bando" && <BanDo maBanDo={banDoChon.id} />}
            {banDoChon.loai === "dtg" && (
              <>
                <div style={{ fontSize: 12, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 5 }}>Bài {DONG_THOI_GIAN[banDoChon.id].baiSo}</div>
                <h2 style={{ fontSize: 23, fontWeight: 400, marginBottom: 14, lineHeight: 1.3 }}>{DONG_THOI_GIAN[banDoChon.id].ten}</h2>
                <DongThoiGian ma={banDoChon.id} />
              </>
            )}
            {banDoChon.loai === "sodo" && (
              <>
                <div style={{ fontSize: 12, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 5 }}>Bài {SO_DO[banDoChon.id].baiSo}</div>
                <h2 style={{ fontSize: 23, fontWeight: 400, marginBottom: 14, lineHeight: 1.3 }}>{SO_DO[banDoChon.id].ten}</h2>
                <SoDoKhoi ma={banDoChon.id} />
              </>
            )}
          </div>
        )}
        {man === "giasu" && <GiaSu />}
      </main>
    </div>
  );
}

function Home({ setMan }) {
  const muc = [
    { key: "giasu", icon: GraduationCap, ten: "Gia sư AI", mo: "Hỏi đáp mọi kiến thức trong sách, 3 phong cách dạy", mau: C.son },
    { key: "chude", icon: BookOpen, ten: "Ôn tập theo bài", mo: "14 bài: lý thuyết đầy đủ, tóm tắt, thẻ ghi nhớ", mau: C.luc },
    { key: "dethi", icon: ScrollText, ten: "Đề kiểm tra định kì", mo: "4 kì thi · 3 mức độ · đổi câu hỏi ngẫu nhiên", mau: C.vang },
    { key: "bando", icon: Map, ten: "Bản đồ & sơ đồ", mo: "Bản đồ, dòng thời gian, sơ đồ kiến thức", mau: "#3d7a5a" },
  ];
  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "absolute", top: -40, left: "50%", transform: "translateX(-50%)", opacity: 0.06, pointerEvents: "none", zIndex: 0 }}>
        <TrongDong size={420} />
      </div>
      <div className="card" style={{ textAlign: "center", padding: "20px 0 34px", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 13, color: C.vang, letterSpacing: 4, textTransform: "uppercase", marginBottom: 10 }}>Ôn luyện Lịch sử lớp 10</div>
        <h1 style={{ fontSize: 34, margin: "0 0 14px", lineHeight: 1.2, fontWeight: 400 }}>Học sử như đọc một<br /><em style={{ color: C.sonSang }}>cuộn thư tịch</em> sống động</h1>
        <p style={{ color: C.giayMo, maxWidth: 460, margin: "0 auto", fontSize: 15, lineHeight: 1.6, opacity: 0.8 }}>
          Gia sư đồng hành cùng em qua từng chủ đề, và những bài kiểm tra bám sát cấu trúc đề THPT.
        </p>
      </div>
      <div style={{ display: "grid", gap: 16 }}>
        {muc.map((m, i) => (
          <button key={m.key} onClick={() => setMan(m.key)} className="btn card"
            style={{ animationDelay: `${i * 0.08}s`, textAlign: "left", background: "#241a12", border: `1px solid ${C.son}33`, borderRadius: 8, padding: 22, cursor: "pointer", display: "flex", alignItems: "center", gap: 18, color: C.giay, fontFamily: "inherit", transition: "border-color .2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = m.mau)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${C.son}33`)}>
            <div style={{ width: 52, height: 52, borderRadius: 8, background: `${m.mau}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <m.icon size={26} color={m.mau === C.vang ? C.vang : C.giay} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 19, marginBottom: 4 }}>{m.ten}</div>
              <div style={{ fontSize: 13.5, color: C.giayMo, opacity: 0.75 }}>{m.mo}</div>
            </div>
            <ChevronRight size={20} color={C.son} />
          </button>
        ))}
      </div>
    </div>
  );
}

function DanhSachChuDe({ onChon }) {
  // Nhóm các bài theo chủ đề
  const nhom = [];
  CHU_DE.forEach((b) => {
    let g = nhom.find((x) => x.chuDe === b.chuDe);
    if (!g) { g = { chuDe: b.chuDe, bai: [] }; nhom.push(g); }
    g.bai.push(b);
  });
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 400, marginBottom: 6 }}>Ôn tập theo bài</h2>
      <p style={{ color: C.giayMo, opacity: 0.7, marginBottom: 22, fontSize: 14 }}>Chương trình gồm 7 chủ đề, 14 bài. Chọn một bài để xem lý thuyết đầy đủ và thẻ ghi nhớ.</p>
      {nhom.map((g, gi) => (
        <div key={gi} style={{ marginBottom: 26 }}>
          <div style={{ fontSize: 12.5, color: C.vang, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10, paddingBottom: 6, borderBottom: `1px solid ${C.son}33` }}>{g.chuDe}</div>
          <div style={{ display: "grid", gap: 10 }}>
            {g.bai.map((cd, i) => (
              <button key={cd.id} onClick={() => onChon(cd)} className="btn card"
                style={{ animationDelay: `${i * 0.04}s`, textAlign: "left", background: "#241a12", border: `1px solid ${C.son}33`, borderRadius: 6, padding: "14px 16px", cursor: "pointer", color: C.giay, fontFamily: "inherit", display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ fontSize: 20, color: C.vang, fontFamily: FONT_TIEU_DE, fontWeight: 700, minWidth: 30 }}>{String(cd.id).padStart(2, "0")}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15.5, marginBottom: 2, lineHeight: 1.35 }}>{cd.ten}</div>
                  <div style={{ fontSize: 11.5, color: C.vang, opacity: 0.75 }}>Học kì {cd.ky} · {cd.lyThuyet.length} mục lý thuyết</div>
                </div>
                <ChevronRight size={18} color={C.son} />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function OnTap({ chude, moBanDo }) {
  const [lat, setLat] = useState({});
  const hopBai = (b) => b.baiSo === chude.id || (b.baiKhac || []).includes(chude.id);
  const bdLienQuan = Object.values(BAN_DO).find(hopBai);
  const dtgLienQuan = Object.entries(DONG_THOI_GIAN).find(([, v]) => hopBai(v));
  const sdLienQuan = Object.entries(SO_DO).find(([, v]) => hopBai(v));
  return (
    <div className="card">
      <div style={{ fontSize: 12, color: C.vang, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>{chude.chuDe} · Học kì {chude.ky}</div>
      <h2 style={{ fontSize: 24, fontWeight: 400, marginBottom: 16, lineHeight: 1.3 }}>{chude.ten}</h2>

      <div style={{ background: C.giay, color: C.muc, borderRadius: 8, padding: "16px 20px", marginBottom: bdLienQuan ? 14 : 24, lineHeight: 1.65, fontSize: 14.5, fontStyle: "italic" }}>
        <div style={{ fontSize: 11.5, letterSpacing: 2, textTransform: "uppercase", color: C.son, marginBottom: 6, fontStyle: "normal" }}>Tóm tắt</div>
        {chude.tomTat}
      </div>

      {bdLienQuan && (
        <div style={{ marginBottom: 26 }}>
          <div style={{ fontSize: 13, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Bản đồ bài học</div>
          <BanDo maBanDo={bdLienQuan.id} nhung />
        </div>
      )}

      {dtgLienQuan && (
        <div style={{ marginBottom: 26 }}>
          <div style={{ fontSize: 13, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Dòng thời gian</div>
          <DongThoiGian ma={dtgLienQuan[0]} />
        </div>
      )}

      {sdLienQuan && (
        <div style={{ marginBottom: 26 }}>
          <div style={{ fontSize: 13, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Sơ đồ kiến thức</div>
          <SoDoKhoi ma={sdLienQuan[0]} />
        </div>
      )}

      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 13, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>Nội dung lý thuyết</div>
        <div style={{ display: "grid", gap: 16 }}>
          {chude.lyThuyet.map((m, i) => (
            <div key={i} style={{ background: "#241a12", border: `1px solid ${C.son}33`, borderLeft: `3px solid ${C.son}`, borderRadius: 6, padding: "16px 18px" }}>
              <div style={{ fontSize: 16, color: C.vang, marginBottom: 10, lineHeight: 1.35 }}>{m.muc}</div>
              <div style={{ fontSize: 15.5, lineHeight: 1.85, color: C.giay, whiteSpace: "pre-wrap", letterSpacing: 0.2 }}>{m.noiDung}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: 13, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>Thẻ ghi nhớ</div>
        <div style={{ fontSize: 12.5, color: C.giayMo, opacity: 0.7, marginBottom: 12 }}>Chạm vào thẻ để lật xem nghĩa.</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
          {chude.flashcards.map((f, i) => (
            <button key={i} onClick={() => setLat((s) => ({ ...s, [i]: !s[i] }))} className="btn"
              style={{ minHeight: 110, border: `1px solid ${C.son}55`, borderRadius: 8, padding: 16, cursor: "pointer", background: lat[i] ? C.luc : "#241a12", color: C.giay, fontFamily: "inherit", textAlign: "left", transition: "background .25s", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {lat[i] ? (
                <span style={{ fontSize: 13.5, lineHeight: 1.5 }}>{f.nghia}</span>
              ) : (
                <>
                  <span style={{ fontSize: 17, marginBottom: 6 }}>{f.mat}</span>
                  <span style={{ fontSize: 11, color: C.vang, opacity: 0.7 }}>lật thẻ →</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ DÒNG THỜI GIAN (component) ============
function DongThoiGian({ ma }) {
  const dt = DONG_THOI_GIAN[ma];
  const [chon, setChon] = useState(0);
  const m = dt.moc[chon];
  return (
    <div>
      <p style={{ color: C.giayMo, opacity: 0.7, fontSize: 13.5, lineHeight: 1.6, marginBottom: 14 }}>{dt.moTa}</p>

      {/* trục thời gian */}
      <div style={{ position: "relative", marginBottom: 20, paddingTop: 4 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, height: 2, background: `${C.son}55` }} />
        <div style={{ display: "flex", justifyContent: "space-between", gap: 4, position: "relative" }}>
          {dt.moc.map((x, i) => {
            const dangChon = i === chon;
            return (
              <button key={i} onClick={() => setChon(i)} className="btn"
                style={{ flex: 1, background: "transparent", border: "none", cursor: "pointer", padding: 0, fontFamily: "inherit", display: "flex", flexDirection: "column", alignItems: "center", gap: 7 }}>
                <span style={{ width: dangChon ? 18 : 12, height: dangChon ? 18 : 12, borderRadius: "50%", background: dangChon ? x.mau : "#241a12", border: `2px solid ${x.mau}`, transition: "all .2s", flexShrink: 0 }} />
                <span style={{ fontSize: 11.5, color: dangChon ? C.giay : C.giayMo, opacity: dangChon ? 1 : 0.6, fontWeight: dangChon ? 600 : 400, textAlign: "center", lineHeight: 1.3 }}>
                  {x.nhan}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* nội dung mốc đang chọn */}
      <div key={chon} className="card" style={{ background: "#241a12", border: `1px solid ${m.mau}55`, borderLeft: `3px solid ${m.mau}`, borderRadius: 8, padding: "16px 18px" }}>
        <div style={{ fontSize: 11.5, color: m.mau, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 5 }}>{m.tg}</div>
        <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{m.nhan}</div>
        <div style={{ fontSize: 14.5, lineHeight: 1.7, color: C.giayMo, marginBottom: 14 }}>{m.noiDung}</div>
        <div style={{ display: "grid", gap: 8 }}>
          {m.y.map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 10, fontSize: 14, lineHeight: 1.6 }}>
              <span style={{ color: m.mau, flexShrink: 0 }}>▸</span><span>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ SƠ ĐỒ KHỐI (component) ============
function SoDoKhoi({ ma }) {
  const sd = SO_DO[ma];
  const [chon, setChon] = useState(null);
  return (
    <div>
      <p style={{ color: C.giayMo, opacity: 0.7, fontSize: 13.5, lineHeight: 1.6, marginBottom: 14 }}>{sd.moTa}</p>
      {sd.cot.map((c, ci) => (
        <div key={ci} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: c.mau, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 9 }}>{c.nhan}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 9 }}>
            {c.o.map((o, oi) => {
              const key = `${ci}-${oi}`;
              const mo = chon === key;
              return (
                <button key={oi} onClick={() => setChon(mo ? null : key)} className="btn"
                  style={{ background: mo ? `${c.mau}33` : "#241a12", border: `1px solid ${mo ? c.mau : C.son + "44"}`, borderRadius: 8, padding: "12px 14px", cursor: "pointer", color: C.giay, fontFamily: "inherit", fontSize: 14.5, textAlign: "center", transition: "all .2s" }}>
                  {o.ten}
                </button>
              );
            })}
          </div>
          {c.o.map((o, oi) => {
            const key = `${ci}-${oi}`;
            if (chon !== key) return null;
            return (
              <div key={"n" + oi} className="card" style={{ marginTop: 10, background: "#1d150e", border: `1px solid ${c.mau}55`, borderLeft: `3px solid ${c.mau}`, borderRadius: 8, padding: "14px 16px" }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 7, color: c.mau }}>{o.ten}</div>
                <div style={{ fontSize: 14.5, lineHeight: 1.75, whiteSpace: "pre-wrap" }}>{o.noiDung}</div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ============ BẢN ĐỒ LỊCH SỬ ============
function ChonBanDo({ onChon }) {
  const muc = [
    ...Object.values(BAN_DO).map((b) => ({ loai: "bando", id: b.id, baiSo: b.baiSo, baiKhac: b.baiKhac, ten: b.ten, phu: `${b.diem.length} địa danh`, icon: Map, mau: "#3d7a5a" })),
    ...Object.entries(DONG_THOI_GIAN).map(([k, v]) => ({ loai: "dtg", id: k, baiSo: v.baiSo, baiKhac: v.baiKhac, ten: v.ten, phu: `${v.moc.length} mốc thời gian`, icon: Clock, mau: "#c9752f" })),
    ...Object.entries(SO_DO).map(([k, v]) => ({ loai: "sodo", id: k, baiSo: v.baiSo, baiKhac: v.baiKhac, ten: v.ten, phu: `${v.cot.reduce((s, c) => s + c.o.length, 0)} ô kiến thức`, icon: Network, mau: "#c9a24b" })),
  ].sort((a, b) => a.baiSo - b.baiSo);

  const tenLoai = { bando: "Bản đồ", dtg: "Dòng thời gian", sodo: "Sơ đồ" };

  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 400, marginBottom: 6 }}>Bản đồ & sơ đồ</h2>
      <p style={{ color: C.giayMo, opacity: 0.7, marginBottom: 22, fontSize: 14, lineHeight: 1.6 }}>
        Học kiến thức không gian và trình tự bằng hình ảnh tương tác. Các nội dung này cũng có sẵn ngay trong từng bài học.
      </p>
      <div style={{ display: "grid", gap: 12 }}>
        {muc.map((m, i) => (
          <button key={m.loai + m.id} onClick={() => onChon(m.loai, m.id)} className="btn card"
            style={{ animationDelay: `${i * 0.05}s`, textAlign: "left", background: "#241a12", border: `1px solid ${C.son}33`, borderRadius: 8, padding: "16px 18px", cursor: "pointer", color: C.giay, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 15 }}>
            <div style={{ width: 44, height: 44, borderRadius: 8, background: `${m.mau}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <m.icon size={22} color={m.mau} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11.5, color: m.mau, marginBottom: 3 }}>
                {tenLoai[m.loai]} · Bài {m.baiSo}{m.baiKhac ? `, ${m.baiKhac.join(", ")}` : ""}
              </div>
              <div style={{ fontSize: 16, marginBottom: 3, lineHeight: 1.3 }}>{m.ten}</div>
              <div style={{ fontSize: 12.5, color: C.giayMo, opacity: 0.65 }}>{m.phu}</div>
            </div>
            <ChevronRight size={18} color={C.son} />
          </button>
        ))}
      </div>
    </div>
  );
}

function BanDo({ maBanDo, nhung }) {
  const bd = BAN_DO[maBanDo];
  const [chon, setChon] = useState(null);
  const [vungSang, setVungSang] = useState(null);

  const diemChon = bd.diem.find((d) => d.id === chon);
  const nhomChon = diemChon ? bd.nhom[diemChon.nhom] : null;

  return (
    <div className={nhung ? "" : "card"}>
      <style>{`
        @keyframes nhapnhay { 0%,100% { opacity:.35; r:11; } 50% { opacity:0; r:17; } }
        .diem { cursor: pointer; }
        details summary::-webkit-details-marker { display: none; }
        details summary::before { content: "▸ "; }
        details[open] summary::before { content: "▾ "; }
      `}</style>

      {!nhung && (
        <>
          <div style={{ fontSize: 12, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 5 }}>Bài {bd.baiSo}</div>
          <h2 style={{ fontSize: 23, fontWeight: 400, marginBottom: 8, lineHeight: 1.3 }}>{bd.ten}</h2>
          <p style={{ color: C.giayMo, opacity: 0.7, fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{bd.moTa}</p>
        </>
      )}
      {nhung && (
        <p style={{ color: C.giayMo, opacity: 0.7, fontSize: 13.5, lineHeight: 1.6, marginBottom: 12 }}>{bd.moTa}</p>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 18 }}>
        {/* bản đồ */}
        <div style={{ background: "#141c22", border: `1px solid ${C.son}33`, borderRadius: 12, padding: 12 }}>
          <svg viewBox={bd.viewBox} style={{ width: "100%", display: "block", maxHeight: "62vh" }}>
            <defs>
              <linearGradient id={`g-${bd.id}`} x1="0" y1="0" x2="0" y2="1">
                {Object.values(bd.nhom).map((n, i, arr) => (
                  <stop key={i} offset={`${(i / Math.max(1, arr.length - 1)) * 100}%`} stopColor={n.mau} stopOpacity="0.16" />
                ))}
              </linearGradient>
              <clipPath id={`c-${bd.id}`}><path d={bd.datLien} /></clipPath>
            </defs>

            <path d={bd.datLien} fill={`url(#g-${bd.id})`} stroke={C.vang} strokeWidth="1.4" strokeOpacity="0.55" />

            {bd.vung.length > 0 && (
              <g clipPath={`url(#c-${bd.id})`}>
                {bd.vung.map((v) => (
                  <rect key={v.k} x="0" y={v.y} width="100%" height={v.h} fill={bd.nhom[v.k].mau}
                    opacity={vungSang === v.k ? 0.3 : 0.1} style={{ transition: "opacity .25s" }}
                    onMouseEnter={() => setVungSang(v.k)} onMouseLeave={() => setVungSang(null)} />
                ))}
              </g>
            )}

            {bd.vung.map((v) => (
              <text key={"n" + v.k} x={v.nhanX} y={v.nhanY} fill={bd.nhom[v.k].mau} fontSize="11" fontWeight="600"
                letterSpacing="1.5" textAnchor="middle" fontFamily={FONT_DOC} opacity={vungSang === v.k ? 1 : 0.7}>
                {v.nhan}
              </text>
            ))}

            {bd.diem.map((d) => {
              const n = bd.nhom[d.nhom];
              const dangChon = chon === d.id;
              // Lật nhãn sang trái nếu điểm nằm gần mép phải khung
              const rongKhung = parseFloat(bd.viewBox.split(" ")[2]);
              const latTrai = d.x > rongKhung * 0.72;
              return (
                <g key={d.id} className="diem" onClick={() => setChon(dangChon ? null : d.id)}>
                  <circle cx={d.x} cy={d.y} r="11" fill={n.mau}
                    style={{ animation: `nhapnhay ${dangChon ? 1.4 : 2.6}s ease-out infinite` }} />
                  <circle cx={d.x} cy={d.y} r={dangChon ? 7.5 : 5.5} fill={n.mau} stroke="#141c22" strokeWidth="1.5"
                    style={{ transition: "r .2s" }} />
                  <text x={latTrai ? d.x - 13 : d.x + 13} y={d.y + 4} textAnchor={latTrai ? "end" : "start"}
                    fill={dangChon ? C.giay : C.giayMo} fontSize="10.5"
                    fontFamily={FONT_DOC} fontWeight={dangChon ? 600 : 400} opacity={dangChon ? 1 : 0.8}>
                    {d.ten}
                  </text>
                </g>
              );
            })}
          </svg>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.son}33` }}>
            {Object.entries(bd.nhom).map(([k, v]) => (
              <button key={k} onMouseEnter={() => setVungSang(k)} onMouseLeave={() => setVungSang(null)}
                onClick={() => { const d = bd.diem.find((x) => x.nhom === k); if (d) setChon(d.id); }}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "none", cursor: "pointer", padding: 2, fontFamily: "inherit" }}>
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: v.mau, flexShrink: 0 }} />
                <span style={{ fontSize: 11.5, color: vungSang === k ? C.giay : C.giayMo, opacity: vungSang === k ? 1 : 0.65 }}>
                  {v.ten.replace("Văn minh ", "").replace("Ảnh hưởng ", "")}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* thông tin */}
        {!diemChon && (
          <div style={{ border: `1px dashed ${C.son}44`, borderRadius: 12, padding: "26px 22px", textAlign: "center", color: C.giayMo }}>
            <MapPin size={26} color={C.vang} style={{ marginBottom: 10, opacity: 0.7 }} />
            <div style={{ fontSize: 15, marginBottom: 5 }}>Chọn một địa danh để xem lịch sử</div>
            <div style={{ fontSize: 13, opacity: 0.6, lineHeight: 1.6 }}>
              Mỗi địa danh có niên đại, bối cảnh lịch sử, hiện vật tìm được và giá trị đến ngày nay.
            </div>
          </div>
        )}

        {diemChon && (
          <div key={diemChon.id} className="card" style={{ background: "#241a12", border: `1px solid ${nhomChon.mau}55`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: `${nhomChon.mau}22`, borderBottom: `1px solid ${nhomChon.mau}44`, padding: "15px 18px", display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, padding: "3px 9px", borderRadius: 4, background: `${nhomChon.mau}33`, border: `1px solid ${nhomChon.mau}66` }}>{diemChon.loai}</span>
                  <span style={{ fontSize: 11.5, color: nhomChon.mau, letterSpacing: 1, textTransform: "uppercase" }}>{nhomChon.ten}</span>
                </div>
                <div style={{ fontSize: 21, fontWeight: 600, marginBottom: 4 }}>{diemChon.ten}</div>
                <div style={{ fontSize: 12.5, color: C.giayMo, opacity: 0.75, lineHeight: 1.5 }}>
                  {diemChon.nienDai}<br />{diemChon.viTri}
                </div>
              </div>
              <button onClick={() => setChon(null)} aria-label="Đóng" className="btn"
                style={{ background: "transparent", border: "none", color: C.giayMo, cursor: "pointer", padding: 4, opacity: 0.6 }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: "16px 18px" }}>
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11.5, color: C.vang, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Lịch sử địa danh</div>
                <div style={{ fontSize: 14.5, lineHeight: 1.8 }}>{diemChon.lichSu}</div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11.5, color: C.vang, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 9 }}>Hiện vật, dấu tích tiêu biểu</div>
                <div style={{ display: "grid", gap: 8 }}>
                  {diemChon.hienVat.map((h, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, fontSize: 14, lineHeight: 1.6, background: "#1d150e", border: `1px solid ${C.son}33`, borderRadius: 6, padding: "10px 13px" }}>
                      <span style={{ color: nhomChon.mau, flexShrink: 0 }}>◆</span><span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, background: `${nhomChon.mau}14`, border: `1px solid ${nhomChon.mau}44`, borderRadius: 8, padding: "12px 14px", marginBottom: 18 }}>
                <Landmark size={16} color={nhomChon.mau} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 11.5, color: nhomChon.mau, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Ngày nay</div>
                  <div style={{ fontSize: 14, lineHeight: 1.65 }}>{diemChon.ngayNay}</div>
                </div>
              </div>

              <details style={{ background: "#1d150e", border: `1px solid ${C.son}33`, borderRadius: 8, padding: "12px 14px" }}>
                <summary style={{ cursor: "pointer", fontSize: 13.5, color: nhomChon.mau, listStyle: "none" }}>
                  Xem tổng quan {nhomChon.ten}
                </summary>
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 11.5, color: C.vang, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 7 }}>Cơ sở hình thành</div>
                  <div style={{ fontSize: 14, lineHeight: 1.75, marginBottom: 15 }}>{nhomChon.coSo}</div>
                  <div style={{ fontSize: 11.5, color: C.vang, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 9 }}>Thành tựu tiêu biểu</div>
                  <div style={{ display: "grid", gap: 8 }}>
                    {nhomChon.thanhTuu.map((t, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, fontSize: 14, lineHeight: 1.6 }}>
                        <span style={{ color: nhomChon.mau, flexShrink: 0 }}>▸</span><span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </details>

              {bd.diem.filter((d) => d.nhom === diemChon.nhom && d.id !== diemChon.id).length > 0 && (
                <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${C.son}33` }}>
                  <div style={{ fontSize: 12, color: C.giayMo, opacity: 0.6, marginBottom: 9 }}>Địa danh khác cùng nhóm</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {bd.diem.filter((d) => d.nhom === diemChon.nhom && d.id !== diemChon.id).map((d) => (
                      <button key={d.id} onClick={() => setChon(d.id)} className="btn"
                        style={{ background: "transparent", border: `1px solid ${nhomChon.mau}66`, color: C.giay, padding: "6px 12px", borderRadius: 16, cursor: "pointer", fontSize: 12.5, fontFamily: "inherit" }}>
                        {d.ten}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DanhSachDe({ onChon }) {
  const list = [
    { key: "gk1", ...DE_KIEM_TRA.gk1 },
    { key: "ck1", ...DE_KIEM_TRA.ck1 },
    { key: "gk2", ...DE_KIEM_TRA.gk2 },
    { key: "ck2", ...DE_KIEM_TRA.ck2 },
  ];
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 400, marginBottom: 6 }}>Đề kiểm tra định kì</h2>
      <p style={{ color: C.giayMo, opacity: 0.7, marginBottom: 8, fontSize: 14, lineHeight: 1.6 }}>Cấu trúc theo đề THPT hiện hành: trắc nghiệm nhiều lựa chọn · đúng/sai · trả lời ngắn. Mỗi đề có 3 mức độ Trung bình - Khá - Giỏi và có thể đổi bộ câu hỏi ngẫu nhiên.</p>
      <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
        {list.map((d, i) => (
          <button key={d.key} onClick={() => onChon(d.key)} className="btn card"
            style={{ animationDelay: `${i * 0.06}s`, textAlign: "left", background: "#241a12", border: `1px solid ${C.vang}33`, borderRadius: 6, padding: "18px 20px", cursor: "pointer", color: C.giay, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 14 }}>
            <ScrollText size={22} color={C.vang} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, marginBottom: 3 }}>{d.ten}</div>
              <div style={{ fontSize: 12.5, color: C.vang, opacity: 0.85 }}>Phạm vi: {d.pham_vi}</div>
            </div>
            <ChevronRight size={18} color={C.son} />
          </button>
        ))}
      </div>
    </div>
  );
}

// Các mức độ đề
// Cả ba mức có cùng số câu, chỉ khác nhau về độ khó
const SO_CAU = { tn: 12, ds: 6, tl: 3 };

const MUC_DO = {
  tb:   { ten: "Trung bình", mo: "Toàn câu nhận biết, ghi nhớ kiến thức cơ bản",   mucs: [1],       mau: "#3d5a45" },
  kha:  { ten: "Khá",        mo: "Có thêm câu thông hiểu, vận dụng cơ bản",        mucs: [1, 2],    mau: "#8b6d2f" },
  gioi: { ten: "Giỏi",       mo: "Có thêm câu vận dụng cao, phân tích, giải thích", mucs: [1, 2, 3], mau: "#8b3a2f" },
};

// Trộn ngẫu nhiên mảng (thuật toán Fisher-Yates)
function tron(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Tạo đề theo mức độ. Cả ba mức cùng số câu (SO_CAU), khác nhau ở độ khó:
// mức cao ưu tiên lấy câu khó trước, phần còn lại bù bằng câu dễ hơn.
function taoDe(de, mucDo) {
  const { mucs } = MUC_DO[mucDo];
  const caoNhat = Math.max(...mucs);

  // Chọn n câu: mức cao ưu tiên có mặt câu khó nhất, phần còn lại lấy câu bậc dưới
  const chon = (ds, n) => {
    const hop = tron(ds.filter((c) => mucs.includes(c.md || 1)));
    if (mucs.length === 1) return hop.slice(0, n); // mức Trung bình: lấy thẳng
    const kho = hop.filter((c) => (c.md || 1) === caoNhat);
    const nhe = hop.filter((c) => (c.md || 1) !== caoNhat);
    const soKho = Math.min(kho.length, Math.ceil(n / 2)); // tối đa 1/2 là câu khó nhất
    return tron([...kho.slice(0, soKho), ...nhe.slice(0, n - soKho)]).slice(0, n);
  };

  const p1 = chon(de.phan1, SO_CAU.tn);
  const p3 = chon(de.phan3, SO_CAU.tl);

  // Phần II: giữ cấu trúc nhóm, rút ý sao cho tổng đúng SO_CAU.ds
  const nhom = tron(
    de.phan2
      .map((g) => ({ ...g, y: chon(g.y, g.y.length) }))
      .filter((g) => g.y.length > 0)
  );
  let con = SO_CAU.ds;
  const p2 = [];
  for (let idx = 0; idx < nhom.length && con > 0; idx++) {
    const g = nhom[idx];
    const nhomConLai = nhom.length - idx - 1;
    // Để dành ít nhất 2 ý cho mỗi nhóm còn lại (nếu còn đủ chỗ)
    const toiDa = Math.max(1, con - (nhomConLai > 0 && con > 2 ? 2 : 0));
    const lay = Math.min(g.y.length, toiDa, con);
    if (lay > 0) { p2.push({ ...g, y: g.y.slice(0, lay) }); con -= lay; }
  }
  // Nếu vẫn thiếu (do nhóm hết ý), bù thêm từ các nhóm còn dư
  for (let vong = 0; con > 0 && vong < 3; vong++) {
    for (const g of p2) {
      if (con <= 0) break;
      const goc = nhom.find((x) => x.dan === g.dan);
      if (goc && g.y.length < goc.y.length) {
        g.y = goc.y.slice(0, g.y.length + 1);
        con--;
      }
    }
    if (!p2.some((g) => { const goc = nhom.find((x) => x.dan === g.dan); return goc && g.y.length < goc.y.length; })) break;
  }

  return { phan1: p1, phan2: p2, phan3: p3 };
}

function LamBai({ deKey, onXong }) {
  const deGoc = DE_KIEM_TRA[deKey];
  const [mucDo, setMucDo] = useState(null);   // null = chưa chọn mức độ
  const [lanTao, setLanTao] = useState(0);     // tăng lên để tạo đề mới
  const [p1, setP1] = useState({});
  const [p2, setP2] = useState({});
  const [p3, setP3] = useState({});
  const [nop, setNop] = useState(false);

  // Tạo đề, chỉ tính lại khi đổi mức độ hoặc bấm đổi đề
  const de = useMemo(
    () => (mucDo ? taoDe(deGoc, mucDo) : null),
    [deKey, mucDo, lanTao]
  );

  const chuan = (s) => (s || "").toLowerCase().trim().replace(/\s+/g, " ");
  const dungP3 = (cau, val) => {
    const v = chuan(val);
    return v === chuan(cau.da) || (cau.chapNhan || []).some((x) => chuan(x) === v);
  };

  // Màn chọn mức độ
  if (!mucDo) {
    return (
      <div className="card">
        <div style={{ fontSize: 12, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{deGoc.pham_vi}</div>
        <h2 style={{ fontSize: 25, fontWeight: 400, marginBottom: 8 }}>{deGoc.ten}</h2>
        <p style={{ color: C.giayMo, opacity: 0.75, marginBottom: 22, fontSize: 14.5, lineHeight: 1.6 }}>
          Ba mức đều có <b style={{ color: C.vang }}>cùng số câu</b>, chỉ khác nhau về độ khó. Mỗi lần làm, câu hỏi được chọn và sắp xếp ngẫu nhiên nên không bị trùng lặp.
        </p>
        <div style={{ display: "grid", gap: 12 }}>
          {Object.entries(MUC_DO).map(([k, v], i) => (
              <button key={k} onClick={() => setMucDo(k)} className="btn card"
                style={{ animationDelay: `${i * 0.07}s`, textAlign: "left", background: "#241a12", border: `1px solid ${v.mau}`, borderRadius: 8, padding: "18px 20px", cursor: "pointer", color: C.giay, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 46, height: 46, borderRadius: 8, background: `${v.mau}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 20, color: C.vang }}>
                  {k === "tb" ? "★" : k === "kha" ? "★★" : "★★★"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 18, marginBottom: 3 }}>Mức {v.ten}</div>
                  <div style={{ fontSize: 13, color: C.giayMo, opacity: 0.75, marginBottom: 4 }}>{v.mo}</div>
                  <div style={{ fontSize: 12, color: C.vang }}>
                    {SO_CAU.tn} trắc nghiệm · {SO_CAU.ds} ý đúng/sai · {SO_CAU.tl} trả lời ngắn
                  </div>
                </div>
                <ChevronRight size={18} color={C.son} />
              </button>
          ))}
        </div>
      </div>
    );
  }

  let diem = 0, tong = 0;
  de.phan1.forEach((c, i) => { tong++; if (p1[i] === c.dung) diem++; });
  de.phan2.forEach((g, gi) => g.y.forEach((c, ci) => { tong++; if (p2[`${gi}-${ci}`] === c.dung) diem++; }));
  de.phan3.forEach((c, i) => { tong++; if (dungP3(c, p3[i])) diem++; });

  const reset = () => { setP1({}); setP2({}); setP3({}); setNop(false); window.scrollTo(0, 0); };
  const deMoi = () => { setLanTao((n) => n + 1); setP1({}); setP2({}); setP3({}); setNop(false); window.scrollTo(0, 0); };

  const mdHienTai = MUC_DO[mucDo];

  return (
    <div className="card">
      <div style={{ fontSize: 12, color: C.vang, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{deGoc.pham_vi}</div>
      <h2 style={{ fontSize: 25, fontWeight: 400, marginBottom: 14 }}>{deGoc.ten}</h2>

      {/* Thanh công cụ: mức độ + đổi đề */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 20, padding: "12px 14px", background: "#241a12", border: `1px solid ${C.son}33`, borderRadius: 8 }}>
        <span style={{ fontSize: 12.5, padding: "5px 12px", borderRadius: 20, background: `${mdHienTai.mau}55`, border: `1px solid ${mdHienTai.mau}`, color: C.giay }}>
          Mức {mdHienTai.ten}
        </span>
        <span style={{ fontSize: 12.5, color: C.giayMo, opacity: 0.7, flex: 1, minWidth: 130 }}>
          {de.phan1.length} trắc nghiệm · {de.phan2.reduce((s, g) => s + g.y.length, 0)} ý đúng/sai · {de.phan3.length} trả lời ngắn
        </span>
        <button onClick={deMoi} className="btn" title="Tạo bộ câu hỏi mới, thứ tự ngẫu nhiên"
          style={{ background: C.son, border: "none", color: C.giay, padding: "8px 13px", borderRadius: 5, cursor: "pointer", fontFamily: "inherit", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
          <Shuffle size={14} /> Đổi câu hỏi
        </button>
        <button onClick={() => { setMucDo(null); setP1({}); setP2({}); setP3({}); setNop(false); }} className="btn" title="Chọn lại mức độ"
          style={{ background: "transparent", border: `1px solid ${C.son}`, color: C.giay, padding: "8px 13px", borderRadius: 5, cursor: "pointer", fontFamily: "inherit", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
          <SlidersHorizontal size={14} /> Đổi mức
        </button>
      </div>

      {nop && (
        <div style={{ background: C.luc, borderRadius: 8, padding: "18px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 34, color: C.vang }}>{diem}/{tong}</div>
          <div style={{ flex: 1, fontSize: 14.5, lineHeight: 1.5 }}>
            Em trả lời đúng {diem} trên {tong} ý. {diem / tong >= 0.8 ? "Rất tốt, giữ vững phong độ nhé!" : diem / tong >= 0.5 ? "Khá ổn, ôn thêm phần sai là ổn." : "Cần ôn lại kĩ hơn, em xem đáp án bên dưới nhé."}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button onClick={reset} className="btn" style={{ background: "transparent", border: `1px solid ${C.giay}`, color: C.giay, padding: "8px 12px", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6, fontSize: 13, whiteSpace: "nowrap" }}>
              <RotateCcw size={14} /> Làm lại
            </button>
            <button onClick={deMoi} className="btn" style={{ background: C.giay, border: "none", color: C.muc, padding: "8px 12px", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6, fontSize: 13, whiteSpace: "nowrap" }}>
              <Shuffle size={14} /> Đề mới
            </button>
          </div>
        </div>
      )}

      {/* PHẦN I */}
      <PhanTieuDe so="I" ten="Trắc nghiệm nhiều lựa chọn" />
      {de.phan1.map((c, i) => (
        <div key={i} style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 15.5, marginBottom: 10 }}><b style={{ color: C.vang }}>Câu {i + 1}.</b> {c.hoi}</div>
          <div style={{ display: "grid", gap: 7 }}>
            {c.da.map((d, j) => {
              const chon = p1[i] === j;
              let bg = "#241a12", bd = `${C.son}44`;
              if (nop) {
                if (j === c.dung) { bg = `${C.luc}`; bd = C.luc; }
                else if (chon) { bg = `${C.son}55`; bd = C.son; }
              } else if (chon) { bg = `${C.son}44`; bd = C.sonSang; }
              return (
                <button key={j} disabled={nop} onClick={() => setP1((s) => ({ ...s, [i]: j }))} className="btn"
                  style={{ textAlign: "left", background: bg, border: `1px solid ${bd}`, borderRadius: 6, padding: "10px 14px", cursor: nop ? "default" : "pointer", color: C.giay, fontFamily: "inherit", fontSize: 14.5, display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ color: C.vang }}>{String.fromCharCode(65 + j)}.</span> {d}
                  {nop && j === c.dung && <Check size={16} color={C.giay} style={{ marginLeft: "auto" }} />}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* PHẦN II */}
      <PhanTieuDe so="II" ten="Câu hỏi đúng / sai" />
      {de.phan2.map((g, gi) => (
        <div key={gi} style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 15, marginBottom: 10, color: C.giay }}>
            <b style={{ color: C.vang }}>Câu {gi + 1}.</b> {g.dan}
          </div>
          {g.y.map((c, ci) => {
            const key = `${gi}-${ci}`;
            const val = p2[key];
            return (
              <div key={ci} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 9, flexWrap: "wrap" }}>
                <span style={{ flex: 1, minWidth: 220, fontSize: 14.5 }}>
                  <b style={{ color: C.vang }}>{String.fromCharCode(97 + ci)})</b> {c.hoi}
                </span>
                {[true, false].map((tf) => {
                  const chon = val === tf;
                  let bg = "#241a12", bd = `${C.son}44`;
                  if (nop) {
                    if (tf === c.dung) { bg = C.luc; bd = C.luc; }
                    else if (chon) { bg = `${C.son}66`; bd = C.son; }
                  } else if (chon) { bg = `${C.son}55`; bd = C.sonSang; }
                  return (
                    <button key={String(tf)} disabled={nop} onClick={() => setP2((s) => ({ ...s, [key]: tf }))} className="btn"
                      style={{ background: bg, border: `1px solid ${bd}`, borderRadius: 5, padding: "6px 16px", cursor: nop ? "default" : "pointer", color: C.giay, fontFamily: "inherit", fontSize: 13.5 }}>
                      {tf ? "Đúng" : "Sai"}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      ))}

      {/* PHẦN III */}
      <PhanTieuDe so="III" ten="Trả lời ngắn" />
      {de.phan3.map((c, i) => {
        const dung = nop && dungP3(c, p3[i]);
        return (
          <div key={i} style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 15, marginBottom: 8 }}><b style={{ color: C.vang }}>Câu {i + 1}.</b> {c.hoi}</div>
            <input value={p3[i] || ""} disabled={nop} onChange={(e) => setP3((s) => ({ ...s, [i]: e.target.value }))}
              placeholder="Nhập câu trả lời..."
              style={{ width: "100%", background: C.giay, color: C.muc, border: `1px solid ${nop ? (dung ? C.luc : C.son) : C.son}`, borderRadius: 6, padding: "10px 14px", fontFamily: "inherit", fontSize: 14.5 }} />
            {nop && (
              <div style={{ marginTop: 6, fontSize: 13.5, color: dung ? C.vang : C.sonSang, display: "flex", alignItems: "center", gap: 6 }}>
                {dung ? <Check size={15} /> : <X size={15} />} Đáp án: {c.da}
              </div>
            )}
          </div>
        );
      })}

      {!nop && (
        <button onClick={() => { setNop(true); window.scrollTo(0, 0); }} className="btn"
          style={{ width: "100%", background: C.son, border: "none", color: C.giay, padding: "14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", fontSize: 16, marginTop: 12 }}>
          Nộp bài & xem điểm
        </button>
      )}
    </div>
  );
}

function PhanTieuDe({ so, ten }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "26px 0 16px" }}>
      <div style={{ fontSize: 20, color: C.vang, fontFamily: FONT_TIEU_DE, fontWeight: 600 }}>Phần {so}</div>
      <div style={{ flex: 1, height: 1, background: `${C.son}55` }} />
      <div style={{ fontSize: 13, color: C.giayMo, opacity: 0.8 }}>{ten}</div>
    </div>
  );
}

function GiaSu() {
  const [cheDo, setCheDo] = useState("ngan_gon");
  const [tin, setTin] = useState([]);
  const [nhap, setNhap] = useState("");
  const [dangGui, setDangGui] = useState(false);
  const cuoiRef = useRef(null);

  useEffect(() => { cuoiRef.current?.scrollIntoView({ behavior: "smooth" }); }, [tin, dangGui]);

  const goiY = ["Vì sao có phong trào Phục hưng?", "So sánh CMCN lần 1 và lần 2", "Kể về trống đồng Đông Sơn"];

  async function goiAPI(payload, soLanThu = 2) {
    let loiCuoi = null;
    for (let i = 0; i <= soLanThu; i++) {
      try {
        const res = await fetch("/api/giasu", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) return await res.json();
        let chiTiet = "";
        try { const j = await res.json(); chiTiet = j?.error?.message || JSON.stringify(j); } catch { chiTiet = await res.text().catch(() => ""); }
        loiCuoi = new Error(`lỗi ${res.status}. ${chiTiet}`.trim());
        // lỗi 5xx thường tạm thời -> chờ rồi thử lại; lỗi 4xx thì dừng luôn
        if (res.status < 500) break;
      } catch (e) {
        loiCuoi = e;
      }
      if (i < soLanThu) await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
    throw loiCuoi || new Error("Không rõ lỗi");
  }

  async function gui(noiDung) {
    const text = (noiDung ?? nhap).trim();
    if (!text || dangGui) return;
    const moi = [...tin, { vaiTro: "user", noiDung: text }];
    setTin(moi);
    setNhap("");
    setDangGui(true);
    try {
      // Gộp hướng dẫn hệ thống vào tin nhắn người dùng đầu tiên (không dùng tham số system riêng)
      const huongDan = heThongGiaSu(cheDo);
      const messages = moi.map((m, idx) => {
        let content = m.noiDung;
        if (idx === 0 && m.vaiTro === "user") content = huongDan + "\n\nCâu hỏi của học sinh: " + m.noiDung;
        return { role: m.vaiTro === "user" ? "user" : "assistant", content };
      });
      const data = await goiAPI({
        model: "claude-sonnet-4-5",
        max_tokens: 1000,
        messages,
      });
      const tra = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
      setTin((s) => [...s, { vaiTro: "assistant", noiDung: tra || "Thầy nhận được phản hồi rỗng. Em thử hỏi lại nhé." }]);
    } catch (e) {
      const loi = e?.message || String(e);
      setTin((s) => [...s, { vaiTro: "assistant", loi: true, noiDung:
        "Thầy chưa kết nối được, em thử gửi lại câu hỏi lần nữa nhé.\n\n(Chi tiết kĩ thuật: " + loi + ")" }]);
    } finally {
      setDangGui(false);
    }
  }

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 150px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <GraduationCap size={22} color={C.vang} />
        <h2 style={{ fontSize: 21, fontWeight: 400, margin: 0, flex: 1 }}>Gia sư Lịch sử</h2>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {Object.entries(CHE_DO).map(([k, v]) => (
            <button key={k} onClick={() => setCheDo(k)} className="btn" title={v.mo_ta}
              style={{ background: cheDo === k ? C.son : "transparent", border: `1px solid ${C.son}`, color: C.giay, padding: "6px 11px", borderRadius: 20, cursor: "pointer", fontFamily: "inherit", fontSize: 12.5 }}>
              {v.ten}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", background: "#20160f", border: `1px solid ${C.son}33`, borderRadius: 8, padding: 16, marginBottom: 12 }}>
        {tin.length === 0 && (
          <div style={{ textAlign: "center", padding: "30px 10px", color: C.giayMo }}>
            <Sparkles size={30} color={C.vang} style={{ marginBottom: 12 }} />
            <div style={{ fontSize: 15, marginBottom: 6 }}>Chào em! Thầy sẵn sàng giải đáp Lịch sử lớp 10.</div>
            <div style={{ fontSize: 13, opacity: 0.6, marginBottom: 18 }}>Chế độ hiện tại: <b>{CHE_DO[cheDo].ten}</b> — {CHE_DO[cheDo].mo_ta}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {goiY.map((g, i) => (
                <button key={i} onClick={() => gui(g)} className="btn"
                  style={{ background: "#241a12", border: `1px solid ${C.son}55`, color: C.giay, padding: "8px 12px", borderRadius: 16, cursor: "pointer", fontFamily: "inherit", fontSize: 12.5 }}>
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}
        {tin.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.vaiTro === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
            <div style={{ maxWidth: "82%", padding: "11px 15px", borderRadius: 12, fontSize: 14.5, lineHeight: 1.6,
              background: m.vaiTro === "user" ? C.son : (m.loi ? "#3a1c18" : C.giay), color: m.vaiTro === "user" ? C.giay : (m.loi ? "#f0c9c0" : C.muc),
              border: m.loi ? "1px solid #8b3a2f" : "none",
              borderBottomRightRadius: m.vaiTro === "user" ? 3 : 12, borderBottomLeftRadius: m.vaiTro === "user" ? 12 : 3, whiteSpace: "pre-wrap" }}>
              {m.noiDung}
            </div>
          </div>
        ))}
        {dangGui && (
          <div style={{ display: "flex", gap: 5, padding: "8px 4px" }}>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: C.vang, opacity: 0.4, animation: `fadeUp .6s ${i * 0.15}s infinite alternate` }} />
            ))}
          </div>
        )}
        <div ref={cuoiRef} />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <input value={nhap} onChange={(e) => setNhap(e.target.value)} onKeyDown={(e) => e.key === "Enter" && gui()}
          placeholder="Hỏi thầy về bất kì nội dung nào trong sách..."
          style={{ flex: 1, background: C.giay, color: C.muc, border: "none", borderRadius: 8, padding: "13px 16px", fontFamily: "inherit", fontSize: 15 }} />
        <button onClick={() => gui()} disabled={dangGui || !nhap.trim()} className="btn"
          style={{ background: C.son, border: "none", color: C.giay, width: 52, borderRadius: 8, cursor: dangGui || !nhap.trim() ? "default" : "pointer", opacity: dangGui || !nhap.trim() ? 0.5 : 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Send size={19} />
        </button>
      </div>
    </div>
  );
}
