import { NextRequest, NextResponse } from "next/server";
import { menuActions } from "@/lib/data";
import { menuItemSchema } from "@/lib/validators";

interface RouteParams {
  params: {
    id: string;
  };
}

// 1. PUT - Mövcud yeməyi redaktə edir (Zod validation ilə)
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    const body = await request.json();

    const existingItem = menuActions.getById(id);
    if (!existingItem) {
      return NextResponse.json({ error: "Yemək tapılmadı" }, { status: 404 });
    }

    // Zod Doğrulaması
    const validation = menuItemSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ 
        error: "Məlumatlar doğru daxil edilməyib", 
        details: validation.error.format() 
      }, { status: 400 });
    }

    const updatedItem = menuActions.update(id, {
      ...validation.data,
      imageUrl: validation.data.imageUrl || null
    });

    return NextResponse.json(updatedItem, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Məlumat yenilənərkən xəta baş verdi" }, { status: 500 });
  }
}

// 2. DELETE - Yeməyi menyudan tamamilə silir
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;

    const isDeleted = menuActions.delete(id);
    if (!isDeleted) {
      return NextResponse.json({ error: "Yemək tapılmadı və ya artıq silinib" }, { status: 404 });
    }

    return NextResponse.json({ message: "Yemək uğurla silindi" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Silinmə zamanı sistem xətası baş verdi" }, { status: 500 });
  }
}