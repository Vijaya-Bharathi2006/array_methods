const emp=[
    {id:105,name:"arjun",salary:20000,exp:1},
    {id:103,name:"kiran",salary:30000,exp:2},
    {id:104,name:"sneha",salary:60000,exp:5},
    {id:104,name:"priya",salary:45000,exp:3},
    {id:101,name:"rahul",salary:25000,exp:1}
];
const findemp=emp.findLastIndex((employee)=>{
    if (employee.salary>40000){
        return employee;
    }
});
console.log(findemp);
const findemp1=emp.find((employee)=>{
    if (employee.salary>40000){
        return employee;
    }
});
console.log(findemp1);
const findemp2=emp.findIndex((employee)=>{
    if (employee.salary>40000){
        return employee;
    }
});
console.log(findemp2);


