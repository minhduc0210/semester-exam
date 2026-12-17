# HANDOFF — Video Dự Thi Cuối HKI (CONGB812 Aesthetic)

> **Cập nhật lần cuối:** 17/12/2026  
> **Repository:** https://github.com/minhduc0210/semester-exam  
> **Hạn nộp bài:** `19/12/2026`

---

## 1. Thông tin & Yêu cầu cốt lõi
- **Chủ đề:** Học sinh dùng mạng xã hội thông minh
- **Tác giả (Watermark xuyên suốt + Intro + Outro):** `Design by: Hà Khánh Huyền - lớp 9A3`
- **Concept:** **"Hành tinh số của riêng bạn"** — lấy cảm hứng từ **CONGB** (*CONGB812 / Tinh Hà "Say Hi"*, tông xanh đêm sao, tím pastel, vàng hướng dương, bình minh City-Pop).
- **Thông số kỹ thuật:** `1920×1080`, `30fps`, tổng thời lượng **`100.0 giây` (1 phút 40 giây)**, dựng bằng **HyperFrames + GSAP + Three.js**.
- **Nhân vật đại diện:** [assets/images/congb_animated.png](assets/images/congb_animated.png) *(mọi nhân vật nam trong video đều dùng tạo hình này)*.

---

## 2. Những gì đã hoàn thành
1. **Xử lý âm thanh (`assets/audio/`):**
   - Lọc nhiễu, EQ, nén giọng và chuẩn hóa `-16 LUFS` từ 4 file thu âm gốc (`001.aac` – `004​.aac`).
   - Đã xuất [voiceover.mp3](assets/audio/voiceover.mp3) (`100s`) và 5 file tách cảnh `vo_01.mp3` – `vo_05.mp3`.
   - Đã tạo nhạc nền [bgm_tech.mp3](assets/audio/bgm_tech.mp3) (âm lượng `0.12`) và các SFX (`sfx_whoosh_1.mp3`, `sfx_whoosh_2.mp3`, `sfx_pop.mp3`, `sfx_glitch.mp3`, `sfx_alert.mp3`, `sfx_chime.mp3`).
2. **Cảnh 1 — Intro (`0:00 – 16.5s`):**
   - Hành tinh 3D Three.js (`src/scenes/planet3d.js`, đã bật `preserveDrawingBuffer: true`).
   - 4 icon mạng xã hội kích thước lớn (`192×192px`), đến đúng câu *"Chào mừng..."* (`11.45s`) sẽ phát sáng, bay vòng cung và thoát ra ngoài màn hình.
3. **Cảnh 2 — Tinh Hà Tri Thức & Mặt Trái (`16.5s – 39.5s`):**
   - **Pha 1 (`16.5s – 23.8s`):** Vòng xoáy Tinh Hà + 4 chip tri thức + ảnh `img_knowledge_hub.jpg`.
   - **Pha 2 (`23.8s – 39.5s`):** Khung điện thoại cuộn feed dọc (kèm đồng hồ & Screen-Time tăng dần) + khung trình diễn 4 cạm bẫy (`img_trap_reels.jpg`, `img_trap_fakenews.jpg`, `img_trap_peerpressure.jpg`, `img_trap_cyberbully.jpg` — đã dùng nhân vật `congb_animated.png`).
4. **Cảnh 3 — Quy tắc 3K (`39.5s – 75.5s`):**
   - Mở đầu *Bình minh Tinh Hà* + 3 chương nối tiếp, bên trái là `congb_animated.png`, bên phải là **3 giao diện MXH clone bằng code**:
     - **K1 (Facebook):** Có `Nhóm lớp 9A3`, tin giả *"Rồng vàng 2012 miễn thi THPT"* kèm dấu đóng đỏ `✖ TIN GIẢ · DỪNG CHIA SẺ`.
     - **K2 (TikTok):** Sóng nhạc equalizer động, tim nhấp nháy, công tắc `Tắt thông báo` gạt bật và thanh tiến trình chạy mượt.
     - **K3 (Instagram):** Tài khoản `lop.9a3.official`, `hocsinh.9a3`, `CLB Tiếng Anh 9A3`, hiệu ứng thả tim ❤️ và bình luận văn minh.

---

## 3. Việc cần làm tiếp (Buổi sau)
1. **Nâng cấp Cảnh 4 (`75.5s – 90.5s` — Thông điệp hành động):**
   - Hiện mới ở mức cơ bản (3 ô SVG + câu quote). Cần nâng cấp hình ảnh/hiệu ứng (có thể dùng thêm nhân vật `congb_animated.png` hoặc hoạt ảnh động đồng bộ).
2. **Nâng cấp Cảnh 5 (`90.5s – 100.0s` — Outro):**
   - Kiểm tra hành tinh 3D thu nhỏ, lời cảm ơn và `Design by: Hà Khánh Huyền - lớp 9A3` cỡ lớn + fade-out nhạc nền.
3. *(Tùy chọn)* Thay 3 ảnh nhân vật bên trái ở Cảnh 3 bằng 3 ảnh bối cảnh K1–K3 riêng (nếu tạo thêm trên Google Flow).
4. **Kiểm tra & Xuất bản file nộp:**
   - Chạy `npx hyperframes check` đảm bảo `0` lỗi.
   - Chạy `npx hyperframes render --output video-du-thi.mp4` và xem lại toàn bộ video `.mp4` từ đầu đến cuối trước khi nộp ngày `19/12/2026`.

---

## 4. Lệnh chạy nhanh trên máy mới
```bash
git clone https://github.com/minhduc0210/semester-exam.git
cd semester-exam
npm install
npx hyperframes preview --foreground
```
