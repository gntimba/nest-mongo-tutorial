import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Item } from './item.schema';
import { Model } from 'mongoose';

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item.name)
    private readonly itemModel: Model<Item>,
  ) {}

  async findAll(): Promise<Item[]> {
    return this.itemModel.find().exec();
  }
  async findOne(id: string): Promise<Item | null> {
    return this.itemModel.findById(id).exec();
  }
  async create(item: Item): Promise<Item> {
    const newItem = new this.itemModel(item);
    return await newItem.save();
  }
  async update(id: string, item: Item): Promise<Item | null> {
    return this.itemModel.findByIdAndUpdate(id, item, { new: true }).exec();
  }
  async delete(id: string): Promise<Item | null> {
    return this.itemModel.findByIdAndDelete(id).exec();
  }
}
