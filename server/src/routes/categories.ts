import { Router } from 'express';
import { getCategories, getCategoryBySlug } from '../controllers/categoryController';

export const categoryRoutes = Router();

categoryRoutes.get('/', getCategories);
categoryRoutes.get('/:slug', getCategoryBySlug);
