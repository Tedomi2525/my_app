
import EmployeeStats from "./employeeStats";
import EmployeeFilter from "./employeeFilter";
import EmployeeTable from "./employeeTable"; 


export default function EmployeeList() {
    return (
        <div>
            <EmployeeFilter />
            <EmployeeStats />
            <div className=" my-4">
                <EmployeeTable />
            </div>


        </div>
    )
}


