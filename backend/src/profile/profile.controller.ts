import { Controller, Get } from '@nestjs/common';

@Controller('profile')
export class ProfileController {

  @Get()
  getProfile() {
    return {
      name: "Juan Dela Cruz",
      course: "BSIT",
      year: "3rd Year",
      email: "juan@example.com"
    };
  }

}