import { Module } from '@nestjs/common';
import { ProfileController } from './profile/profile.controller';
import { TodoController } from './todo/todo.controller';

@Module({
  controllers: [ProfileController, TodoController],
})
export class AppModule {}