let totalRequests = 0;
let successRequests = 0;
let rejectedRequests = 0;
let pendingRequests = 0;

while (true) {
    let choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
    if (choice === null || choice.toLowerCase() === "không") {
        break;
    }
    if (choice.toLowerCase() !== "có") {
        continue;
    }

    totalRequests++;

    let readerName = prompt("Tên bạn đọc");
    let bookCode = prompt("Mã sách muốn đặt trước");
    let bookName = prompt("Tên sách");

    let waitingDays;
    do {
        waitingDays = +prompt("Số ngày dự kiến chờ");
    } while (!(Number.isInteger(waitingDays) && waitingDays >= 1));

    let priorityLevel;
    do {
        priorityLevel = +prompt(
            `Ưu tiên:
            1 - Sinh viên bình thường
            2 - Giảng viên/Nghiên cứu sinh
            3 - Nhân viên thư viện / Đặc cách`
        );
    } while (priorityLevel !== 1 && priorityLevel !== 2 && priorityLevel !==3 );

    if (waitingDays > 45) {
        console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        rejectedRequests++;
    } else if (priorityLevel === 3) {
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        successRequests++;
    } else if (priorityLevel === 2 && waitingDays <= 30) {
        console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        successRequests++;
    } else if (priorityLevel === 1 && waitingDays <= 21) {
        console.log("Đặt trước thành công");
        successRequests++;
    } else {
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
        pendingRequests++;
    }
}

console.log(`Tổng số yêu cầu đã xử lý: ${totalRequests}`);
console.log(`Số yêu cầu được đặt trước thành công: ${successRequests}`);
console.log(`Số yêu cầu bị từ chối: ${rejectedRequests}`);
console.log(`Số yêu cầu chờ xét duyệt: ${pendingRequests}`);
