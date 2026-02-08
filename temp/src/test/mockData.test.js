import { describe, it, expect } from 'vitest';
import { mockProducts, categories } from '../data/mockProducts';

describe('Mock Data', () => {
  it('has correct number of products', () => {
    expect(mockProducts).toHaveLength(15);
  });

  it('all products have required fields', () => {
    mockProducts.forEach(product => {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('category');
      expect(product).toHaveProperty('description');
      expect(product).toHaveProperty('image');
      expect(product).toHaveProperty('rating');
      expect(product).toHaveProperty('stock');
    });
  });

  it('has valid price values', () => {
    mockProducts.forEach(product => {
      expect(product.price).toBeGreaterThan(0);
      expect(typeof product.price).toBe('number');
    });
  });

  it('has categories defined', () => {
    expect(categories.length).toBeGreaterThan(0);
    expect(categories[0].id).toBe('all');
  });
});
