import * as categoryRepository from '../repositories/category.repository.js';
import * as guideRepository from '../repositories/guide.repository.js';

export async function listCategories() {
  const [categories, guides] = await Promise.all([
    categoryRepository.findAll(),
    guideRepository.findAll(),
  ]);

  return categories.map((category) => ({
    ...category,
    guideCount: guides.filter((guide) => guide.category === category.id).length,
  }));
}
