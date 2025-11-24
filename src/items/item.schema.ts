import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

@Schema()
export class Item extends Document {
  @ApiProperty()
  @Prop({ required: true })
  name: string;

  @Prop()
  @ApiProperty()
  description: string;

  @Prop({ required: true })
  @ApiProperty()
  price: number;

  @Prop({ default: Date.now })
  @ApiProperty()
  createdAt: Date;
}

export const ItemSchema = SchemaFactory.createForClass(Item);
