const emp=[
    {id:105,name:"arjun",salary:20000,exp:1},
    {id:103,name:"kiran",salary:30000,exp:2},
    {id:104,name:"sneha",salary:60000,exp:5},
    {id:104,name:"priya",salary:45000,exp:3},
    {id:101,name:"rahul",salary:25000,exp:1}
];
/*const findEmp=emp.some((employee)=>
{
    return employee.salary>50000;

});
console.log("is there any person greater than 50000",+findEmp);*/
/*result=[]
const findEmp=emp.filter((employee)=>
{
    if(employee.salary>25000)
    result.push(employee)
});
console.log(result)*/
//reduce/
/*const findemp=emp.reduce((accum,employee)=>{
    if(employee.salary>accum.salary){
        return employee;
    }
return accum;
},{
    name:"",
    salary:0,
    exp:0
});
console.log(findemp);*/
/*const addemp=emp.map((employee)=>{
   return{ 
    id:employee.id,
    name:employee.name,
    salary:employee.salary,
    exp:employee.exp,
    annual:employee.salary*12,
    bonus:employee.salary*0.1
   }

});
console.log(addemp);*/
//findindex
/*const findemp=emp.findLastIndex((employee)=>{
    if (employee.salary>40000){
        return employee;
    }
});
console.log(findemp);*/
//foreach()//
//result=[]
/*const findemp=emp.forEach((employee)=>
{
    if(employee.exp>2){
        result.push({
            name:employee.name,
            salary:employee.salary

        })
    }
});
console.log(result);*/
//emp.shift()
/*emp.unshift({
    id:100,
    name:"sai",
    salary:30000,
    exp:3
})*/
//emp.pop()
/*emp.push({
    id:106,
    name:"sandhya",
    salary:45000,
    exp:2
})*/
//emp.reverse()

//console.log(Array.isArray(emp));
/*const arr=[20,30,45,40,8,2]
console.log(arr.includes(21));
//console.log(arr.join("^"));
console.log(arr.slice(2,4));
arr.splice(1,3,10,20,60);
console.log(arr)
str1="gprec";
val=Array.from(str1);
console.log(val);*/
const find=emp.sort((a,b)=>{
    return a.salary-b.salary;
});
console.log(find);


