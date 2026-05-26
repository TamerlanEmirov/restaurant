export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { staffActions } from "@/lib/data";
import { StaffMember } from "@/types/staff";

// GET: Bütün işçilərin siyahısını cədvələ yükləyir
export async function GET() {
  try {
    const staff = staffActions.getAll();
    return NextResponse.json({ success: true, data: staff }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "İşçi siyahısı yüklənərkən xəta" }, { status: 500 });
  }
}

// POST: Yeni işçi profilinin yaradılması
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, role } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: "Bütün xanalar doldurulmalıdır" }, { status: 400 });
    }

    const newStaff: StaffMember = {
      id: `st-${Date.now()}`,
      name,
      email,
      password,
      role,
      status: "active",
      createdAt: new Date().toISOString()
    };

    staffActions.add(newStaff);
    return NextResponse.json({ success: true, data: newStaff }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "İşçi yaradılarkən sistem xətası" }, { status: 500 });
  }
}