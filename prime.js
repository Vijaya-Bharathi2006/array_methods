let i;
const a=11;
let c=0;
for(i=1;i<=a;i++)
{
if (a%i==0){
c++;
}
}
if(c==2){
    console.log("prime");
}
else{
    console.log(" not prime");
}