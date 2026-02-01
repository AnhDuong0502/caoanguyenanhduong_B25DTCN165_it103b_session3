let choice;
let success=0;
let fail=0;
while(true){
    choice=+prompt(`
            Có yêu cầu gia hạn mới ko?
            1.Có
            2.Không
        ` 
    )
    if(choice===2){
        break;
    }
    if(choice===1){
        let name=prompt(`Tên bạn đọc`);
        let bookname=prompt(`Tên sách  `);
        let day1;
        let day2;
        do{
            day1=+prompt(`Số ngày đã mượn`);
        }while(!(Number.isInteger(day1)&&day1>=1));
         do{
            day2=+prompt(`Số ngày muốn gia hạn`);
        }while(!(Number.isInteger(day2)&&day2>=1));
        if(day1+day2>60){
            console.log(`Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa`);
            fail++;
        }else if(day1>45){
            console.log(`"Không được gia hạn: Đã mượn quá lâu (>45 ngày)`);
            fail++;
        }else if(day1+day2<=30){
            console.log(`Gia hạn thành công`);
            success++;
        }
}
}
console.log(`Số lượt gia hạn thành công:${success}`);
console.log(`Số lượt thất bại ${fail}`);