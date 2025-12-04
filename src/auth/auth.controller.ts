import {
  Controller,
  Get,
  Post,
  Render,
  Body,
  Redirect,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('login')
  @Render('login')
  getLogin(@Req() req: any) {
    const error = req.flash?.('error')?.[0];
    return { error };
  }

  @Post('login')
  @UseGuards(AuthGuard('local'))
  // Sau khi login, chuyển tới dashboard có prefix /api
  @Redirect('/api/dashboard')
  postLogin() {
    return;
  }

  @Get('dashboard')
  @UseGuards(AuthGuard('session'))
  @Render('dashboard')
  getDashboard(@Req() req: any) {
    return { user: req.user };
  }

  @Get('logout')
  // Đăng xuất xong quay lại màn hình login có prefix /api
  @Redirect('/api/login')
  logout(@Req() req: any) {
    req.logout?.();
    return;
  }
}
