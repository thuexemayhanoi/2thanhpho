# Định dạng tài sản
Mỗi mã là một file thật `assets/<tiền tố>/<MÃ>.js` (ES module, `export default {...}`),
nạp bằng `engine/core.js`, vẽ bằng `engine/render.js`, FX/âm thanh/mẫu dựng bằng `engine/fx-audio.js`,
xem thử bằng `viewer.html`. Không cần build, không phụ thuộc ngoài.

- Nhân vật (NV/VT): parts hình học + chất liệu, rig 22 khớp, 10 morph biểu cảm, viseme tiếng Việt, điểm gắn đạo cụ, trạng thái.
- Bối cảnh (BM/NĐ/C01): lớp nền/giữa/tiền cảnh, vị trí đứng của nhân vật, 3 máy quay, 3 đèn theo thành phố.
- Đạo cụ/sinh vật/mẫu cốt truyện (DC/DK/CT/BS): hình học ghép theo ngữ nghĩa, điểm cầm, trục xoay, trạng thái tương tác.
- Chuyển động (CD): đường cong keyframe theo khớp rig chuẩn, nạp chéo nhân vật tương thích, 24fps.
- Biểu cảm (BC): morph đích + timeline overshoot/hold/release + chớp mắt.
- Kỹ xảo (FX): recipe hạt (emitter/shape/màu/lực) + tham số màu/thời lượng/cường độ/chữ tiếng Việt, vùng an toàn.
- Mẫu dựng (KD): layout phần tử + slot chữ/số, 16:9/9:16/1:1, 6 kiểu mở đầu + 4 kiểu chuyển cảnh khóa theo sheet Lời dẫn.
- Âm thanh (AT): recipe tổng hợp + WAV thật nhúng base64 (22050Hz mono 16-bit) trong chính file tài sản.
- Giọng (GT): hồ sơ giọng + câu thử tiếng Việt đã xuất WAV nhúng base64 (16000Hz), ghi nhãn giọng tổng hợp.
Kiểm tra toàn kho: `node production/tools/qa.mjs` (nạp/chạy/render/giải mã từng mã, chống trùng SHA/hình học).
