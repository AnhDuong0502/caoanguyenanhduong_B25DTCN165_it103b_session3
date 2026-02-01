let num = +prompt(`Hôm nay có bao nhiêu lượt mượn sách `);
if(num<0){
    console.log('số lượt mượn không hợp lệ');
}else{
    for(let i=0;i<num;i++){
        alert(`Lượt mượn thứ ${i+1}`);
        let uname =prompt(`Mời bạn nhập tên người mượn`);
        let bookname=prompt(`Mời bạn nhập tên sách`);
        let day;
        while(true){
            day=+prompt('Mời bạn nhập số ngày muộn');
            if(day>14){
            console.log(`Thời gian mượn vượt quy định (tối đa 14 ngày)`);
            
        }else if(day<=14&&day>0){
            console.log(`Mượn thành công`);
            break;
        }
        }
    }
}
console.log(`Tổng số  lượt mượn hôm nay là ${num}`);