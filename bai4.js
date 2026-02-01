let choice;
let lose=0;
let found=0;
let nonava=0;
let num;
let total=0;
while(true){
    choice=+prompt(`
            Tiếp tục kiểm kê sách tiếp theo?
            1.Có
            2.Không
        ` 
    );
       if(choice===2){
        break;
    }
    if(choice===1){
        total++;
        let name=prompt(`Tên bạn đọc`);
        let bookname=prompt(`Tên sách  `);
         do{
            num=+prompt(`Số lượng sách:`);
        }while(!(Number.isInteger(num)&&num>=0));
        let status=+prompt( `Tình trạng sách
            1 - Bình thường (có thể cho mượn)
            2 - Mất (không còn trong kho)`
        );
        if(status===2){
            lose++;
        }else if(status===1&&num===0){
            nonava++;
        }else if(status===1&&num>=10){
            found++;
        }else if(status===1&&num>=1){
            found++;
        }
}
}
console.log(`Tổng số sách đã kiểm kê:${total}`);
console.log(`Số sách mất:${lose}`);
console.log(`Số sách hết hàng:${nonava}`);