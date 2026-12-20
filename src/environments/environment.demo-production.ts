import { environment as demoEnvironment } from './environment.demo';
import type { Environment } from './environment.model';
import { environment as productionEnvironment } from './environment.production';

export const environment: Environment = {
  ...productionEnvironment,
  demoAccounts: demoEnvironment.demoAccounts,
};
