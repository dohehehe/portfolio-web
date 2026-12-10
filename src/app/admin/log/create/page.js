import AdminPageShell from "@/components/admin/AdminPageShell";
import LogCreateForm from "@/components/admin/forms/LogCreateForm";
import { getLogCreateMetadata } from "@/lib/admin/pageMetadata";

export const metadata = getLogCreateMetadata();

export default function LogCreatePage() {
  return (
    <AdminPageShell>
      <LogCreateForm />
    </AdminPageShell>
  );
}
