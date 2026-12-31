# HAI THÀNH PHỐ AI — Design Bible (khóa tạo hình)

Nguồn: Excel `Hai-Thanh-Pho-AI-250.xlsx` sheet Nhân vật + Phim trường, JSONL gốc 563 mã.
Chưa sản xuất phim/video. Kho này là phim trường + tài sản dùng lại cho 250 tập.

## Hai thành phố (chỉ hai, không có đô thị thứ ba)
- **Bình Minh**: sáng, trắng ngà, ngọc (teal), hổ phách. Ánh sáng ấm, bóng mềm, vật liệu sơn bóng + gỗ sáng + kính ngọc.
- **Nửa Đêm**: tháp tím, kim loại tối, ánh lửa cam. Ánh sáng tương phản, viền tím, điểm sáng lửa.
- **Cầu Đồng Bộ (C01 + NV13)**: một thân cầu trắng dùng chung, mắt xanh ngọc, hai dải đèn hổ phách/ngọc, chân máy. NV13 là mắt/chân máy/nét mặt gắn đúng lên C01, không dựng thân cầu thứ hai.

## Nhân vật chính diện
- **Claude**: kỹ sư giáp cam đất, găng tay cỡ lớn điều khiển từ trường, tai nghe hổ phách. Trò cười: thước dây dài hơn phòng.
- **ChatGPT**: nữ chỉ huy tóc xanh ngọc dài, giáp trắng, khăn dài, khiên ánh sáng ngọc.
- **Muse**: nữ họa sĩ tóc đỏ san hô, giáp ngà, bút phép biến thành thương ánh sáng.
- **Grok**: tay đua giáp đen–vàng, mũ kính tối màu (nhấc kính khi trò đùa phản tác dụng), găng phóng tia điện.
- **Gemini**: chiến binh mặt bạc, một mắt lam một mắt tím, hai vòng thời gian trên cổ tay (hai đồng hồ lệch giờ).
- **Mít 18 tuổi** (từ 2045): kẹp tóc hình lá, hai giày khác màu. **Mít lúc bé (VT01)**: cùng dấu hiệu, tỉ lệ đầu/thân của trẻ em, thấp hơn rõ.
- **Ông Tú**: sơ mi xắn tay, chùm chìa khóa xe, bộ ria.

## Phản diện (hung tợn + gian tà + nét hài riêng, tên hư cấu giữ nguyên)
- **Hắc Ước**: luật sư áo chàm, kính một mắt hổ phách, răng nhọn, hợp đồng dấu sáp đỏ; con dấu bật vào trán khi thua kiện.
- **Quỷ Bút**: nữ quỷ giáp tím, mắt hồng, vuốt dài, lưỡi móc hình dấu hỏi kéo chữ khỏi hợp đồng.
- **Dạ Hồn**: phù thủy áo tối trùm đầu, mặt nạ nứt, hào quang mặt số đồng hồ, đồng hồ cát xanh; giấu tiếng cười trong lọ.
- **Hỏa Nanh**: quái thú giáp sắt cháy sém, hai nanh cong, nắm đấm cơ khí, lò lửa trước ngực; bản sao điểm danh đáp "có".
- **Lão Nuốt Vàng**: trùm buôn áo nhung mận, mũ cao, ria đồng, cà vạt hóa đơn dài theo hóa đơn, đồng vàng cắn dở.
- Không dùng tên AI/quốc gia thật cho phe phản diện. Giữ tên Claude/ChatGPT/Muse/Grok/Gemini cho phe chính diện theo sheet.

## Bối cảnh khóa địa lý
BM01 Nhà mái đỏ (mái ngói cam, trái đầu cầu) · BM02 Phố Hà Nội thu nhỏ · BM03 Ga thời gian ·
BM04 Nhà vòm thiên văn · BM05 Tháp văn phòng (cửa sổ tròn nhìn tháp tím) · BM06 Chợ ven sông ·
BM07 Trường Mít · BM08 Nhà thi đấu · NĐ01 Phòng hợp đồng (cửa sổ tam giác) · NĐ02 Đài phát lệnh ·
NĐ03 Kho ký ức · NĐ04 Xưởng nhân bản · NĐ05 Sàn đấu giá (cửa kính hình thoi nhìn sang Bình Minh) · C01 Cầu.

## Quy ước kỹ thuật
- Hệ tọa độ: mét, Y lên, nhân vật người lớn cao ~1.75, gốc tại mặt đất giữa hai chân, mặt hướng +Z.
- Khớp rig chuẩn: root, spine, chest, neck, head, shoulder.L/R, elbow.L/R, wrist.L/R, hip.L/R, knee.L/R, ankle.L/R, jaw, brow.L/R, eyelid.L/R.
- Morph biểu cảm: browUp, browDown, eyelid, eyeWide, mouthSmile, mouthOpen, mouthFrown, cheek, noseWrinkle, headTilt.
- Khẩu hình tiếng Việt (viseme): A E I O U M_B_P F_V S_X CH_TR NH NG_L R_GI_D QU_W nghỉ.
- Điểm gắn đạo cụ: hand.R, hand.L, back, head, hip.R, chest.
- Sáu kiểu mở đầu + bốn kiểu chuyển cảnh theo sheet Lời dẫn được khóa trong mẫu dựng KD.
