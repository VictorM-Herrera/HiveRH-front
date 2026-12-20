import type { Environment } from './environment.model';

const demoPassword = 'ColmenaDemo-8vQ4';

export const environment: Environment = {
  prod: false,
  baseUrl: 'http://localhost:8080',
  demoAccounts: [
    {
      name: 'Admin',
      role: 'ADMIN',
      identifier: 'admin@hiverh.com',
      password: '123',
      instruction:
        'Entrá a Sucursales, Departamentos o Puestos para ver cómo se organiza la empresa.',
    },
    {
      name: 'Vera',
      role: 'STAFF',
      identifier: '99000004@hiverh.com',
      password: demoPassword,
      instruction:
        'Abrí Vacaciones o Licencias del equipo. Hay solicitudes pendientes para revisar, incluida una licencia con PDF.',
    },
    {
      name: 'Nico',
      role: 'STAFF',
      identifier: '99000005@hiverh.com',
      password: demoPassword,
      instruction: 'Entrá a Empleados y probá los filtros, el alta o la edición de un perfil.',
    },
    {
      name: 'Alex',
      role: 'EMPLOYEE',
      identifier: '99000001@hiverh.com',
      password: demoPassword,
      instruction: 'Abrí Mis vacaciones para ver una solicitud pendiente o crear una nueva.',
    },
    {
      name: 'Mora',
      role: 'EMPLOYEE',
      identifier: '99000002@hiverh.com',
      password: demoPassword,
      instruction: 'Abrí Mis licencias para consultar la solicitud y ver el certificado adjunto.',
    },
    {
      name: 'Sam',
      role: 'EMPLOYEE',
      identifier: '99000003@hiverh.com',
      password: '99000003',
      instruction:
        'Probá el primer ingreso. HiveRH te va a pedir que cambies la contraseña antes de continuar.',
    },
  ],
};
