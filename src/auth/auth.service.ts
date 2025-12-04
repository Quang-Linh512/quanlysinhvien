import { Injectable } from '@nestjs/common';

export interface AuthUser {
  id: number;
  username: string;
}

@Injectable()
export class AuthService {
  // Demo: 1 tài khoản admin cố định
  private readonly demoUser: AuthUser & { password: string } = {
    id: 1,
    username: 'admin',
    password: '123456',
  };

  async validateUser(username: string, password: string): Promise<AuthUser | null> {
    if (username === this.demoUser.username && password === this.demoUser.password) {
      const { password: _pw, ...user } = this.demoUser;
      return user;
    }
    return null;
  }
}
