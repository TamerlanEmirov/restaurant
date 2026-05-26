import { NextResponse } from "next/server";
import { orderActions } from "@/lib/data";
import { OrderStatus } from "@/types/order";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    const body = await request.json();
    const { status } = body;

    // Status yoxlanışı (Type guard)
    const validStatuses: OrderStatus[] = ["pending", "preparing", "ready", "served", "cancelled"];
    if (!status || !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: "Yanlış sifariş statusu göndərilib" },
        { status: 400 }
      );
    }

    // data.ts-dəki updateStatus helperini çağırırıq
    const updatedOrder = orderActions.updateStatus(id, status);

    if (!updatedOrder) {
      return NextResponse.json(
        { error: "Sifariş tapılmadı" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updatedOrder });
  } catch (error) {
    return NextResponse.json(
      { error: "Server xətası baş verdi" },
      { status: 500 }
    );
  }
}