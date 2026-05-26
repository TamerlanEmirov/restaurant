import { NextRequest, NextResponse } from "next/server";
import { menuActions } from "@/lib/data";
import { MenuItem } from "@/types/menu";
import { menuItemSchema } from "@/lib/validators";

// 1. GET - Bütün menyunu və ya kateqoriyaya görə filterlənmiş siyahını gətirir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    let menuItems = menuActions.getAll();

    if (category) {
      menuItems = menuActions.getByCategory(category);
    }

    return NextResponse.json(menuItems, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Menyu yüklənərkən xəta baş verdi" }, { status: 500 });
  }
}
// 2. POST - Yeni yemək əlavə edir (Zod validation ilə)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Zod Doğrulaması
    const validation = menuItemSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ 
        error: "Məlumatlar doğru daxil edilməyib", 
        details: validation.error.format() 
      }, { status: 400 });
    }

    const newId = `m${Date.now()}`;
    const newItem: MenuItem = {
      id: newId,
      ...validation.data,
      imageUrl: validation.data.imageUrl || null,
      createdAt: new Date().toISOString()
    };

    const addedItem = menuActions.add(newItem);
    return NextResponse.json(addedItem, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Yemək əlavə edilərkən sistem xətası baş verdi" }, { status: 500 });
  }
}