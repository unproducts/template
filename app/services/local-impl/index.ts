import type { AuthService, DataGateway } from '~~/lib/api';
import { AuthServiceImpl } from './auth-service';

export class DataGatewayImpl implements DataGateway {
  constructor() {}
  getAuthService(): AuthService {
    return new AuthServiceImpl();
  }
}
