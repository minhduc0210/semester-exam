# PROJECT CONTEXT: VIDEO DỰ THI CUỐI HKI (CODE-DRIVEN VIDEO)

> **Mục đích tài liệu:** Cung cấp đầy đủ ngữ cảnh, yêu cầu bài thi, kiến trúc kỹ thuật, kịch bản phân cảnh và danh sách tư liệu để AI Coding Agent (Antigravity) thiết kế và lập trình hoàn chỉnh dự án video bằng code.

---

## 1. Thông tin chung & Yêu cầu đề bài

* **Nhiệm vụ:** Làm video giới thiệu về 1 vấn đề mà học sinh quan tâm (Bài thi cuối HKI — cần đăng ký chủ đề với giáo viên trước khi thực hiện).
* **Chủ đề đã chọn:** **Học sinh dùng mạng xã hội thông minh**
* **Tác giả (Placeholder cần điền):** `Design by: [Họ và tên - Lớp]`
* **Hạn nộp bài:** `19/12/2026`
* **Định dạng nộp:** File video đã xuất bản đuôi **`.mp4`** (1080p, H.264/AAC) — có thể nộp trực tiếp hoặc tải lên YouTube / Google Drive.

### Các yêu cầu bắt buộc (6 tiêu chí + nhận diện)
1. **Thời lượng:** Từ **1,5 phút đến 2 phút** *(mục tiêu thiết kế: **1 phút 45 giây = 105 giây** ở 30fps)*.
2. **Mở đầu & Nhận diện tác giả:**
   * Phần đầu video phải có **tên chủ đề** và **tên tác giả** (hoặc nhóm tác giả).
   * Trong video phải ghi rõ họ tên người làm theo cú pháp: **`Design by .....`** *(Triển khai: xuất hiện lớn ở Intro, Outro và gắn watermark cố định `position: fixed` ở góc màn hình xuyên suốt video)*.
3. **Tư liệu:** Sử dụng **ít nhất 20 tư liệu** (bao gồm hình ảnh, âm thanh, đoạn video) *(mục tiêu thiết kế: **26 file thật** trong thư mục `assets/`)*.
4. **Hiệu ứng:** Có sử dụng các hiệu ứng **chuyển cảnh (Transitions)** và **chuyển động (Animations)**.
5. **Nhạc nền:** Có sử dụng nhạc nền với **âm lượng nhỏ** (không át tiếng nói, khoảng 10% – 15%).
6. **Lồng tiếng:** Có giọng đọc lồng tiếng bám sát nội dung kịch bản.

### Thang điểm chấm bài (Tổng 10 điểm)
| Tiêu chí | Điểm tối đa |
| :--- | :---: |
| Có video do mình tự tạo, có họ tên HS (`Design by ...`) | **5.0 điểm** |
| Đáp ứng đủ 6 tiêu chí kỹ thuật (0.5 điểm / tiêu chí) | **3.0 điểm** |
| Chủ đề có tính giáo dục | **1.0 điểm** |
| Nội dung sáng tạo | **0.5 điểm** |
| Chất lượng âm thanh, hình ảnh tốt | **0.5 điểm** |

---

## 2. Kiến trúc & Ràng buộc kỹ thuật (Tech Stack)

Dự án được triển khai **hoàn toàn bằng code** theo phong cách **Motion Graphics + UI Mockup + 3D**:

* **Core Rendering:** `HyperFrames` (dựng bằng HTML/CSS/JS, render từng khung hình chuẩn xác qua Chromium và ghép thành `.mp4` bằng FFmpeg).
* **Animation & Timeline:** `GSAP` (điều khiển chuyển động chữ, thẻ UI, hình ảnh và đồng bộ timeline).
* **3D Graphics:** `Three.js` (dùng cho 1–2 cảnh điểm nhấn: khối cầu mạng lưới 3D ở Intro & Outro để tối ưu thời gian phát triển).
* **Media Processing:** `FFmpeg` (tối ưu video B-roll đầu vào, hòa âm / auto-ducking, xuất bản `.mp4`).

### Các nguyên tắc kỹ thuật BẮT BUỘC phải tuân thủ
1. **Deterministic Rendering (Quan trọng nhất với Three.js):**
   * HyperFrames ngắt đồng hồ thực (`Date.now()`, `setTimeout`) và ép thời gian render theo từng khung hình (`time = frame / fps`).
   * **KHÔNG ĐƯỢC** dùng vòng lặp `requestAnimationFrame` tự do hay `Math.random()` trong Three.js.
   * Mọi chuyển động 3D (xoay khối cầu, vị trí icon, camera zoom) **BẮT BUỘC** phải được điều khiển đồng bộ theo mốc thời gian của timeline (gắn vào GSAP timeline có `paused: true` và đăng ký vào `window.__timelines`).
2. **Cô lập `z-index` (CSS):**
   * Luôn đặt `isolation: isolate;` cho thẻ bọc từng cảnh (scene wrapper) để tránh lỗi các phần tử nền (`z-index: -1`) bị ẩn mất khi Chromium chụp khung hình.
3. **Tối ưu video B-roll đầu vào trước khi nhúng:**
   * Mọi file `.mp4` B-roll đưa vào `assets/` cần được nén lại thành all-intraframe (`-g 1`) để tránh lỗi Chromium tua khung hình bị chậm/treo khi render:
     ```bash
     ffmpeg -i raw_clip.mp4 -g 1 -keyint_min 1 -c:v libx264 -crf 18 -preset fast optimized_clip.mp4
     ```
4. **Hiệu ứng chuyển cảnh:**
   * Sử dụng bộ **Shader Transitions** (zoom, glitch, morph, slide, fade) của HyperFrames giữa các phân cảnh (`class="clip"`).
5. **Xử lý âm thanh:**
   * Khai báo thẻ `<audio>` trực tiếp trong DOM để HyperFrames trích xuất và hòa âm qua FFmpeg, đặt âm lượng nhạc nền (`bgm_tech.mp3`) ở mức **0.10 – 0.15** (`volume = 0.12`).
   * Tùy chọn nâng cao: Dùng bộ lọc `amix` / `sidechaincompress` (auto-ducking) của FFmpeg để nhạc tự nhỏ xuống khi có giọng đọc.
6. **Lệnh kiểm thử & Xuất bản:**
   * Xem trước trên trình duyệt: `npx hyperframes preview`
   * Xuất file `.mp4` chính thức: `npx hyperframes render --output video-du-thi.mp4`

---

## 3. Kịch bản phân cảnh chi tiết (Timeline 105 giây — ~255 từ)

> **Lưu ý kiến trúc:** Nên tách các mốc thời gian (`SCENE_TIMESTAMPS`) ra một file config riêng để dễ dàng cập nhật lại chính xác sau khi có file ghi âm `voiceover.mp3` thực tế.
> **Watermark xuyên suốt:** Một thẻ `<div>` có `position: fixed` hiển thị nhỏ `Design by: [Họ tên - Lớp]` ở góc dưới bên phải toàn bộ video.

### Cảnh 1: Mở đầu & Đặt vấn đề (`0:00 – 0:15` | 15 giây)
* **Lời bình (Voiceover):**
  > "Mỗi ngày, học sinh chúng ta dành hàng giờ lướt mạng xã hội. Nhưng bạn đang làm chủ công nghệ, hay đang để thuật toán điều khiển mình? Chào mừng đến với chủ đề: Học sinh dùng mạng xã hội thông minh."
* **Hình ảnh & Kỹ thuật:**
  * **Three.js:** Khối cầu mạng lưới 3D xoay chậm, các icon mạng xã hội (`fb`, `tt`, `yt`, `ig`) trôi nổi xung quanh.
  * **GSAP:** Zoom camera vào trung tâm, chữ tiêu đề **"HỌC SINH DÙNG MẠNG XÃ HỘI THÔNG MINH"** bật lên sắc nét kèm dòng **`Design by: [Họ tên - Lớp]`**.
  * **Chuyển cảnh:** HyperFrames Zoom / Glitch.
* **Tư liệu sử dụng:** `bgm_tech.mp3`, `voiceover.mp3`, `sfx_whoosh_1.mp3`, `img_icon_fb.png`, `img_icon_tt.png`, `img_icon_yt.png`, `img_icon_ig.png`.

### Cảnh 2: Mặt trái & Cạm bẫy (`0:15 – 0:40` | 25 giây)
* **Lời bình (Voiceover):**
  > "Không thể phủ nhận, mạng xã hội là kho tri thức khổng lồ giúp ta học tập và kết nối. Thế nhưng, mặt trái của nó lại rất dễ khiến ta sập bẫy: những video ngắn cuốn trôi hàng giờ ôn bài, tin giả lan truyền chóng mặt, hay thậm chí là áp lực đồng trang lứa và bạo lực mạng âm thầm ảnh hưởng đến tâm lý."
* **Hình ảnh & Kỹ thuật:**
  * **Nền:** Video B-roll học sinh lướt điện thoại (`vid_scrolling.mp4`) phủ lớp tối mờ (dark overlay).
  * **GSAP UI Mockup:** 4 thẻ thông báo (Notification Cards) lần lượt nảy ra theo nhịp lời đọc kèm tiếng `sfx_pop.mp3` / `sfx_alert.mp3`, hiển thị ảnh minh họa cho từng cạm bẫy (lãng phí thời gian, tin giả, căng thẳng, bạo lực mạng).
  * **Chuyển cảnh:** Slide ngang mượt.
* **Tư liệu sử dụng:** `vid_scrolling.mp4`, `sfx_pop.mp3`, `sfx_alert.mp3`, `img_clock_waste.png`, `img_fakenews.jpg`, `img_stress.jpg`, `img_cyberbully.jpg`.

### Cảnh 3: Quy tắc 3K thông minh (`0:40 – 1:18` | 38 giây)
* **Lời bình (Voiceover):**
  > "Vậy thế nào là dùng mạng xã hội thông minh? Hãy nhớ quy tắc 3K đơn giản:
  > Thứ nhất, **Kiểm chứng** trước khi tin và chia sẻ. Đừng vội bấm nút chia sẻ khi chưa rõ nguồn gốc thông tin.
  > Thứ hai, **Kiểm soát thời gian**. Hãy tắt thông báo khi học bài, đặt giới hạn mỗi ngày để dành thời gian cho giấc ngủ và đời thực.
  > Thứ ba, **Kết nối văn minh và bảo mật**. Không chia sẻ thông tin nhạy cảm, luôn tôn trọng người khác và biến mạng xã hội thành công cụ học ngoại ngữ, kỹ năng mới."
* **Hình ảnh & Kỹ thuật:**
  * **Layout Dashboard (HTML/CSS + GSAP):** Chia 3 nhịp rõ ràng cho 3 chữ **K** (kèm `sfx_chime.mp3` khi chuyển mỗi chữ K):
    * **K1 (Kiểm chứng):** Hiệu ứng kính lúp quét qua tin tức + B-roll gõ máy tính tìm tài liệu (`vid_typing_laptop.mp4`).
    * **K2 (Kiểm soát thời gian):** Thanh tiến trình thời gian (Screen-time bar) tự chạy bằng CSS/GSAP + ảnh bàn học (`img_study_desk.jpg`) và đồng hồ (`img_timer.png`).
    * **K3 (Kết nối văn minh & bảo mật):** Biểu tượng khiên bảo mật (`img_shield.png`) bật sáng + icon bảo mật (`img_privacy.png`) + B-roll học nhóm (`vid_group_study.mp4`).
  * **Chuyển cảnh:** Fade / Morph nhẹ sang tông màu sáng.
* **Tư liệu sử dụng:** `sfx_chime.mp3`, `img_factcheck.png`, `img_timer.png`, `img_study_desk.jpg`, `img_shield.png`, `img_privacy.png`, `vid_group_study.mp4`, `vid_typing_laptop.mp4`.

### Cảnh 4: Thông điệp hành động (`1:18 – 1:35` | 17 giây)
* **Lời bình (Voiceover):**
  > "Mạng xã hội không xấu, cách chúng ta sử dụng mới tạo nên giá trị. Hãy là một công dân số bản lĩnh: chọn lọc điều hay, lan tỏa năng lượng tích cực và làm chủ thế giới số của chính mình."
* **Hình ảnh & Kỹ thuật:**
  * **GSAP Stagger Grid:** Các hình ảnh và clip tích cực bay vào khung hình xếp thành lưới động.
  * **Typography:** Dòng chữ lớn nổi bật giữa màn hình: **"Công nghệ là công cụ — Bạn mới là người làm chủ."**
  * **Chuyển cảnh:** `sfx_whoosh_2.mp3` + Fade/Zoom.
* **Tư liệu sử dụng:** `img_happy_students.jpg`, `img_creative_work.jpg`, `vid_smiling_student.mp4`, `sfx_whoosh_2.mp3`.

### Cảnh 5: Kết thúc / Outro (`1:35 – 1:45` | 10 giây)
* **Lời bình (Voiceover):**
  > "Cảm ơn thầy cô và các bạn đã lắng nghe!"
* **Hình ảnh & Kỹ thuật:**
  * **Three.js:** Quay lại khối cầu mạng lưới 3D thu nhỏ dần.
  * **GSAP:** Hiện lời cảm ơn + logo trường (nếu có) + **`Design by: [Họ tên - Lớp]`** cỡ lớn. Nhạc nền tăng nhẹ 2 giây rồi fade-out.
* **Tư liệu sử dụng:** Tái sử dụng cảnh 3D + `img_school_logo.png` (tùy chọn) + `bgm_tech.mp3` fade-out.

---

## 4. Danh sách 26 tư liệu trong thư mục `assets/`

Tổng cộng **26 tư liệu** (vượt yêu cầu tối thiểu 20 tư liệu của đề bài):

### Âm thanh (6 file)
1. `assets/audio/voiceover.mp3` — Giọng đọc lồng tiếng toàn bài.
2. `assets/audio/bgm_tech.mp3` — Nhạc nền không lời (Lo-fi / Corporate Tech).
3. `assets/audio/sfx_whoosh_1.mp3` — Tiếng lướt chuyển cảnh 1.
4. `assets/audio/sfx_whoosh_2.mp3` — Tiếng lướt chuyển cảnh 2.
5. `assets/audio/sfx_pop.mp3` — Tiếng bật thông báo (Cảnh 2).
6. `assets/audio/sfx_alert.mp3` — Tiếng cảnh báo nhẹ (Cảnh 2).
7. `assets/audio/sfx_chime.mp3` — Tiếng ting chuyển ý 3K (Cảnh 3). *(Lưu ý: tổng 7 file audio nếu tách whoosh 1 & 2)*

### Video ngắn B-roll (4 file — cắt 4–6 giây/clip, đã tối ưu `-g 1`)
8. `assets/video/vid_scrolling.mp4` — Cận cảnh tay lướt điện thoại.
9. `assets/video/vid_group_study.mp4` — Học sinh thảo luận / học nhóm.
10. `assets/video/vid_typing_laptop.mp4` — Học sinh gõ máy tính tìm tài liệu.
11. `assets/video/vid_smiling_student.mp4` — Học sinh cười vui vẻ, năng động.

### Hình ảnh & Icon (16 file)
12. `assets/images/img_icon_fb.png`
13. `assets/images/img_icon_tt.png`
14. `assets/images/img_icon_yt.png`
15. `assets/images/img_icon_ig.png`
16. `assets/images/img_clock_waste.png`
17. `assets/images/img_fakenews.jpg`
18. `assets/images/img_stress.jpg`
19. `assets/images/img_cyberbully.jpg`
20. `assets/images/img_factcheck.png`
21. `assets/images/img_timer.png`
22. `assets/images/img_study_desk.jpg`
23. `assets/images/img_shield.png`
24. `assets/images/img_privacy.png`
25. `assets/images/img_happy_students.jpg`
26. `assets/images/img_creative_work.jpg`
27. `assets/images/img_school_logo.png` *(tùy chọn)*

---

## 5. Lộ trình triển khai & Chỉ dẫn cho Antigravity

### Quy trình làm việc
1. **Bước 1 (Audio First):** Tạo file `voiceover.mp3`, nghe và đo chính xác mốc giây bắt đầu của 5 cảnh.
2. **Bước 2 (Assets):** Gom đủ 20+ file vào `assets/` (từ Pexels/Pixabay/Mixkit) và chạy script FFmpeg nén `-g 1` cho 4 clip B-roll.
3. **Bước 3 (Coding với Antigravity):**
   * Khởi tạo cấu trúc dự án HyperFrames + GSAP + Three.js.
   * Tạo file cấu hình `config.js` chứa: `AUTHOR_NAME`, `TOPIC_TITLE`, `FPS = 30`, `TOTAL_DURATION = 105`, và object `SCENES` chứa mốc giây từng cảnh.
   * Dựng 5 cảnh HTML/CSS/JS với `isolation: isolate`, đảm bảo Three.js chạy hoàn toàn deterministic theo GSAP timeline.
   * Nếu chưa có file trong `assets/`, tạo fallback UI/placeholder đẹp mắt để vẫn chạy được `npx hyperframes preview` ngay lập tức.
4. **Bước 4 (Render & Kiểm tra):**
   * Chạy `npx hyperframes render --output video-du-thi.mp4`.
   * Kiểm tra lại toàn bộ video theo checklist 10/10 điểm trước khi nộp ngày `19/12/2026`.