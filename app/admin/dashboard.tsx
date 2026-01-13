import UploadForm from "@/components/UploadForm";

export default function Dashboard() {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-2xl mb-4 font-semibold">Admin Dashboard</h1>
      <UploadForm />
    </div>
  );
}
