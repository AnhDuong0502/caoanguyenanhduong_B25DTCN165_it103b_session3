
let total = 0;

let complaintSerious = 0;
let complaintMedium = 0;
let complaintLight = 0;
let suggestions = 0;
let positives = 0;

while (true) {
    let hasFeedback = prompt(
        `Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)`
    );

    if (!hasFeedback) continue;

    hasFeedback = hasFeedback.toLowerCase();

    if (hasFeedback === `không`) {
        break;
    }

    if (hasFeedback !== `có`) {
        console.log(`→ Vui lòng nhập 'có' hoặc 'không'`);
        continue;
    }

    let name = ``;
    while (name.trim() === ``) {
        name = prompt(`Nhập tên bạn đọc (không được để trống):`);
    }

    let cardId = prompt(`Nhập mã thẻ bạn đọc (có thể để trống):`);

    let type = Number(
        prompt(
            `Loại phản hồi:
1 = Phàn nàn / Khiếu nại
2 = Đề xuất cải thiện
3 = Phản hồi tích cực`
        )
    );

    let severity = null;

    if (type === 1) {
        severity = Number(
            prompt(
                `Mức độ nghiêm trọng:
1 = Nhẹ
2 = Trung bình
3 = Nghiêm trọng`
            )
        );
    }

    let content = prompt(`Nhập nội dung ngắn gọn:`);

    if (type === 1 && severity === 3) {
        complaintSerious++;
        console.log(`→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng`);
    } else if (type === 1 && severity === 2) {
        complaintMedium++;
        console.log(`→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình`);
    } else if (type === 1 && severity === 1) {
        complaintLight++;
        console.log(`→ Xử lý ngay tại quầy - Khiếu nại nhẹ`);
    } else if (type === 2) {
        suggestions++;
        console.log(`→ Cảm ơn! Đề xuất đã được ghi nhận`);
    } else if (type === 3) {
        positives++;
        console.log(`→ Cảm ơn bạn đã phản hồi tích cực!`);
    } else {
        console.log(`→ Dữ liệu không hợp lệ, phản hồi không được ghi nhận`);
        continue;
    }

    total++;
}

console.log(`===== BÁO CÁO CUỐI CA =====`);
console.log(`Tổng số phản hồi/khiếu nại: ${total}`);
console.log(`Khiếu nại nghiêm trọng (mức 3): ${complaintSerious}`);
console.log(`Khiếu nại trung bình (mức 2): ${complaintMedium}`);
console.log(`Khiếu nại nhẹ (mức 1): ${complaintLight}`);
console.log(`Đề xuất cải thiện: ${suggestions}`);
console.log(`Phản hồi tích cực: ${positives}`);
