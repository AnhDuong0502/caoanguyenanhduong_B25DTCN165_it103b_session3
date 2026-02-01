let n=+prompt("Số lượt tả sách hôm nay là :");
let sum=0;
for(let i=0;i<n;i++){
    alert(`Lượt trả sach thứ ${i+1}`);
    let name=prompt('Tên người trả sách:');
    let bookname=prompt('Tên sách:');
    let day;
    
    do{
         day=+prompt(`Số ngày mượn thực tế:`);
       
    }while(!(Number.isInteger(day)&&day>=1));
     if(day<=14){
        console.log(`Trả đúng hạn`)
    }else if(day>=15&&day<=21){
        console.log(`Trả muộn nhẹ+Phạt nhắc nhở`);
        sum++;
    }else if(day>21){
        console.log(`Quá hạn nghiêm trọng+Cần ghi biên bản phạt`);
        sum++
    }
}
console.log(`Tổng số lượt trả là ${n}`);
console.log(`Số lướt trả quá hạn là ${sum}`);