import { Category } from '../models/category.model.js';

export function findAll() {
  return Category.find().select('-_id -__v').sort('_id').lean();
}

export function exists(id) {
  return Category.exists({ id });
}
