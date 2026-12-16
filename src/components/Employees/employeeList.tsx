
import EmployeeStats from "./employeeStats";
import EmployeeFilter from "./employeeFilter";
import EmployeeTable from "./employeeTable"; 


export default function EmployeeList() {
    return (
        <div>
            <div className="p-4">
                <EmployeeFilter />
            </div>
            <EmployeeStats />
            <div className=" my-4">
                <EmployeeTable />
            </div>


        </div>
    )
}


