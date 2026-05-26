import { NextRequest, NextResponse } from "next/server";
import { staffActions } from "@/lib/data";

interface RouteParams {
  params: {
    id: string;
  };
}

// PATCH: Rol və ya statusun qismən yenilənməsi
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    const body = await request.json();

    const existingMember = staffActions.getById(id);
    if (!existingMember) {
      return NextResponse.json({ error: "İşçi tapılmadı" }, { status: 404 });
    }

    const updatedMember = staffActions.update(id, body);
    return NextResponse.json({ success: true, data: updatedMember }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Məlumat yenilənərkən xəta baş verdi" }, { status: 500 });
  }
}