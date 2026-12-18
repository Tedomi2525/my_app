import ProfileSection from "./profileSection";
import AccountSection from "./accountSection";
import AttachmentSection from "./attachmentSection";

export default function EmployeeForm() {
    return (
        <form>
            <ProfileSection />
            <AccountSection />
            <AttachmentSection />
        </form>
    );
}
