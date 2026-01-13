import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const form = await req.formData();
  const files = form.getAll("files") as File[];
  const category = Number(form.get("category"));

  for (const file of files) {
    const filePath = `${Date.now()}-${file.name}`;

    const { data: storage, error: uploadError } = await supabase.storage
      .from("photos")
      .upload(filePath, file);

    if (uploadError) return Response.json(uploadError, { status: 500 });

    const url =
`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/photos/${filePath}`;

    await supabase.from("photos").insert({
      url,
      category_id: category,
    });
  }

  return Response.json({ success: true });
}
