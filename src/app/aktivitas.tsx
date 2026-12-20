import ActivityFormPage from "../features/tahap/pages/activity/pages/ActivityFormPage";
import { AppHeader } from "../shared/components/layout/AppHeader";
import { goBackOr } from "../shared/utils/navigation";

export default function AktivitasRoute() {
  return (
    <>
      <AppHeader title="Aktivitas Baru" onBack={() => goBackOr("/home")} />
      <ActivityFormPage onSubmit={() => goBackOr("/home")} />
    </>
  );
}
