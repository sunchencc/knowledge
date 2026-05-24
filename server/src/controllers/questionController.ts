import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createQuestion(req: any, res: any) {
  try {
    const { categoryId, title, answer, difficulty = 'medium' } = req.body;

    if (!categoryId || !title || !answer) {
      return res.status(400).json({ error: 'categoryId, title, and answer are required' });
    }

    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const question = await prisma.question.create({
      data: {
        categoryId,
        title,
        answer,
        difficulty,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create question' });
  }
}

export async function getQuestions(req: any, res: any) {
  try {
    const { category, page = '1', pageSize = '20' } = req.query;
    const pageNum = parseInt(page, 10);
    const size = parseInt(pageSize, 10);

    const where: any = {};
    if (category) {
      const cat = await prisma.category.findUnique({ where: { slug: category } });
      if (cat) {
        const childIds = (await prisma.category.findMany({
          where: { parentId: cat.id },
          select: { id: true },
        })).map(c => c.id);
        where.categoryId = { in: [cat.id, ...childIds] };
      }
    }

    const [questions, total] = await Promise.all([
      prisma.question.findMany({
        where,
        include: { category: { select: { id: true, name: true, slug: true } } },
        orderBy: { sortOrder: 'asc' },
        skip: (pageNum - 1) * size,
        take: size,
      }),
      prisma.question.count({ where }),
    ]);

    res.json({
      questions,
      total,
      page: pageNum,
      pageSize: size,
      totalPages: Math.ceil(total / size),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
}

export async function searchQuestions(req: any, res: any) {
  try {
    const { q, page = '1', pageSize = '20' } = req.query;
    const pageNum = parseInt(page, 10);
    const size = parseInt(pageSize, 10);

    if (!q) {
      return res.json({ questions: [], total: 0 });
    }

    const [questions, total] = await Promise.all([
      prisma.question.findMany({
        where: {
          OR: [
            { title: { contains: q } },
            { answer: { contains: q } },
          ],
        },
        include: { category: { select: { id: true, name: true, slug: true } } },
        orderBy: { sortOrder: 'asc' },
        skip: (pageNum - 1) * size,
        take: size,
      }),
      prisma.question.count({
        where: {
          OR: [
            { title: { contains: q } },
            { answer: { contains: q } },
          ],
        },
      }),
    ]);

    res.json({
      questions,
      total,
      page: pageNum,
      pageSize: size,
      totalPages: Math.ceil(total / size),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to search questions' });
  }
}
