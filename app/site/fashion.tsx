import MasonryGrid from "@/components/MasonryGrid";
import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function FashionPage() {
  const { data } = await supabase
    .from("photos")
    .select("*")
    .eq("category_id", 1)
    .order("created_at", { ascending: false });

  return (
    <div>
      <MasonryGrid photos={data ?? []} />
    </div>
  );
}
