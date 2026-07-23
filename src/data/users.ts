export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: 'player' | 'company_admin' | 'super_admin';
  companyId?: number;
}

export const users: User[] = [
  {
    id: 1,
    email: 'admin@nextreserve.com',
    password: 'Admin123!',
    name: 'Super Administrador',
    role: 'super_admin',
  },
  {
    id: 2,
    email: 'gerente@canchasla33.com',
    password: 'Compa33!',
    name: 'Gerente Canchas La 33',
    role: 'company_admin',
    companyId: 1,
  },
  {
    id: 3,
    email: 'gerente@medellintenisclub.com',
    password: 'TenisClub22!',
    name: 'Gerente Medellín Tenis Club',
    role: 'company_admin',
    companyId: 2,
  },
  {
    id: 4,
    email: 'carlos.martinez@email.com',
    password: 'Player123!',
    name: 'Carlos Andrés Martínez',
    role: 'player',
  },
];
