import AdminPageShell from "@/components/admin/AdminPageShell";
import LogEditForm from "@/components/admin/forms/LogEditForm";
import { getLogEditMetadata } from "@/lib/admin/pageMetadata";

export async function generateMetadata() {
  return getLogEditMetadata();
}

export default async function LogEditPage({ params }) {
  const { id } = await params;

  return (
    <AdminPageShell>
      <LogEditForm id={id} />
    </AdminPageShell>
  );
}
