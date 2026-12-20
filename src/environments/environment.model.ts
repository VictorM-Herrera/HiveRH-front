export interface DemoAccount {
  name: string;
  role: 'ADMIN' | 'STAFF' | 'EMPLOYEE';
  identifier: string;
  password: string;
  instruction: string;
}

export interface Environment {
  prod: boolean;
  baseUrl: string;
  demoAccounts: readonly DemoAccount[];
}
