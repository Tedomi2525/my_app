import ValidationBadge from "@/components/Employees/upload/validationBadge";
import UploadHistoryStats from "@/components/Employees/upload/uploadHistoryStats";
import UploadHistoryTable from "@/components/Employees/upload/uploadHistoryTable";

export default function UploadHistoryPage() {
    return (
        <div>
            <ValidationBadge />
            <UploadHistoryStats />
            <UploadHistoryTable />
        </div>
    );
}
