const toseats=100;
let boseats=60;
 function checkingeligibility(age){
    if (age>18){
        console.log("eligible");
    }
        else{
        console.log("not eligiable");    
    }
 }
function seatsava(){
    if (toseats-boseats>0){
        console.log("seats available");
        boseats=boseats+1;
        console.log(boseats);

    }
}
checkingeligibility(67);
seatsava();