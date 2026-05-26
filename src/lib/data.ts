import { MenuItem } from "@/types/menu";
import { Order, OrderStatus } from "@/types/order";
import { StaffMember } from "@/types/staff";
import { RestaurantTable } from "@/types/table";

// 20+ Zəngin Mock Menyu Siyahısı
export let menuStore: MenuItem[] = [
  // --- Əsas Yeməklər (main) ---
  { id: "m1", name: "Quzu Kababı", description: "Təzə quzu əti, quyruq, közlənmiş pomidor və bibər ilə", price: 16.50, category: "main", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 20, createdAt: new Date().toISOString() },
  { id: "m2", name: "Dana Basdırma", description: "Xüsusi sosda marinad olunmuş dana əti kababı", price: 18.00, category: "main", imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 22, createdAt: new Date().toISOString() },
  { id: "m3", name: "Yarpaq Xəngəli", description: "Qovrulmuş qiymə, qızardılmış soğan və qatıq ilə", price: 9.00, category: "main", imageUrl: null, isAvailable: true, preparationTime: 15, createdAt: new Date().toISOString() },
  { id: "m4", name: "Yarpaq Dolması", description: "Üzüm yarpağında quzu və dana əti, nanə və göyərtilər", price: 11.50, category: "main", imageUrl: null, isAvailable: true, preparationTime: 25, createdAt: new Date().toISOString() },
  { id: "m5", name: "Sac İçi Assorti", description: "Sac üzərində quzu əti, toyuq və mövsüm tərəvəzləri", price: 34.00, category: "main", imageUrl: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff9e?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 30, createdAt: new Date().toISOString() },
  { id: "m6", name: "Səbzi Qovurma Plov", description: "Zəfəranlı düyü, qovrulmuş göyərti və quzu əti ilə", price: 14.00, category: "main", imageUrl: null, isAvailable: true, preparationTime: 20, createdAt: new Date().toISOString() },
  { id: "m7", name: "Toyuq Ləvəngisi", description: "Coz qoz və turşu ləvəngisi ilə doldurulmuş kənd toyuğu", price: 16.00, category: "main", imageUrl: null, isAvailable: false, preparationTime: 35, createdAt: new Date().toISOString() },

  // --- Qəlyanaltılar (appetizer) ---
  { id: "m8", name: "Paytaxt Salatı", description: "Klassik üsulla hazırlanmış toyuq ətli rus salatı", price: 5.50, category: "appetizer", imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 8, createdAt: new Date().toISOString() },
  { id: "m9", name: "Manqal Salatı", description: "Közdə bişmiş pomidor, bibər və badımcan, zeytun yağı ilə", price: 6.00, category: "appetizer", imageUrl: null, isAvailable: true, preparationTime: 10, createdAt: new Date().toISOString() },
  { id: "m10", name: "Süzmə Göyərti ilə", description: "Süzmə qatıq, təzə nanə, şüyüd və sarımsaq", price: 4.00, category: "appetizer", imageUrl: null, isAvailable: true, preparationTime: 5, createdAt: new Date().toISOString() },
  { id: "m11", name: "Pendir Assorti", description: "Mütəlli, motal, qoyun pendiri və ağ pendir", price: 9.50, category: "appetizer", imageUrl: null, isAvailable: true, preparationTime: 5, createdAt: new Date().toISOString() },
  { id: "m12", name: "Mərci Şorbası", description: "Limon və qızardılmış çörək (suxari) ilə təmiz mərci", price: 4.50, category: "appetizer", imageUrl: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 12, createdAt: new Date().toISOString() },

  // --- Şirniyyatlar (dessert) ---
  { id: "m13", name: "Azərbaycan Paxlavası", description: "Xalis kərə yağı, qoz və şərbət ilə ev üsulu", price: 4.50, category: "dessert", imageUrl: null, isAvailable: true, preparationTime: 5, createdAt: new Date().toISOString() },
  { id: "m14", name: "Şəkərbura", description: "Fındıq və hil içliyi ilə bəzədilmiş milli şirniyyat", price: 4.00, category: "dessert", imageUrl: null, isAvailable: true, preparationTime: 5, createdAt: new Date().toISOString() },
  { id: "m15", name: "Şokoladlı Fondan", description: "İsti şokolad axınlı keks, vanilli dondurma ilə", price: 7.50, category: "dessert", imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 15, createdAt: new Date().toISOString() },
  { id: "m16", name: "Çizkeyk San Sebastian", description: "Krem pendirli yüngül yanmış üst qatlı çizkeyk", price: 8.00, category: "dessert", imageUrl: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 5, createdAt: new Date().toISOString() },

  // --- İçkilər (beverage) ---
  { id: "m17", name: "Ev Sayı Ayran", description: "Təbii qatıq və nanə ilə hazırlanan sərinləşdirici ayran", price: 2.00, category: "beverage", imageUrl: null, isAvailable: true, preparationTime: 3, createdAt: new Date().toISOString() },
  { id: "m18", name: "Təbii Kompot (Şüşə)", description: "Feyxoa, gilas və ya heyva mövsüm kompotları", price: 4.00, category: "beverage", imageUrl: null, isAvailable: true, preparationTime: 2, createdAt: new Date().toISOString() },
  { id: "m19", name: "Xüsusi Limonad", description: "Təzə sıxılmış limon, nanə və buzlu qonur şəkər", price: 5.50, category: "beverage", imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60", isAvailable: true, preparationTime: 5, createdAt: new Date().toISOString() },
  { id: "m20", name: "Milli Çay Dəstgahı", description: "Kəklikotulu çay, mürəbbə assortisi, limon və qənd", price: 12.00, category: "beverage", imageUrl: null, isAvailable: true, preparationTime: 7, createdAt: new Date().toISOString() }
];
export const staffStore: StaffMember[] = [
  { id: "1", name: "Admin",   email: "admin@restaurant.com",   role: "admin",   password: "123456", status: "active", createdAt: "2024-01-01T00:00:00.000Z" },
  { id: "2", name: "Waiter",  email: "waiter@restaurant.com",  role: "waiter",  password: "123456", status: "active", createdAt: "2024-01-01T00:00:00.000Z" },
  { id: "3", name: "Kitchen", email: "kitchen@restaurant.com", role: "kitchen", password: "123456", status: "active", createdAt: "2024-01-01T00:00:00.000Z" },
];

// Helper funksiyalar (In-memory verilənlər bazası CRUD əməliyyatları üçün)
export const menuActions = {
  getAll: () => menuStore,
  getById: (id: string) => menuStore.find(item => item.id === id),
  getByCategory: (category: string) => menuStore.filter(item => item.category === category),
  add: (item: MenuItem) => {
    menuStore = [item, ...menuStore];
    return item;
  },
  update: (id: string, updatedFields: Partial<MenuItem>) => {
    menuStore = menuStore.map(item => item.id === id ? { ...item, ...updatedFields } : item);
    return menuStore.find(item => item.id === id);
  },
  delete: (id: string) => {
    const exists = menuStore.some(item => item.id === id);
    if (exists) {
      menuStore = menuStore.filter(item => item.id !== id);
      return true;
    }
    return false;
  }
};

// Mövcud digər exportlar eyni qalır
export const tablesStore: RestaurantTable[] = Array.from({ length: 16 }, (_, i) => ({
  id: `t${i + 1}`,
  number: i + 1,
  capacity: i % 2 === 0 ? 4 : 2,
  status: i === 2 ? "occupied" : i === 5 ? "reserved" : "available",
  currentOrderId: i === 2 ? "o1" : null,
  positionX: Math.floor(i / 4),
  positionY: i % 4
}));



// Sifarişlər üçün başlanğıc test məlumatları (Lövhənin boş qalmaması üçün)
export const ordersStore: Order[] = [
  {
    id: "o1",
    tableId: "t3", // tablesStore-dakı index 2-yə (Masa 3) uyğun gəlir
    tableNumber: 3,
    status: "pending", // İlk sütunda görünəcək
    totalAmount: 37.00,
    staffId: "2", // Waiter tərəfindən yaradılıb
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 dəqiqə əvvəl
    updatedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    items: [
      {
        menuItemId: "m1",
        menuItemName: "Quzu Kababı",
        quantity: 2,
        unitPrice: 16.50,
        note: "Soğanı bol olsun"
      },
      {
        menuItemId: "m17",
        menuItemName: "Ev Sayı Ayran",
        quantity: 2,
        unitPrice: 2.00,
        note: "Sərin olsun"
      }
    ]
  },
  {
    id: "o2",
    tableId: "t7",
    tableNumber: 7,
    status: "preparing", // İkinci sütunda görünəcək
    totalAmount: 18.00,
    staffId: "2",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 dəqiqə əvvəl
    updatedAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    items: [
      {
        menuItemId: "m2",
        menuItemName: "Dana Basdırma",
        quantity: 1,
        unitPrice: 18.00,
        note: null
      }
    ]
  },
  {
    id: "o3",
    tableId: "t12",
    tableNumber: 12,
    status: "ready", // Üçüncü sütunda görünəcək
    totalAmount: 20.50,
    staffId: "2",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    items: [
      {
        menuItemId: "m6",
        menuItemName: "Səbzi Qovurma Plov",
        quantity: 1,
        unitPrice: 14.00,
        note: null
      },
      {
        menuItemId: "m8",
        menuItemName: "Paytaxt Salatı",
        quantity: 1,
        unitPrice: 5.50,
        note: "Mayonezi az olsun"
      }
    ]
  }
];

// ... mövcud kodların (menuStore, staffStore, menuActions, tablesStore, ordersStore) eynilə qalır ...

// Sifarişlər üçün in-memory CRUD əməliyyatları
export const orderActions = {
  getAll: () => ordersStore,
  
  getById: (id: string) => ordersStore.find(order => order.id === id),
  
  add: (order: Order) => {
    ordersStore.unshift(order); // Yeni sifarişi massivin əvvəlinə atırıq
    return order;
  },
  
  updateStatus: (id: string, status: OrderStatus) => {
    const order = ordersStore.find(o => o.id === id);
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();
      
      // Əgər sifariş served (təhvil verildi) və ya cancelled olubsa, masanı avtomatik təmizliyə və ya boşa çıxarmaq olar
      if (status === "served") {
        tableActions.updateStatus(order.tableId, "cleaning");
      } else if (status === "cancelled") {
        tableActions.updateStatus(order.tableId, "available");
      }
    }
    return order;
  }
};
// Masalar üçün in-memory CRUD əməliyyatları
// tablesStore const olaraq qalır, ünvanını dəyişmirik
export const tableActions = {
  getAll: () => tablesStore,
  
  getById: (id: string) => tablesStore.find(table => table.id === id),
  
  updateStatus: (id: string, status: RestaurantTable["status"]) => {
    // tablesStore-u yenidən mənimsətmirik (tablesStore = ... etmirik)
    // Sadəcə massiv daxilindəki obyekti tapıb içini yeniləyirik
    const table = tablesStore.find(t => t.id === id);
    if (table) {
      table.status = status;
      // Əgər masa boşalırsa və ya təmizliyə gedirsə, cari sifariş ID-sini təmizləyirik
      table.currentOrderId = (status === "available" || status === "cleaning") ? null : table.currentOrderId;
    }
    return table;
  },
  
  assignOrder: (tableId: string, orderId: string) => {
    const table = tablesStore.find(t => t.id === tableId);
    if (table) {
      table.status = "occupied";
      table.currentOrderId = orderId;
    }
    return table;
  }
};

// ... mövcud kodların (menuStore, staffStore, tablesStore, ordersStore, orderActions, tableActions) eynilə qalır ...

// İşçi heyəti üçün in-memory CRUD əməliyyatları
export const staffActions = {
  // Bütün işçiləri siyahılamaq üçün
  getAll: () => staffStore,
  
  // ID-yə görə tək bir işçini tapmaq
  getById: (id: string) => staffStore.find(staff => staff.id === id),
  
  // Yeni işçi əlavə etmək (Admin paneli üçün)
  add: (member: StaffMember) => {
    staffStore.push(member);
    return member;
  },
  
  // İşçinin rolunu və ya statusunu yeniləmək
  update: (id: string, updatedFields: Partial<Omit<StaffMember, "id" | "createdAt">>) => {
    const member = staffStore.find(staff => staff.id === id);
    if (member) {
      if (updatedFields.name !== undefined) member.name = updatedFields.name;
      if (updatedFields.email !== undefined) member.email = updatedFields.email;
      if (updatedFields.role !== undefined) member.role = updatedFields.role;
      if (updatedFields.status !== undefined) member.status = updatedFields.status;
      if (updatedFields.password !== undefined) member.password = updatedFields.password;
    }
    return member;
  },
  
  // İşçini sistemdən tamamilə silmək
  delete: (id: string) => {
    const index = staffStore.findIndex(staff => staff.id === id);
    if (index !== -1) {
      staffStore.splice(index, 1);
      return true;
    }
    return false;
  }
};