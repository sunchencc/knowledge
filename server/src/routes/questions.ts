import { Router } from 'express';
import { createQuestion, getQuestions, searchQuestions } from '../controllers/questionController';

export const questionRoutes = Router();

questionRoutes.get('/search', searchQuestions);
questionRoutes.get('/', getQuestions);
questionRoutes.post('/', createQuestion);
