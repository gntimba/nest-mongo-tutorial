import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ItemsService } from './items.service';
import { Item } from './item.schema';
import { ApiCreatedResponse } from '@nestjs/swagger';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  async findAll(): Promise<Item[]> {
    return this.itemsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Item | null> {
    return this.itemsService.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({
    description: 'The record has been successfully created.',
    type: Item,
  })
  async create(@Body() item: Item): Promise<Item> {
    return this.itemsService.create(item);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() item: Item,
  ): Promise<Item | null> {
    return this.itemsService.update(id, item);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<any> {
    return this.itemsService.delete(id);
  }
}
