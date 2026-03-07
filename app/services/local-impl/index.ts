import type { AuthService, DataGateway, UserService } from '~~/lib/api';
import { AuthServiceImpl } from './auth-service';
import { UserServiceImpl } from './user-service';
import { useDB } from './_db';
import type { LocalDB } from './_db';

export class DataGatewayImpl implements DataGateway {
  private db: LocalDB;
  constructor() {
    this.db = useDB();
  }
  getAuthService(): AuthService {
    return new AuthServiceImpl(this.db);
  }
  getUserService(): UserService {
    return new UserServiceImpl(this.db);
  }
}
