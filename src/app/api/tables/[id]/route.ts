import { NextResponse } from "next/server";
import { tableActions } from "@/lib/data"; // Sənin data faylının real import yolu
import { tableStatusSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    const body = await request.json();

    // Zod validator ilə gələn statusu yoxlayırıq
    const validation = tableStatusSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Yanlış masa statusu göndərilib" },
        { status: 400 }
      );
    }

    // Mərkəzi helper funksiyamızı çağırırıq
    const updatedTable = tableActions.updateStatus(id, validation.data.status);

    if (!updatedTable) {
      return NextResponse.json({ error: "Masa tapılmadı" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updatedTable });
  } catch (error) {
    return NextResponse.json({ error: "Server xətası" }, { status: 500 });
  }
}