import {Entity, model, property} from '@loopback/repository';

@model({settings: {mongodb: {collection: 'orders'}}})
export class Order extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
    mongodb: {dataType: 'ObjectID'},
  })
  id?: string;

  @property({
    type: 'string',
    required: true,
  })
  customerName: string;

  @property({
    type: 'date',
    defaultFn: 'now',
  })
  orderDate?: string;

  @property({
    type: 'number',
    required: true,
  })
  totalAmount: number;

  @property({
    type: 'string',
    default: 'pending',
  })
  status?: string;

  constructor(data?: Partial<Order>) {
    super(data);
  }
}

export interface OrderRelations {
  // describe navigational properties here
}

export type OrderWithRelations = Order & OrderRelations;
