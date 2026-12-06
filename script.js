let ename=document.getElementById('employeeName');
let profession=document.getElementById('profession');
let age=document.getElementById('age');
let addemp=document.getElementById("addEmployeeBtn");
let dom_msg=document.getElementById("msg");
let employeeList=document.getElementById("employeeList");
addemp.addEventListener("click",validate);

let employees=[];

function validate(){
    if(ename.value=="" || profession.value=="" || age.value==""){
        dom_msg.innerHTML =`
        <p class='error'>Error: Please make sure All fields are filled before adding an employee!</p>`;
    }
    else{
        dom_msg.innerHTML=`
        <p class='success'>Success: Employee added!</p>`;
        addEmployee();
    }
}
function addEmployee(){
    let employee={
        name:ename.value,
        profession:profession.value,
        age:age.value
    }
    employees.push(employee);
    renderEmployees();
}
function renderEmployees(){
    employeeList.innerHTML=" <h3>Added Employees </h3> ";
    if(employees.length==0){
        employeeList.innerHTML+=`<p class="employes"> you have 0 employees.</p>`;
    }
   employees.forEach((employee,index)=>{
    employeeList.innerHTML +=`
     <div class="card">
    <div class="employeetag">
      <p>${index + 1}</p>
      <p>Name: ${employee.name}</p>
      <p>Profession: ${employee.profession}</p>
      <p>Age: ${employee.age}</p>
    </div>
    <button type="button" class="deleteBtn" onclick="deleteEmployee('${employee.name}')">Delete User</button>
  </div>`;
  
   });
}

function deleteEmployee(emname){
    // console.log("Deleting employee at index:", employees.filter((employee)=>employee.name==emname));
    employees=employees.filter((employee)=>employee.name!==emname);
    renderEmployees();
}
