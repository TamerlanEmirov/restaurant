export const dynamic = "force-dynamic"; // İn-memory datanın hər sorğuda canlı yenilənməsi üçün keşləməni tamamilə söndürürük

import { NextResponse } from "next/server";
import { orderActions, tableActions, ordersStore } from "@/lib/data";
import { Order } from "@/types/order";

// --- GET: Bütün Sifarişləri Kanban Lövhəsinə Çəkmək Üçün ---
export async function GET() {
  try {
    // data.ts faylındakı mövcud canlı və mock sifarişləri qaytarır
    return NextResponse.json({ success: true, data: ordersStore });
  } catch (error) {
    return NextResponse.json(
      { error: "Sifarişləri yükləyərkən xəta baş verdi" },
      { status: 500 }
    );
  }
}

// --- POST: Ofisiant Panelindən Yeni Sifariş Qəbul Etmək Üçün ---
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tableId, tableNumber, items, totalAmount } = body;

    // Validasiya: Lazımi məlumatların gəlib-gəlmədiyini yoxlayırıq
    if (!tableId || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Eksik məlumat doldurulub" },
        { status: 400 }
      );
    }

    // Sənin 'Order' tipinə tam uyğun yeni obyekt karkası
    const newOrder: Order = {
      id: `o-${Date.now()}`,
      tableId,
      tableNumber,
      items,
      status: "pending",
      totalAmount,
      staffId: "2", // Defolt olaraq 'waiter' id-si (Gələcəkdə session-dan gələcək)
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // data.ts daxilindəki in-memory massivə yeni sifarişi yazırıq (unshift ilə əvvələ atır)
    orderActions.add(newOrder);

    // Eyni zamanda masanın statusunu 'occupied' edib currentOrderId-ni bu sifarişə bağlayırıq
    tableActions.assignOrder(tableId, newOrder.id);

    return NextResponse.json({ success: true, data: newOrder }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Sifariş prosesində xəta" },
      { status: 500 }
    );
  }
}