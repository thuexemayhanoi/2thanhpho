# HAI THÀNH PHỐ AI — Rà soát 250 tập & đề xuất tài sản bổ sung BS

- Tập đã rà: **250/250** (lời dẫn mở đầu, vào chuyện, bước ngoặt, câu/cảnh kết, vai chính/đồng đội/phản diện, chương, cảnh chính/căn cứ) đối chiếu **563 asset gốc** (tên+mô tả+taps) trong `production/source.jsonl` và 5 sheet Excel.
- BS đề xuất: **437** (BS0001–BS0437, liên tục, không trùng mã) → tổng kho dự kiến **563 + 437 = 1000** (~1.000). Không đổi màu đơn thuần/bản sao: mỗi BS có trạng thái tương tác/hình khối/hành vi/lớp âm riêng và ghi mẫu cũ gần nhất không đáp ứng.
- Kiểm trùng bằng chương trình: chuẩn hóa NFC + chữ thường + gom khoảng trắng, so tên BS với 563 tên gốc và nội bộ BS → **trùng tên chính xác = 0**, trùng nội bộ = 0; Jaccard tập từ tên BS–gốc ≥0,6 → **0** cặp gần trùng.
- Độ phủ: BS trích dẫn **250/250 tập**, 888 lượt trích dẫn tập cụ thể. Ưu tiên: P1=49 (dùng ≥4 tập hoặc đạo cụ/bối cảnh/vai/FX chương trận cuối AI226–AI250), P2=312, P3=76 (biểu cảm/âm thanh/mẫu dựng ≤3 tập, trau chuốt).

## BS theo nhóm

| Nhóm | BS | Gốc gần nhất (563) | Thiếu hụt chính |
|---|---:|---|---|

| Đạo cụ | 133 | CT147+DK80+DC45 | 102 tập chưa có CT riêng; DK/DC phần lớn tĩnh/chung, thiếu bản tương tác theo bước ngoặt/câu kết |
| Nhân vật/Vai | 40 | NV13+VT28 | 28 VT chung, thiếu vai phụ chốt câu kết từng tập (bác trông xe, lao công, thẩm phán…) |
| Sinh vật | 20 | VT08/CT023/CT028/CT128/CT129 | Gốc gần như không có nhóm sinh vật riêng ngoài khủng long/rùa/gà/rồng mẫu cốt truyện |
| Bối cảnh | 47 | BM/NĐ/C 14 | Chỉ 14 set (BM01–BM08, NĐ01–NĐ05, C01) cho 250 tập, thiếu sub-set theo cốt truyện hai thành phố |
| Chuyển động | 40 | CD72 | 72 CD chung, thiếu signature 5 chính diện/5 phản diện và động tác hài theo tập |
| Biểu cảm | 24 | BC16 | 16 BC cơ bản, thiếu biểu cảm kép/cầu/đèn và phản ứng sốc giá/cay/nén cười |
| Kỹ xảo | 51 | FX48 | 48 FX nhưng taps chỉ gắn 3 tập mẫu, thiếu cơ chế FX riêng bước ngoặt |
| Âm thanh | 36 | AT64 | 64 AT chung, thiếu lớp âm chốt câu kết/tương tác từng tập |
| Giọng | 22 | GT24 | 24 GT, thiếu giọng vai phụ/sinh vật/đạo cụ nhân hóa chốt câu kết |
| Mẫu dựng | 24 | KD12 | 12 KD, thiếu thẻ chương/lời dẫn 6+4 mẫu/bảng tòa/đấu giá/VAR/hộ chiếu |
| **Tổng** | **437** | **563** | **563+437=1000** |

## Đối chiếu theo chương

| Chương | Tập | Cảnh chính | Tập có CT gốc | Tập chưa CT | BS trích dẫn chương | Lượt trích dẫn |
|---|---|---|---:|---:|---:|---:|

| Đám cưới và gia đình AI | AI001-AI025 | BM01 | 14/25 | 11 | 69 | 81 |
| Phố Hà Nội của tương lai | AI026-AI050 | BM02 | 14/25 | 11 | 104 | 115 |
| Rắc rối với thời gian | AI051-AI075 | BM03 | 12/25 | 13 | 90 | 104 |
| Chuyến đi ngoài vũ trụ | AI076-AI100 | BM04 | 22/25 | 3 | 67 | 88 |
| Công sở không ngủ | AI101-AI125 | BM05 | 16/25 | 9 | 60 | 71 |
| Quán ăn bất ổn | AI126-AI150 | BM06 | 17/25 | 8 | 58 | 71 |
| Trường học biết cãi | AI151-AI175 | BM07 | 13/25 | 12 | 46 | 56 |
| Giải trí liên thành phố | AI176-AI200 | BM08 | 14/25 | 11 | 70 | 98 |
| Cây cầu đòi tự do | AI201-AI225 | C01 | 14/25 | 11 | 73 | 94 |
| Trận cuối trên cầu | AI226-AI250 | C01 | 12/25 | 13 | 87 | 110 |

Nhu cầu đã phủ bởi gốc ở mọi chương: 5 vai chính (mỗi người 50 tập vai chính), 5 phản diện (mỗi người 50 tập), Mít/Ông Tú/Cầu Đồng Bộ, set chính theo chương + căn cứ NĐ01–NĐ05 (mỗi căn cứ 50 tập), giọng người kể/chính/phản diện, biểu cảm/chuyển động/âm thanh/mẫu dựng cơ bản (BC01/BC02/CD01/CD05/KD01/KD02/KD10/KD12 gắn cả 250 tập). Thiếu hụt nằm ở lớp riêng từng tập: đạo cụ tương tác bước ngoặt–câu kết, vai phụ/sinh vật chốt câu, sub-set, FX/âm thanh/giọng/mẫu dựng theo cơ chế truyện.

## Tập có thể đổi nhu cầu khi chốt thoại

- Đã có thoại mẫu 24 cảnh: **AI001, AI026, AI225** — BS liên quan ít đổi nhất.
- **247 tập còn lại** mới có cốt truyện + lời dẫn (Excel: 'Cốt truyện và lời dẫn'); khi chốt thoại, nhóm dễ đổi nhất là BS **Giọng** (vai phụ có thể bị cắt/gộp), **Âm thanh** chốt câu kết, và đạo cụ chỉ xuất hiện trong câu kết một dòng. Đạo cụ bước ngoặt, bối cảnh chương, chuyển động signature và FX cơ chế truyện ít đổi hơn. Trước khi dựng hàng loạt nên rà lại BS P3 + Giọng của tập sắp sản xuất sau khi có thoại.

- Mọi tập 250/250 đều có ít nhất một BS trích dẫn cụ thể; 29 tập vốn chỉ có CT gốc phủ cốt truyện chính đã được bổ sung trích dẫn phụ (vai/giọng/FX/mẫu dựng chốt câu kết) vào BS liên quan.

## Bảng đối chiếu theo tập (250)

| Tập | Chương | Cảnh/Căn cứ | Vai chính+Đồng đội vs Phản diện | Mẫu nổi bật gốc | Số BS trích dẫn | BS |
|---|---|---|---|---|---:|---|

| AI001 | Đám cưới và gia đình AI | BM01/NĐ01 | Claude+ChatGPT vs Hắc Ước | DK05 Ảnh gia đình ghép đôi | 10 | BS0001, BS0194, BS0254, BS0267, BS0272, BS0365, BS0414, BS0415, BS0416, BS0429 |
| AI002 | Đám cưới và gia đình AI | BM01/NĐ02 | ChatGPT+Muse vs Quỷ Bút | CT002 Máy ru ngủ và gấu bông | 11 | BS0102, BS0195, BS0242, BS0263, BS0268, BS0277, BS0327, BS0383, BS0393, BS0415, BS0416 |
| AI003 | Đám cưới và gia đình AI | BM01/NĐ04 | Muse+Grok vs Hỏa Nanh | DK48 Sổ liên lạc | 7 | BS0002, BS0134, BS0243, BS0270, BS0288, BS0415, BS0416 |
| AI004 | Đám cưới và gia đình AI | BM01/NĐ05 | Grok+Claude vs Lão Nuốt Vàng | DC03 Tủ lạnh hai cánh | 6 | BS0003, BS0271, BS0392, BS0415, BS0416, BS0428 |
| AI005 | Đám cưới và gia đình AI | BM01/NĐ04 | Gemini+Claude vs Hỏa Nanh | CT005 Giấy khai sinh đổi tên | 4 | BS0266, BS0282, BS0300, BS0415 |
| AI006 | Đám cưới và gia đình AI | BM01/NĐ04 | Claude+Gemini vs Hỏa Nanh | CT006 Giường tầng kéo dài | 1 | BS0415 |
| AI007 | Đám cưới và gia đình AI | BM01/NĐ01 | ChatGPT+Gemini vs Hắc Ước | CT007 Bộ phát Wi-Fi | 3 | BS0174, BS0197, BS0241 |
| AI008 | Đám cưới và gia đình AI | BM01/NĐ03 | Muse+Claude vs Dạ Hồn | DK49 Khung tranh | 3 | BS0004, BS0305, BS0436 |
| AI009 | Đám cưới và gia đình AI | BM01/NĐ05 | Grok+ChatGPT vs Lão Nuốt Vàng | CT009 Máy dịch tiếng em bé | 1 | BS0402 |
| AI010 | Đám cưới và gia đình AI | BM01/NĐ02 | Gemini+ChatGPT vs Quỷ Bút | CT010 Bảng chia ca trông cháu | 6 | BS0103, BS0175, BS0196, BS0244, BS0337, BS0417 |
| AI011 | Đám cưới và gia đình AI | BM01/NĐ01 | Claude+Grok vs Hắc Ước | CT005 Giấy khai sinh đổi tên | 1 | BS0419 |
| AI012 | Đám cưới và gia đình AI | BM01/NĐ02 | ChatGPT+Claude vs Quỷ Bút | CT012 Máy kẻ vạch laser | 2 | BS0306, BS0335 |
| AI013 | Đám cưới và gia đình AI | BM01/NĐ04 | Muse+Gemini vs Hỏa Nanh | CT013 Bộ áo thế thân ngày Tết | 2 | BS0270, BS0288 |
| AI014 | Đám cưới và gia đình AI | BM01/NĐ05 | Grok+Muse vs Lão Nuốt Vàng | CT014 Robot hút bụi | 2 | BS0104, BS0216 |
| AI015 | Đám cưới và gia đình AI | BM01/NĐ05 | Gemini+Muse vs Lão Nuốt Vàng | CT015 Mô hình nhà hai mặt tiền | 1 | BS0400 |
| AI016 | Đám cưới và gia đình AI | BM01/NĐ04 | Claude+Gemini vs Hỏa Nanh | CT016 Màn hình trò chuyện liên thế hệ | 2 | BS0105, BS0421 |
| AI017 | Đám cưới và gia đình AI | BM01/NĐ02 | ChatGPT+Muse vs Quỷ Bút | DK41 Gói hàng | 3 | BS0005, BS0339, BS0366 |
| AI018 | Đám cưới và gia đình AI | BM01/NĐ03 | Muse+Gemini vs Dạ Hồn | DK68 Gương trang điểm | 2 | BS0006, BS0283 |
| AI019 | Đám cưới và gia đình AI | BM01/NĐ01 | Grok+Gemini vs Hắc Ước | DC14 Mây khối | 5 | BS0007, BS0215, BS0336, BS0342, BS0381 |
| AI020 | Đám cưới và gia đình AI | BM01/NĐ04 | Gemini+Grok vs Hỏa Nanh | DK56 Phong bao lì xì | 1 | BS0008 |
| AI021 | Đám cưới và gia đình AI | BM01/NĐ02 | Claude+Muse vs Quỷ Bút | DK06 Bánh kem cắt đôi | 4 | BS0009, BS0245, BS0313, BS0368 |
| AI022 | Đám cưới và gia đình AI | BM01/NĐ05 | ChatGPT+Grok vs Lão Nuốt Vàng | DK38 Đèn báo nói dối | 1 | BS0010 |
| AI023 | Đám cưới và gia đình AI | BM01/NĐ04 | Muse+Claude vs Hỏa Nanh | CT023 Chó giấy ăn chữ | 1 | BS0305 |
| AI024 | Đám cưới và gia đình AI | BM01/NĐ01 | Grok+ChatGPT vs Hắc Ước | DK42 Bộ điều khiển | 1 | BS0011 |
| AI025 | Đám cưới và gia đình AI | BM01/NĐ01 | Gemini+Claude vs Hắc Ước | CT025 Bản di chúc bất tử | 1 | BS0365 |
| AI026 | Phố Hà Nội của tương lai | BM02/NĐ01 | Claude+Grok vs Hắc Ước | DC05 Xe máy hai đồng hồ | 2 | BS0012, BS0414 |
| AI027 | Phố Hà Nội của tương lai | BM02/NĐ05 | ChatGPT+Claude vs Lão Nuốt Vàng | DK43 Bát phở | 5 | BS0013, BS0223, BS0298, BS0320, BS0371 |
| AI028 | Phố Hà Nội của tương lai | BM02/NĐ02 | Muse+ChatGPT vs Quỷ Bút | CT028 Rùa thu phí | 2 | BS0106, BS0196 |
| AI029 | Phố Hà Nội của tương lai | BM02/NĐ01 | Grok+Gemini vs Hắc Ước | DC07 Ấm trà | 3 | BS0014, BS0321, BS0372 |
| AI030 | Phố Hà Nội của tương lai | BM02/NĐ01 | Gemini+ChatGPT vs Hắc Ước | CT030 Xe chở khách tự lái | 1 | BS0425 |
| AI031 | Phố Hà Nội của tương lai | BM02/NĐ03 | Claude+ChatGPT vs Dạ Hồn | CT031 Mũ đọc ý nghĩ | 2 | BS0107, BS0373 |
| AI032 | Phố Hà Nội của tương lai | BM02/NĐ04 | ChatGPT+Gemini vs Hỏa Nanh | DC08 Cổng dịch chuyển | 6 | BS0015, BS0136, BS0165, BS0322, BS0361, BS0395 |
| AI033 | Phố Hà Nội của tương lai | BM02/NĐ05 | Muse+Gemini vs Lão Nuốt Vàng | CT033 Điều hòa ngoài trời | 7 | BS0108, BS0135, BS0308, BS0359, BS0374, BS0394, BS0431 |
| AI034 | Phố Hà Nội của tương lai | BM02/NĐ01 | Grok+Claude vs Hắc Ước | DK40 Đĩa bay | 5 | BS0016, BS0136, BS0219, BS0375, BS0395 |
| AI035 | Phố Hà Nội của tương lai | BM02/NĐ04 | Gemini+Muse vs Hỏa Nanh | CT035 Cuộn bóng râm | 6 | BS0109, BS0307, BS0333, BS0374, BS0376, BS0394 |
| AI036 | Phố Hà Nội của tương lai | BM02/NĐ02 | Claude+Muse vs Quỷ Bút | CT036 Chung cư hộp diêm | 4 | BS0146, BS0336, BS0377, BS0387 |
| AI037 | Phố Hà Nội của tương lai | BM02/NĐ05 | ChatGPT+Grok vs Lão Nuốt Vàng | DC20 Máy in món ăn | 3 | BS0017, BS0323, BS0378 |
| AI038 | Phố Hà Nội của tương lai | BM02/NĐ04 | Muse+Gemini vs Hỏa Nanh | DK50 Áo tàng hình | 6 | BS0018, BS0220, BS0324, BS0344, BS0352, BS0379 |
| AI039 | Phố Hà Nội của tương lai | BM02/NĐ02 | Grok+ChatGPT vs Quỷ Bút | CT039 Cột đèn giao thông | 7 | BS0221, BS0283, BS0304, BS0325, BS0360, BS0412, BS0426 |
| AI040 | Phố Hà Nội của tương lai | BM02/NĐ02 | Gemini+Grok vs Quỷ Bút | CT040 Biển tên ngõ | 1 | BS0380 |
| AI041 | Phố Hà Nội của tương lai | BM02/NĐ03 | Claude+Grok vs Dạ Hồn | DK41 Gói hàng | 6 | BS0019, BS0147, BS0215, BS0218, BS0381, BS0397 |
| AI042 | Phố Hà Nội của tương lai | BM02/NĐ05 | ChatGPT+Gemini vs Lão Nuốt Vàng | CT042 Vệ tinh tìm chỗ đỗ | 1 | BS0110 |
| AI043 | Phố Hà Nội của tương lai | BM02/NĐ03 | Muse+ChatGPT vs Dạ Hồn | DK53 Loa phóng thanh | 5 | BS0020, BS0169, BS0326, BS0358, BS0382 |
| AI044 | Phố Hà Nội của tương lai | BM02/NĐ01 | Grok+Gemini vs Hắc Ước | CT044 Giường khách sạn trong mơ | 6 | BS0111, BS0289, BS0296, BS0327, BS0357, BS0383 |
| AI045 | Phố Hà Nội của tương lai | BM02/NĐ01 | Gemini+Claude vs Hắc Ước | DK63 Xe buýt | 7 | BS0021, BS0217, BS0322, BS0328, BS0361, BS0384, BS0435 |
| AI046 | Phố Hà Nội của tương lai | BM02/NĐ03 | Claude+Gemini vs Dạ Hồn | CT046 Tàu điện ký ức | 6 | BS0112, BS0198, BS0224, BS0329, BS0366, BS0385 |
| AI047 | Phố Hà Nội của tương lai | BM02/NĐ02 | ChatGPT+Muse vs Quỷ Bút | CT047 Băng chạy bộ dài cả phố | 4 | BS0113, BS0273, BS0330, BS0386 |
| AI048 | Phố Hà Nội của tương lai | BM02/NĐ04 | Muse+Gemini vs Hỏa Nanh | DK70 Chiếc tất | 9 | BS0022, BS0135, BS0211, BS0222, BS0309, BS0315, BS0362, BS0377, BS0387 |
| AI049 | Phố Hà Nội của tương lai | BM02/NĐ04 | Grok+Gemini vs Hỏa Nanh | CT049 Máy khoan xuyên đất | 7 | BS0114, BS0210, BS0236, BS0265, BS0331, BS0388, BS0394 |
| AI050 | Phố Hà Nội của tương lai | BM02/NĐ04 | Gemini+ChatGPT vs Hỏa Nanh | CT050 Biển số phân thân | 4 | BS0164, BS0332, BS0373, BS0389 |
| AI051 | Rắc rối với thời gian | BM03/NĐ02 | Claude+ChatGPT vs Quỷ Bút | DC09 Dải lịch | 9 | BS0023, BS0268, BS0310, BS0326, BS0347, BS0390, BS0414, BS0417, BS0434 |
| AI052 | Rắc rối với thời gian | BM03/NĐ03 | ChatGPT+Gemini vs Dạ Hồn | CT052 Chảo trứng rán | 4 | BS0115, BS0176, BS0311, BS0391 |
| AI053 | Rắc rối với thời gian | BM03/NĐ01 | Muse+Grok vs Hắc Ước | DK35 Gối ngủ | 4 | BS0024, BS0276, BS0289, BS0357 |
| AI054 | Rắc rối với thời gian | BM03/NĐ02 | Grok+Gemini vs Quỷ Bút | DK36 Điện thoại | 5 | BS0025, BS0137, BS0199, BS0421, BS0436 |
| AI055 | Rắc rối với thời gian | BM03/NĐ02 | Gemini+Muse vs Quỷ Bút | DK11 Thiệp cưới | 2 | BS0026, BS0194 |
| AI056 | Rắc rối với thời gian | BM03/NĐ02 | Claude+Muse vs Quỷ Bút | CT056 Bàn phím sửa quá khứ | 1 | BS0305 |
| AI057 | Rắc rối với thời gian | BM03/NĐ01 | ChatGPT+Gemini vs Hắc Ước | CT057 Lồng nhốt ngày mai | 6 | BS0116, BS0139, BS0310, BS0390, BS0410, BS0434 |
| AI058 | Rắc rối với thời gian | BM03/NĐ03 | Muse+Gemini vs Dạ Hồn | DK45 Máy ảnh | 3 | BS0027, BS0279, BS0436 |
| AI059 | Rắc rối với thời gian | BM03/NĐ04 | Grok+Gemini vs Hỏa Nanh | DK42 Bộ điều khiển | 7 | BS0028, BS0246, BS0280, BS0312, BS0345, BS0356, BS0437 |
| AI060 | Rắc rối với thời gian | BM03/NĐ01 | Gemini+Grok vs Hắc Ước | CT060 Thẻ hưu trí đảo tuổi | 1 | BS0313 |
| AI061 | Rắc rối với thời gian | BM03/NĐ03 | Claude+Grok vs Dạ Hồn | DK54 Tập đề thi | 2 | BS0029, BS0140 |
| AI062 | Rắc rối với thời gian | BM03/NĐ05 | ChatGPT+Gemini vs Lão Nuốt Vàng | CT062 Ấm đun hóa thạch | 6 | BS0117, BS0145, BS0177, BS0213, BS0311, BS0391 |
| AI063 | Rắc rối với thời gian | BM03/NĐ01 | Muse+Gemini vs Hắc Ước | DK41 Gói hàng | 4 | BS0030, BS0199, BS0339, BS0366 |
| AI064 | Rắc rối với thời gian | BM03/NĐ02 | Grok+Muse vs Quỷ Bút | CT064 Nồi mì hẹn giờ | 5 | BS0118, BS0141, BS0214, BS0367, BS0399 |
| AI065 | Rắc rối với thời gian | BM03/NĐ04 | Gemini+Claude vs Hỏa Nanh | DK06 Bánh kem cắt đôi | 4 | BS0031, BS0245, BS0368, BS0434 |
| AI066 | Rắc rối với thời gian | BM03/NĐ03 | Claude+ChatGPT vs Dạ Hồn | DK61 Đồng hồ đếm ngược | 3 | BS0032, BS0365, BS0399 |
| AI067 | Rắc rối với thời gian | BM03/NĐ05 | ChatGPT+Gemini vs Lão Nuốt Vàng | CT067 Căn hộ một giây | 4 | BS0119, BS0314, BS0345, BS0437 |
| AI068 | Rắc rối với thời gian | BM03/NĐ04 | Muse+Grok vs Hỏa Nanh | DK70 Chiếc tất | 6 | BS0033, BS0211, BS0315, BS0362, BS0377, BS0387 |
| AI069 | Rắc rối với thời gian | BM03/NĐ04 | Grok+Gemini vs Hỏa Nanh | CT069 Cặp vé hẹn hò | 1 | BS0166 |
| AI070 | Rắc rối với thời gian | BM03/NĐ03 | Gemini+ChatGPT vs Dạ Hồn | DK61 Đồng hồ đếm ngược | 7 | BS0034, BS0316, BS0321, BS0363, BS0372, BS0399, BS0418 |
| AI071 | Rắc rối với thời gian | BM03/NĐ05 | Claude+Muse vs Lão Nuốt Vàng | CT071 Tủ trưng bày tương lai | 2 | BS0120, BS0212 |
| AI072 | Rắc rối với thời gian | BM03/NĐ03 | ChatGPT+Gemini vs Dạ Hồn | CT072 Vạch đua bóng | 3 | BS0247, BS0317, BS0369 |
| AI073 | Rắc rối với thời gian | BM03/NĐ03 | Muse+Claude vs Dạ Hồn | CT073 Hạc giấy trăm tuổi | 2 | BS0318, BS0364 |
| AI074 | Rắc rối với thời gian | BM03/NĐ01 | Grok+ChatGPT vs Hắc Ước | DC10 Vé giấy | 6 | BS0035, BS0138, BS0200, BS0370, BS0398, BS0420 |
| AI075 | Rắc rối với thời gian | BM03/NĐ03 | Gemini+Muse vs Dạ Hồn | CT075 Nồi cơm cháy | 7 | BS0224, BS0269, BS0284, BS0318, BS0329, BS0364, BS0385 |
| AI076 | Chuyến đi ngoài vũ trụ | BM04/NĐ01 | Claude+ChatGPT vs Hắc Ước | CT076 Sổ đỏ Mặt Trăng | 5 | BS0121, BS0186, BS0225, BS0319, BS0414 |
| AI077 | Chuyến đi ngoài vũ trụ | BM04/NĐ02 | ChatGPT+Muse vs Quỷ Bút | CT077 Vòi tiếp nhiên liệu | 4 | BS0150, BS0226, BS0400, BS0401 |
| AI078 | Chuyến đi ngoài vũ trụ | BM04/NĐ05 | Muse+Grok vs Lão Nuốt Vàng | CT078 Lưới bắt sao băng | 2 | BS0184, BS0340 |
| AI079 | Chuyến đi ngoài vũ trụ | BM04/NĐ04 | Grok+Claude vs Hỏa Nanh | CT079 Vợt muỗi vũ trụ | 1 | BS0184 |
| AI080 | Chuyến đi ngoài vũ trụ | BM04/NĐ03 | Gemini+Grok vs Dạ Hồn | CT080 Phễu hố đen | 3 | BS0190, BS0229, BS0280 |
| AI081 | Chuyến đi ngoài vũ trụ | BM04/NĐ02 | Claude+Muse vs Quỷ Bút | CT081 Bộ trang điểm Mặt Trời | 3 | BS0182, BS0185, BS0333 |
| AI082 | Chuyến đi ngoài vũ trụ | BM04/NĐ02 | ChatGPT+Grok vs Quỷ Bút | CT082 Máy phiên dịch vũ trụ | 6 | BS0122, BS0149, BS0292, BS0334, BS0380, BS0400 |
| AI083 | Chuyến đi ngoài vũ trụ | BM04/NĐ01 | Muse+Claude vs Hắc Ước | CT083 Băng dính vá vành sao | 2 | BS0227, BS0262 |
| AI084 | Chuyến đi ngoài vũ trụ | BM04/NĐ05 | Grok+ChatGPT vs Lão Nuốt Vàng | CT084 Chổi rửa đĩa bay | 2 | BS0228, BS0375 |
| AI085 | Chuyến đi ngoài vũ trụ | BM04/NĐ04 | Gemini+ChatGPT vs Hỏa Nanh | CT085 Máy phát tín hiệu | 4 | BS0123, BS0167, BS0230, BS0338 |
| AI086 | Chuyến đi ngoài vũ trụ | BM04/NĐ01 | Claude+Grok vs Hắc Ước | CT086 Bàn nhậu Mặt Trăng | 2 | BS0124, BS0225 |
| AI087 | Chuyến đi ngoài vũ trụ | BM04/NĐ03 | ChatGPT+Claude vs Dạ Hồn | CT087 Bảng nhập mật khẩu tàu | 1 | BS0402 |
| AI088 | Chuyến đi ngoài vũ trụ | BM04/NĐ03 | Muse+ChatGPT vs Dạ Hồn | CT088 Chòm sao trái tim | 6 | BS0125, BS0292, BS0334, BS0340, BS0412, BS0426 |
| AI089 | Chuyến đi ngoài vũ trụ | BM04/NĐ05 | Grok+Muse vs Lão Nuốt Vàng | CT089 Quái vật ăn chữ phí | 2 | BS0192, BS0335 |
| AI090 | Chuyến đi ngoài vũ trụ | BM04/NĐ05 | Gemini+Claude vs Lão Nuốt Vàng | CT090 Bản đồ sao | 2 | BS0126, BS0336 |
| AI091 | Chuyến đi ngoài vũ trụ | BM04/NĐ04 | Claude+ChatGPT vs Hỏa Nanh | CT091 Dây dắt Mặt Trăng | 5 | BS0127, BS0175, BS0186, BS0319, BS0337 |
| AI092 | Chuyến đi ngoài vũ trụ | BM04/NĐ02 | ChatGPT+Muse vs Quỷ Bút | DK59 Hộp cơm | 7 | BS0036, BS0163, BS0230, BS0323, BS0338, BS0378, BS0401 |
| AI093 | Chuyến đi ngoài vũ trụ | BM04/NĐ01 | Muse+Grok vs Hắc Ước | CT093 Trứng ngoài hành tinh | 2 | BS0128, BS0339 |
| AI094 | Chuyến đi ngoài vũ trụ | BM04/NĐ03 | Grok+Claude vs Dạ Hồn | CT094 Ngôi sao ngủ gật | 5 | BS0129, BS0191, BS0276, BS0296, BS0340 |
| AI095 | Chuyến đi ngoài vũ trụ | BM04/NĐ04 | Gemini+Muse vs Hỏa Nanh | CT095 Chậu cây sao Hỏa | 3 | BS0130, BS0226, BS0341 |
| AI096 | Chuyến đi ngoài vũ trụ | BM04/NĐ01 | Claude+Muse vs Hắc Ước | CT096 Áo mưa khổng lồ | 2 | BS0131, BS0342 |
| AI097 | Chuyến đi ngoài vũ trụ | BM04/NĐ05 | ChatGPT+Gemini vs Lão Nuốt Vàng | CT097 Trạm sạc phi thuyền | 4 | BS0132, BS0230, BS0338, BS0343 |
| AI098 | Chuyến đi ngoài vũ trụ | BM04/NĐ02 | Muse+Claude vs Quỷ Bút | CT098 Kính xem nhật thực | 5 | BS0133, BS0150, BS0333, BS0400, BS0401 |
| AI099 | Chuyến đi ngoài vũ trụ | BM04/NĐ04 | Grok+Gemini vs Hỏa Nanh | DK50 Áo tàng hình | 3 | BS0037, BS0344, BS0375 |
| AI100 | Chuyến đi ngoài vũ trụ | BM04/NĐ03 | Gemini+Grok vs Dạ Hồn | DK42 Bộ điều khiển | 7 | BS0038, BS0142, BS0183, BS0280, BS0312, BS0345, BS0437 |
| AI101 | Công sở không ngủ | BM05/NĐ05 | Claude+ChatGPT vs Lão Nuốt Vàng | DC15 Máy in | 3 | BS0039, BS0414, BS0433 |
| AI102 | Công sở không ngủ | BM05/NĐ04 | ChatGPT+Gemini vs Hỏa Nanh | CT102 Bàn họp xuyên thế kỷ | 7 | BS0145, BS0213, BS0260, BS0314, BS0332, BS0346, BS0389 |
| AI103 | Công sở không ngủ | BM05/NĐ02 | Muse+Grok vs Quỷ Bút | CT103 Lon không khí | 2 | BS0347, BS0350 |
| AI104 | Công sở không ngủ | BM05/NĐ03 | Grok+Gemini vs Dạ Hồn | CT104 Đơn nghỉ phép ghi ngày mai | 2 | BS0148, BS0201 |
| AI105 | Công sở không ngủ | BM05/NĐ04 | Gemini+ChatGPT vs Hỏa Nanh | DC17 Thẻ tên | 4 | BS0040, BS0266, BS0272, BS0282 |
| AI106 | Công sở không ngủ | BM05/NĐ05 | Claude+Muse vs Lão Nuốt Vàng | CT106 Bảng nút thang máy | 3 | BS0144, BS0203, BS0348 |
| AI107 | Công sở không ngủ | BM05/NĐ02 | ChatGPT+Grok vs Quỷ Bút | DK38 Đèn báo nói dối | 4 | BS0041, BS0316, BS0363, BS0418 |
| AI108 | Công sở không ngủ | BM05/NĐ01 | Muse+Gemini vs Hắc Ước | CT108 Phiếu lý do đến muộn | 1 | BS0176 |
| AI109 | Công sở không ngủ | BM05/NĐ05 | Grok+ChatGPT vs Lão Nuốt Vàng | DC16 Ghế xoay | 3 | BS0042, BS0159, BS0349 |
| AI110 | Công sở không ngủ | BM05/NĐ02 | Gemini+Grok vs Quỷ Bút | DK66 Bộ hồ sơ nhân sự | 2 | BS0043, BS0433 |
| AI111 | Công sở không ngủ | BM05/NĐ01 | Claude+Grok vs Hắc Ước | CT111 Phiếu lương bằng giờ | 5 | BS0170, BS0202, BS0274, BS0287, BS0410 |
| AI112 | Công sở không ngủ | BM05/NĐ03 | ChatGPT+Claude vs Dạ Hồn | DC18 Máy pha cà phê | 2 | BS0044, BS0297 |
| AI113 | Công sở không ngủ | BM05/NĐ05 | Muse+Gemini vs Lão Nuốt Vàng | CT113 Tấm vách trong suốt | 1 | BS0181 |
| AI114 | Công sở không ngủ | BM05/NĐ04 | Grok+Gemini vs Hỏa Nanh | CT114 Tóc giả khách VIP | 1 | BS0160 |
| AI115 | Công sở không ngủ | BM05/NĐ01 | Gemini+Claude vs Hắc Ước | CT115 Biển hiệu công ty song sinh | 2 | BS0136, BS0395 |
| AI116 | Công sở không ngủ | BM05/NĐ02 | Claude+ChatGPT vs Quỷ Bút | DK67 Hộp thư | 8 | BS0045, BS0143, BS0343, BS0347, BS0350, BS0390, BS0396, BS0433 |
| AI117 | Công sở không ngủ | BM05/NĐ04 | ChatGPT+Gemini vs Hỏa Nanh | CT117 Hộp tiếng vỗ tay | 3 | BS0143, BS0351, BS0396 |
| AI118 | Công sở không ngủ | BM05/NĐ01 | Muse+Grok vs Hắc Ước | CT118 Hộp đựng sản phẩm vô hình | 2 | BS0352, BS0379 |
| AI119 | Công sở không ngủ | BM05/NĐ05 | Grok+Claude vs Lão Nuốt Vàng | CT119 Biển đình công | 1 | BS0353 |
| AI120 | Công sở không ngủ | BM05/NĐ01 | Gemini+Muse vs Hắc Ước | DC29 Cuộn khế ước | 7 | BS0046, BS0202, BS0274, BS0275, BS0285, BS0287, BS0290 |
| AI121 | Công sở không ngủ | BM05/NĐ03 | Claude+Muse vs Dạ Hồn | CT121 Com lê tự bước | 1 | BS0354 |
| AI122 | Công sở không ngủ | BM05/NĐ03 | ChatGPT+Grok vs Dạ Hồn | CT122 Tai nghe thuê người cười | 1 | BS0295 |
| AI123 | Công sở không ngủ | BM05/NĐ02 | Muse+Claude vs Quỷ Bút | DK10 Bút ký | 2 | BS0047, BS0355 |
| AI124 | Công sở không ngủ | BM05/NĐ05 | Grok+ChatGPT vs Lão Nuốt Vàng | CT124 Kỳ lân khởi nghiệp | 3 | BS0159, BS0204, BS0291 |
| AI125 | Công sở không ngủ | BM05/NĐ04 | Gemini+ChatGPT vs Hỏa Nanh | CT125 Dàn màn hình tuyển dụng | 1 | BS0433 |
| AI126 | Quán ăn bất ổn | BM06/NĐ05 | Claude+ChatGPT vs Lão Nuốt Vàng | DC19 Nồi lẩu trong suốt | 7 | BS0048, BS0171, BS0250, BS0263, BS0371, BS0402, BS0414 |
| AI127 | Quán ăn bất ổn | BM06/NĐ03 | ChatGPT+Gemini vs Dạ Hồn | DC20 Máy in món ăn | 3 | BS0049, BS0327, BS0383 |
| AI128 | Quán ăn bất ổn | BM06/NĐ05 | Muse+Gemini vs Lão Nuốt Vàng | CT128 Gà máy và trứng vàng | 2 | BS0205, BS0291 |
| AI129 | Quán ăn bất ổn | BM06/NĐ01 | Grok+Claude vs Hắc Ước | CT129 Rồng ăn ớt | 2 | BS0294, BS0295 |
| AI130 | Quán ăn bất ổn | BM06/NĐ04 | Gemini+Muse vs Hỏa Nanh | DK55 Lọ gia vị | 2 | BS0050, BS0341 |
| AI131 | Quán ăn bất ổn | BM06/NĐ01 | Claude+Muse vs Hắc Ước | CT131 Kem không tan | 1 | BS0432 |
| AI132 | Quán ăn bất ổn | BM06/NĐ03 | ChatGPT+Gemini vs Dạ Hồn | DK41 Gói hàng | 5 | BS0051, BS0147, BS0299, BS0367, BS0397 |
| AI133 | Quán ăn bất ổn | BM06/NĐ02 | Muse+Claude vs Quỷ Bút | CT133 Đũa né món ăn | 1 | BS0250 |
| AI134 | Quán ăn bất ổn | BM06/NĐ05 | Grok+Gemini vs Lão Nuốt Vàng | CT134 Dây chuyền buffet | 3 | BS0273, BS0330, BS0386 |
| AI135 | Quán ăn bất ổn | BM06/NĐ04 | Gemini+Claude vs Hỏa Nanh | CT135 Cặp sầu riêng | 1 | BS0294 |
| AI136 | Quán ăn bất ổn | BM06/NĐ05 | Claude+Grok vs Lão Nuốt Vàng | CT136 Nồi cơm tư vấn đầu tư | 1 | BS0010 |
| AI137 | Quán ăn bất ổn | BM06/NĐ01 | ChatGPT+Claude vs Hắc Ước | CT137 Máy thu lời khen | 1 | BS0349 |
| AI138 | Quán ăn bất ổn | BM06/NĐ02 | Muse+ChatGPT vs Quỷ Bút | CT138 Thực đơn ăn được | 1 | BS0432 |
| AI139 | Quán ăn bất ổn | BM06/NĐ02 | Grok+Gemini vs Quỷ Bút | CT139 Cây xúc xích | 5 | BS0168, BS0180, BS0193, BS0341, BS0406 |
| AI140 | Quán ăn bất ổn | BM06/NĐ03 | Gemini+ChatGPT vs Dạ Hồn | DK43 Bát phở | 7 | BS0052, BS0151, BS0223, BS0367, BS0371, BS0402, BS0432 |
| AI141 | Quán ăn bất ổn | BM06/NĐ03 | Claude+ChatGPT vs Dạ Hồn | CT141 Đĩa gà còn một miếng | 5 | BS0138, BS0200, BS0370, BS0398, BS0420 |
| AI142 | Quán ăn bất ổn | BM06/NĐ04 | ChatGPT+Muse vs Hỏa Nanh | CT142 Kẹo cao su bay | 1 | BS0251 |
| AI143 | Quán ăn bất ổn | BM06/NĐ01 | Muse+Gemini vs Hắc Ước | CT143 Tô súp tàng hình | 1 | BS0324 |
| AI144 | Quán ăn bất ổn | BM06/NĐ05 | Grok+Claude vs Lão Nuốt Vàng | DC18 Máy pha cà phê | 4 | BS0053, BS0171, BS0297, BS0372 |
| AI145 | Quán ăn bất ổn | BM06/NĐ01 | Gemini+Grok vs Hắc Ước | CT145 Dưa hấu hai màu | 1 | BS0336 |
| AI146 | Quán ăn bất ổn | BM06/NĐ04 | Claude+Muse vs Hỏa Nanh | CT146 Bánh cưới nhiều tầng | 1 | BS0368 |
| AI147 | Quán ăn bất ổn | BM06/NĐ02 | ChatGPT+Grok vs Quỷ Bút | CT147 Máy đổi lời thành món | 4 | BS0294, BS0323, BS0378, BS0432 |
| AI148 | Quán ăn bất ổn | BM06/NĐ03 | Muse+Claude vs Dạ Hồn | CT148 Bộ tạp dề cho ma | 3 | BS0152, BS0402, BS0403 |
| AI149 | Quán ăn bất ổn | BM06/NĐ05 | Grok+ChatGPT vs Lão Nuốt Vàng | DC14 Mây khối | 5 | BS0054, BS0246, BS0356, BS0359, BS0431 |
| AI150 | Quán ăn bất ổn | BM06/NĐ03 | Gemini+Claude vs Dạ Hồn | DK60 Bộ đồ ăn gia đình | 4 | BS0055, BS0205, BS0269, BS0284 |
| AI151 | Trường học biết cãi | BM07/NĐ03 | Claude+ChatGPT vs Dạ Hồn | DK48 Sổ liên lạc | 2 | BS0056, BS0414 |
| AI152 | Trường học biết cãi | BM07/NĐ04 | ChatGPT+Muse vs Hỏa Nanh | CT152 Máy chiếu cô giáo | 1 | BS0277 |
| AI153 | Trường học biết cãi | BM07/NĐ02 | Muse+Gemini vs Quỷ Bút | DK10 Bút ký | 3 | BS0057, BS0278, BS0355 |
| AI154 | Trường học biết cãi | BM07/NĐ03 | Grok+Claude vs Dạ Hồn | DK44 Đồng hồ bấm giờ | 3 | BS0058, BS0153, BS0408 |
| AI155 | Trường học biết cãi | BM07/NĐ04 | Gemini+Grok vs Hỏa Nanh | DK54 Tập đề thi | 1 | BS0059 |
| AI156 | Trường học biết cãi | BM07/NĐ02 | Claude+Muse vs Quỷ Bút | CT156 Cửa thoát vẽ tay | 2 | BS0207, BS0264 |
| AI157 | Trường học biết cãi | BM07/NĐ05 | ChatGPT+Grok vs Lão Nuốt Vàng | CT157 Bảng chữ ngoài hành tinh | 1 | BS0266 |
| AI158 | Trường học biết cãi | BM07/NĐ03 | Muse+Claude vs Dạ Hồn | DK79 Cuốn sách | 6 | BS0060, BS0154, BS0206, BS0329, BS0385, BS0409 |
| AI159 | Trường học biết cãi | BM07/NĐ02 | Grok+ChatGPT vs Quỷ Bút | CT159 Cái miệng biết cãi | 1 | BS0409 |
| AI160 | Trường học biết cãi | BM07/NĐ01 | Gemini+Muse vs Hắc Ước | DC24 Cặp sách gập | 1 | BS0061 |
| AI161 | Trường học biết cãi | BM07/NĐ05 | Claude+Grok vs Lão Nuốt Vàng | CT161 Phiếu đổi điểm lấy việc | 1 | BS0417 |
| AI162 | Trường học biết cãi | BM07/NĐ03 | ChatGPT+Claude vs Dạ Hồn | DK34 Vở học sinh | 2 | BS0062, BS0167 |
| AI163 | Trường học biết cãi | BM07/NĐ03 | Muse+ChatGPT vs Dạ Hồn | DC22 Bảng biết nói | 3 | BS0063, BS0155, BS0408 |
| AI164 | Trường học biết cãi | BM07/NĐ05 | Grok+Muse vs Lão Nuốt Vàng | DK35 Gối ngủ | 5 | BS0064, BS0276, BS0289, BS0296, BS0357 |
| AI165 | Trường học biết cãi | BM07/NĐ02 | Gemini+Claude vs Quỷ Bút | CT165 Đề thi toán văn | 1 | BS0056 |
| AI166 | Trường học biết cãi | BM07/NĐ01 | Claude+ChatGPT vs Hắc Ước | DK54 Tập đề thi | 4 | BS0065, BS0206, BS0355, BS0409 |
| AI167 | Trường học biết cãi | BM07/NĐ02 | ChatGPT+Muse vs Quỷ Bút | VT08 Khủng long | 3 | BS0066, BS0277, BS0391 |
| AI168 | Trường học biết cãi | BM07/NĐ04 | Muse+Grok vs Hỏa Nanh | DK33 Rèm sân khấu | 2 | BS0067, BS0232 |
| AI169 | Trường học biết cãi | BM07/NĐ03 | Grok+Claude vs Dạ Hồn | CT169 Tẩy xóa kiến thức | 3 | BS0143, BS0396, BS0409 |
| AI170 | Trường học biết cãi | BM07/NĐ01 | Gemini+ChatGPT vs Hắc Ước | CT170 Cặp đồng hồ múi giờ | 2 | BS0231, BS0435 |
| AI171 | Trường học biết cãi | BM07/NĐ05 | Claude+Muse vs Lão Nuốt Vàng | CT171 Mũ tốt nghiệp tí hon | 1 | BS0027 |
| AI172 | Trường học biết cãi | BM07/NĐ04 | ChatGPT+Grok vs Hỏa Nanh | CT172 Máy đếm tiếng cười | 3 | BS0155, BS0349, BS0408 |
| AI173 | Trường học biết cãi | BM07/NĐ02 | Muse+Claude vs Quỷ Bút | CT173 Mô hình núi lửa | 1 | BS0212 |
| AI174 | Trường học biết cãi | BM07/NĐ01 | Grok+Gemini vs Hắc Ước | CT174 Bóng học sinh tách rời | 3 | BS0189, BS0317, BS0369 |
| AI175 | Trường học biết cãi | BM07/NĐ05 | Gemini+Grok vs Lão Nuốt Vàng | CT175 Tay cầm chơi game | 1 | BS0261 |
| AI176 | Giải trí liên thành phố | BM08/NĐ04 | Claude+ChatGPT vs Hỏa Nanh | DK46 Quả bóng đá | 11 | BS0068, BS0172, BS0220, BS0248, BS0324, BS0344, BS0352, BS0379, BS0407, BS0414, BS0424 |
| AI177 | Giải trí liên thành phố | BM08/NĐ05 | ChatGPT+Muse vs Lão Nuốt Vàng | DK52 Máy quay phim | 8 | BS0069, BS0152, BS0157, BS0233, BS0275, BS0285, BS0290, BS0403 |
| AI178 | Giải trí liên thành phố | BM08/NĐ01 | Muse+Grok vs Hắc Ước | DC46 Bàn cờ | 1 | BS0070 |
| AI179 | Giải trí liên thành phố | BM08/NĐ03 | Grok+Gemini vs Dạ Hồn | DK44 Đồng hồ bấm giờ | 5 | BS0071, BS0207, BS0247, BS0299, BS0313 |
| AI180 | Giải trí liên thành phố | BM08/NĐ04 | Gemini+Claude vs Hỏa Nanh | CT180 Cúp hai đội vô địch | 4 | BS0172, BS0278, BS0407, BS0424 |
| AI181 | Giải trí liên thành phố | BM08/NĐ02 | Claude+Muse vs Quỷ Bút | CT181 Đường đua xoắn | 5 | BS0207, BS0273, BS0299, BS0330, BS0386 |
| AI182 | Giải trí liên thành phố | BM08/NĐ03 | ChatGPT+Gemini vs Dạ Hồn | CT182 Kịch bản trận bóng | 4 | BS0156, BS0404, BS0422, BS0423 |
| AI183 | Giải trí liên thành phố | BM08/NĐ05 | Muse+Claude vs Lão Nuốt Vàng | DC26 Màn chiếu | 3 | BS0072, BS0157, BS0233 |
| AI184 | Giải trí liên thành phố | BM08/NĐ01 | Grok+ChatGPT vs Hắc Ước | CT184 Thảm đấu vật | 7 | BS0172, BS0178, BS0253, BS0298, BS0320, BS0407, BS0424 |
| AI185 | Giải trí liên thành phố | BM08/NĐ05 | Gemini+Muse vs Lão Nuốt Vàng | CT185 Váy tinh vân | 4 | BS0158, BS0187, BS0232, BS0405 |
| AI186 | Giải trí liên thành phố | BM08/NĐ01 | Claude+Grok vs Hắc Ước | CT186 Vịt cao su | 1 | BS0295 |
| AI187 | Giải trí liên thành phố | BM08/NĐ02 | ChatGPT+Claude vs Quỷ Bút | CT187 Máy chấm nói dối | 1 | BS0316 |
| AI188 | Giải trí liên thành phố | BM08/NĐ02 | Muse+ChatGPT vs Quỷ Bút | CT188 Cặp phụ đề biết cãi | 3 | BS0233, BS0286, BS0422 |
| AI189 | Giải trí liên thành phố | BM08/NĐ04 | Grok+Muse vs Hỏa Nanh | CT189 Bể nước treo ngược | 4 | BS0208, BS0252, BS0298, BS0320 |
| AI190 | Giải trí liên thành phố | BM08/NĐ04 | Gemini+ChatGPT vs Hỏa Nanh | CT190 Bộ trống | 1 | BS0168 |
| AI191 | Giải trí liên thành phố | BM08/NĐ03 | Claude+ChatGPT vs Dạ Hồn | DK80 Bình sữa | 4 | BS0073, BS0281, BS0286, BS0297 |
| AI192 | Giải trí liên thành phố | BM08/NĐ01 | ChatGPT+Muse vs Hắc Ước | CT192 Ngựa đạo diễn | 3 | BS0157, BS0209, BS0406 |
| AI193 | Giải trí liên thành phố | BM08/NĐ05 | Muse+Grok vs Lão Nuốt Vàng | DK72 Tấm bảng điểm | 6 | BS0074, BS0232, BS0234, BS0351, BS0405, BS0423 |
| AI194 | Giải trí liên thành phố | BM08/NĐ01 | Grok+Gemini vs Hắc Ước | CT194 Robot một bánh | 1 | BS0204 |
| AI195 | Giải trí liên thành phố | BM08/NĐ04 | Gemini+Grok vs Hỏa Nanh | CT195 Hộp ảo thuật cưa đôi | 3 | BS0254, BS0272, BS0293 |
| AI196 | Giải trí liên thành phố | BM08/NĐ02 | Claude+Muse vs Quỷ Bút | DK49 Khung tranh | 3 | BS0075, BS0212, BS0279 |
| AI197 | Giải trí liên thành phố | BM08/NĐ03 | ChatGPT+Grok vs Dạ Hồn | CT197 Găng quyền anh | 2 | BS0255, BS0265 |
| AI198 | Giải trí liên thành phố | BM08/NĐ03 | Muse+Claude vs Dạ Hồn | DK47 Con ốc sên | 7 | BS0076, BS0156, BS0234, BS0256, BS0404, BS0406, BS0423 |
| AI199 | Giải trí liên thành phố | BM08/NĐ05 | Grok+ChatGPT vs Lão Nuốt Vàng | DC25 Khán đài xếp | 4 | BS0077, BS0286, BS0349, BS0351 |
| AI200 | Giải trí liên thành phố | BM08/NĐ02 | Gemini+Claude vs Quỷ Bút | DK46 Quả bóng đá | 3 | BS0078, BS0248, BS0404 |
| AI201 | Cây cầu đòi tự do | C01/NĐ02 | Claude+ChatGPT vs Quỷ Bút | DK37 Bản thiết kế | 5 | BS0079, BS0262, BS0414, BS0427, BS0430 |
| AI202 | Cây cầu đòi tự do | C01/NĐ05 | ChatGPT+Muse vs Lão Nuốt Vàng | CT202 Vệt mực di động | 1 | BS0306 |
| AI203 | Cây cầu đòi tự do | C01/NĐ01 | Muse+Grok vs Hắc Ước | DK38 Đèn báo nói dối | 8 | BS0080, BS0235, BS0304, BS0316, BS0325, BS0360, BS0363, BS0418 |
| AI204 | Cây cầu đòi tự do | C01/NĐ03 | Grok+Claude vs Dạ Hồn | DK69 Đèn đường | 7 | BS0081, BS0188, BS0307, BS0317, BS0337, BS0369, BS0376 |
| AI205 | Cây cầu đòi tự do | C01/NĐ04 | Gemini+Muse vs Hỏa Nanh | CT205 Dải phân làn tự tách | 1 | BS0332 |
| AI206 | Cây cầu đòi tự do | C01/NĐ04 | Claude+Muse vs Hỏa Nanh | CT206 Lính giấy | 1 | BS0235 |
| AI207 | Cây cầu đòi tự do | C01/NĐ05 | ChatGPT+Grok vs Lão Nuốt Vàng | DK35 Gối ngủ | 7 | BS0082, BS0160, BS0281, BS0295, BS0335, BS0411, BS0425 |
| AI208 | Cây cầu đòi tự do | C01/NĐ01 | Muse+Gemini vs Hắc Ước | DK51 Quầy tính tiền | 6 | BS0083, BS0217, BS0231, BS0328, BS0384, BS0435 |
| AI209 | Cây cầu đòi tự do | C01/NĐ03 | Grok+Gemini vs Dạ Hồn | CT209 Cặp áo điệp viên | 2 | BS0261, BS0354 |
| AI210 | Cây cầu đòi tự do | C01/NĐ02 | Gemini+Claude vs Quỷ Bút | CT210 Ảnh hộ chiếu hai mặt | 4 | BS0160, BS0279, BS0411, BS0425 |
| AI211 | Cây cầu đòi tự do | C01/NĐ05 | Claude+Grok vs Lão Nuốt Vàng | DK41 Gói hàng | 6 | BS0084, BS0342, BS0359, BS0374, BS0381, BS0431 |
| AI212 | Cây cầu đòi tự do | C01/NĐ02 | ChatGPT+Claude vs Quỷ Bút | DC43 Đèn hai màu | 11 | BS0085, BS0221, BS0292, BS0304, BS0325, BS0334, BS0360, BS0376, BS0380, BS0412, BS0426 |
| AI213 | Cây cầu đòi tự do | C01/NĐ05 | Muse+Gemini vs Lão Nuốt Vàng | CT213 Cửa hầm ngụy trang | 5 | BS0165, BS0236, BS0331, BS0348, BS0388 |
| AI214 | Cây cầu đòi tự do | C01/NĐ04 | Grok+Gemini vs Hỏa Nanh | CT214 Kính xuyên tường | 1 | BS0236 |
| AI215 | Cây cầu đòi tự do | C01/NĐ02 | Gemini+ChatGPT vs Quỷ Bút | CT215 Còi báo động hai nửa | 2 | BS0358, BS0382 |
| AI216 | Cây cầu đòi tự do | C01/NĐ03 | Claude+ChatGPT vs Dạ Hồn | CT216 Bộ thẻ oẳn tù tì | 1 | BS0249 |
| AI217 | Cây cầu đòi tự do | C01/NĐ04 | ChatGPT+Muse vs Hỏa Nanh | CT217 Tượng anh hùng xoay | 1 | BS0293 |
| AI218 | Cây cầu đòi tự do | C01/NĐ01 | Muse+Grok vs Hắc Ước | CT218 Máy lọc giọng | 1 | BS0393 |
| AI219 | Cây cầu đòi tự do | C01/NĐ02 | Grok+Claude vs Quỷ Bút | CT219 Ổ khóa câu đố | 4 | BS0160, BS0235, BS0411, BS0425 |
| AI220 | Cây cầu đòi tự do | C01/NĐ04 | Gemini+Grok vs Hỏa Nanh | DC11 Gương hai chiều | 5 | BS0086, BS0322, BS0328, BS0361, BS0384 |
| AI221 | Cây cầu đòi tự do | C01/NĐ03 | Claude+Muse vs Dạ Hồn | CT221 Miệng máy gắn cầu | 1 | BS0301 |
| AI222 | Cây cầu đòi tự do | C01/NĐ01 | ChatGPT+Grok vs Hắc Ước | DK58 Lá đơn | 3 | BS0087, BS0237, BS0302 |
| AI223 | Cây cầu đòi tự do | C01/NĐ05 | Muse+Claude vs Lão Nuốt Vàng | CT223 Dép chân trụ | 1 | BS0301 |
| AI224 | Cây cầu đòi tự do | C01/NĐ03 | Grok+ChatGPT vs Dạ Hồn | DK37 Bản thiết kế | 5 | BS0219, BS0237, BS0331, BS0348, BS0388 |
| AI225 | Cây cầu đòi tự do | C01/NĐ05 | Gemini+Muse vs Lão Nuốt Vàng | DC42 Ghế thị trưởng mạ vàng | 5 | BS0088, BS0257, BS0266, BS0300, BS0427 |
| AI226 | Trận cuối trên cầu | C01/NĐ01 | Claude+ChatGPT vs Hắc Ước | CT226 Con dấu tự hành | 3 | BS0267, BS0413, BS0414 |
| AI227 | Trận cuối trên cầu | C01/NĐ02 | ChatGPT+Muse vs Quỷ Bút | DK49 Khung tranh | 4 | BS0089, BS0179, BS0264, BS0364 |
| AI228 | Trận cuối trên cầu | C01/NĐ05 | Muse+Grok vs Lão Nuốt Vàng | CT228 Hóa đơn căn hộ chung | 7 | BS0173, BS0238, BS0271, BS0346, BS0353, BS0428, BS0430 |
| AI229 | Trận cuối trên cầu | C01/NĐ03 | Grok+Claude vs Dạ Hồn | DK36 Điện thoại | 3 | BS0090, BS0148, BS0201 |
| AI230 | Trận cuối trên cầu | C01/NĐ03 | Gemini+Claude vs Dạ Hồn | CT230 Hai nửa ván cầu | 3 | BS0161, BS0302, BS0413 |
| AI231 | Trận cuối trên cầu | C01/NĐ04 | Claude+Muse vs Hỏa Nanh | CT231 Giáp bảo vệ cầu | 3 | BS0161, BS0302, BS0413 |
| AI232 | Trận cuối trên cầu | C01/NĐ05 | ChatGPT+Grok vs Lão Nuốt Vàng | DK72 Tấm bảng điểm | 6 | BS0091, BS0158, BS0173, BS0278, BS0405, BS0419 |
| AI233 | Trận cuối trên cầu | C01/NĐ02 | Muse+Claude vs Quỷ Bút | DK47 Con ốc sên | 1 | BS0092 |
| AI234 | Trận cuối trên cầu | C01/NĐ01 | Grok+Gemini vs Hắc Ước | CT234 Cánh bay gắn xe máy | 3 | BS0163, BS0265, BS0373 |
| AI235 | Trận cuối trên cầu | C01/NĐ04 | Gemini+Muse vs Hỏa Nanh | CT235 Mô hình cầu mồi | 1 | BS0332 |
| AI236 | Trận cuối trên cầu | C01/NĐ01 | Claude+Grok vs Hắc Ước | DC29 Cuộn khế ước | 5 | BS0093, BS0262, BS0274, BS0287, BS0429 |
| AI237 | Trận cuối trên cầu | C01/NĐ02 | ChatGPT+Claude vs Quỷ Bút | DC31 Dấu câu từ tính | 7 | BS0094, BS0268, BS0326, BS0358, BS0382, BS0421, BS0422 |
| AI238 | Trận cuối trên cầu | C01/NĐ03 | Muse+ChatGPT vs Dạ Hồn | DC36 Lọ thủy tinh | 5 | BS0095, BS0269, BS0284, BS0295, BS0403 |
| AI239 | Trận cuối trên cầu | C01/NĐ04 | Grok+Muse vs Hỏa Nanh | DC37 Lò nhân bản | 8 | BS0096, BS0260, BS0264, BS0270, BS0288, BS0332, BS0346, BS0389 |
| AI240 | Trận cuối trên cầu | C01/NĐ05 | Gemini+ChatGPT vs Lão Nuốt Vàng | DC41 Đồng vàng | 9 | BS0097, BS0271, BS0275, BS0285, BS0290, BS0291, BS0410, BS0419, BS0428 |
| AI241 | Trận cuối trên cầu | C01/NĐ02 | Claude+ChatGPT vs Quỷ Bút | CT241 Bảng lệnh bí mật | 2 | BS0239, BS0430 |
| AI242 | Trận cuối trên cầu | C01/NĐ04 | ChatGPT+Muse vs Hỏa Nanh | CT242 Động cơ đẩy thành phố | 4 | BS0239, BS0240, BS0258, BS0392 |
| AI243 | Trận cuối trên cầu | C01/NĐ01 | Muse+Grok vs Hắc Ước | CT243 Lâu đài bơm hơi | 3 | BS0240, BS0258, BS0259 |
| AI244 | Trận cuối trên cầu | C01/NĐ05 | Grok+Gemini vs Lão Nuốt Vàng | DK28 Ghế băng | 7 | BS0098, BS0138, BS0162, BS0200, BS0370, BS0398, BS0420 |
| AI245 | Trận cuối trên cầu | C01/NĐ03 | Gemini+Grok vs Dạ Hồn | CT245 Tủ hoán đổi phục trang | 5 | BS0238, BS0261, BS0282, BS0300, BS0354 |
| AI246 | Trận cuối trên cầu | C01/NĐ04 | Claude+Muse vs Hỏa Nanh | CT246 Gạch ghép đồ chơi | 1 | BS0237 |
| AI247 | Trận cuối trên cầu | C01/NĐ01 | ChatGPT+Grok vs Hắc Ước | DK65 Cửa khóa điện tử | 6 | BS0099, BS0173, BS0267, BS0283, BS0353, BS0429 |
| AI248 | Trận cuối trên cầu | C01/NĐ05 | Muse+Claude vs Lão Nuốt Vàng | DK60 Bộ đồ ăn gia đình | 5 | BS0100, BS0250, BS0263, BS0293, BS0303 |
| AI249 | Trận cuối trên cầu | C01/NĐ02 | Grok+ChatGPT vs Quỷ Bút | CT249 Hòm phiếu cây cầu | 4 | BS0257, BS0301, BS0303, BS0427 |
| AI250 | Trận cuối trên cầu | BM01/NĐ03 | Gemini+Claude vs Dạ Hồn | DK64 Cuộn dây điện | 5 | BS0101, BS0303, BS0343, BS0350, BS0430 |

Chi tiết từng BS (tên, nhóm, tập/cảnh, công dụng, lý do mẫu cũ không đáp ứng, mô tả tạo hình/hành vi, ưu tiên) nằm trong `bs-audit.json`.
