import { Controller, Get, Post, Body, Delete, Param } from '@nestjs/common';

let todos: { id: number; task: string }[] = [];

@Controller('todos')
export class TodoController {

  @Get()
  getTodos() {
    return todos;
  }

  @Post()
  addTodo(@Body() body: { task: string }) {
    const newTodo = { id: Date.now(), task: body.task };
    todos.push(newTodo);
    return newTodo;
  }

  @Delete(':id')
  deleteTodo(@Param('id') id: string) {
    todos = todos.filter(todo => todo.id !== Number(id));
    return { message: 'Deleted' };
  }

}