let password ;
let truepassword =`admin123`
let count=0;
let lock=false;
while(count<2){
    password=prompt(`Mời bạn nhập mật khẩu`);
    
    if(truepassword===password){
    alert(`Đăng nhập thành công`);
    lock=true;
    break;
    }
    count++;
    
}
if (!lock) {
    alert("Hệ thống bị khóa");
}else{
    let choice;
do {
         choice = +prompt(`
Chọn chức năng:
1 - Nhập lô sách mới
2 - Vẽ sơ đồ kệ sách
3 - Thoát
`)
switch(choice){
    case 1:
        let ask =+prompt("Bạn muốn nhập bao nhiêu cuốn sách?");
        let sum = 0;
        for (let i = 1; i <= ask; i++) {
          let price = +prompt(`Nhập giá tiền của cuốn sách ${i}:`);
          if (price <= 0) {
            continue;
          }
          sum += price;//sum này nó sẽ cộng dồn số tiền của từng cuốn sách
        }
        alert(`Tổng giá trị nhập kho đợt này là: ${sum}`);
        break;
    case 2:
        for(let x=1;x<=3;x++){
            for(let y=1;y<=5;y++){
                if(x===2&&y===3){
                    console.log(`Đang sửa chữa`);
                    continue;
                }
                console.log(`khu vực ${x}- kệ ${y}`);
                
            }
        }
        
    break;    
    case 3:
        alert(`Hẹn gặp lại`); 
        break;
    default:
        console.log(`Lỗi nhập liệu`)
}

}while (choice!==3);
}