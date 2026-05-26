export type StaffRole = "admin" | "waiter" | "kitchen";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  password: string; // Demo məqsədli sadə şifrə (real tətbiqlərdə hash-lənmiş şifrə istifadə edilməlidir)
  role: StaffRole;
  status: "active" | "inactive";
  createdAt: string;
}