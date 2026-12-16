export default function CreateEmployeePage() {
    return (
        <div>
            <h1>Create Employee</h1>


        <form className="bg-white p-6 rounded-xl space-y-4">
            <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" id="name" className="form-input" />
            </div>
            <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" id="email" className="form-input" />
            </div>
            <div className="form-group">
                <label htmlFor="position" className="form-label">Position</label>
                <input type="text" id="position" className="form-input" />
            </div>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                Create Employee
            </button>
        </form>
    </div>
    )
}