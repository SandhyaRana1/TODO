// import { Request, Response } from 'express';
// import pool from '../config/database';
// import redisClient from '../config/redis';

// // @desc   Create a task
// // @route  POST /api/tasks
// export const createTask = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { title, description, group_id } = req.body;

//     if (!title) {
//       res.status(400).json({ message: 'Title is required' });
//       return;
//     }

//     // If group_id provided, check it exists
//     if (group_id) {
//       const group = await pool.query('SELECT id FROM groups WHERE id = $1', [group_id]);
//       if (group.rows.length === 0) {
//         res.status(404).json({ message: 'Group not found' });
//         return;
//       }
//     }

//     const result = await pool.query(
//       `INSERT INTO tasks (title, description, owner_id, group_id)
//        VALUES ($1, $2, $3, $4)
//        RETURNING id, title, description, status, owner_id, group_id, created_at`,
//       [title, description || null, req.user?.id, group_id || null]
//     );

//     // Invalidate tasks cache
//     await redisClient.del('tasks:all');

//     res.status(201).json({
//       message: '✅ Task created successfully',
//       task: result.rows[0],
//     });
//   } catch (error) {
//     console.error('createTask error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Get all tasks
// // @route  GET /api/tasks
// export const getTasks = async (req: Request, res: Response): Promise<void> => {
//   try {
//     // Check Redis cache first
//     const cached = await redisClient.get('tasks:all');
//     if (cached) {
//       res.status(200).json({ tasks: JSON.parse(cached), fromCache: true });
//       return;
//     }

//     const result = await pool.query(`
//       SELECT 
//         t.id, t.title, t.description, t.status,
//         t.created_at, t.updated_at,
//         u.id AS owner_id, u.name AS owner_name,
//         g.id AS group_id, g.name AS group_name
//       FROM tasks t
//       LEFT JOIN users u ON t.owner_id = u.id
//       LEFT JOIN groups g ON t.group_id = g.id
//       ORDER BY t.created_at DESC
//     `);

//     // Cache for 60 seconds
//     await redisClient.setEx('tasks:all', 60, JSON.stringify(result.rows));

//     res.status(200).json({ tasks: result.rows, fromCache: false });
//   } catch (error) {
//     console.error('getTasks error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Get single task
// // @route  GET /api/tasks/:id
// export const getTaskById = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;

//     // Check Redis cache
//     const cached = await redisClient.get(`task:${id}`);
//     if (cached) {
//       res.status(200).json({ task: JSON.parse(cached), fromCache: true });
//       return;
//     }

//     const result = await pool.query(`
//       SELECT 
//         t.id, t.title, t.description, t.status,
//         t.created_at, t.updated_at,
//         u.id AS owner_id, u.name AS owner_name,
//         g.id AS group_id, g.name AS group_name
//       FROM tasks t
//       LEFT JOIN users u ON t.owner_id = u.id
//       LEFT JOIN groups g ON t.group_id = g.id
//       WHERE t.id = $1
//     `, [id]);

//     if (result.rows.length === 0) {
//       res.status(404).json({ message: 'Task not found' });
//       return;
//     }

//     // Cache for 60 seconds
//     await redisClient.setEx(`task:${id}`, 60, JSON.stringify(result.rows[0]));

//     res.status(200).json({ task: result.rows[0], fromCache: false });
//   } catch (error) {
//     console.error('getTaskById error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Update task (owner only)
// // @route  PUT /api/tasks/:id
// export const updateTask = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const { title, description, status } = req.body;

//     // Get existing task
//     const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
//     if (existing.rows.length === 0) {
//       res.status(404).json({ message: 'Task not found' });
//       return;
//     }

//     const task = existing.rows[0];

//     // Only owner can edit
//     if (task.owner_id !== req.user?.id) {
//       res.status(403).json({ message: 'Only the task owner can edit this task' });
//       return;
//     }

//     const result = await pool.query(
//       `UPDATE tasks
//        SET 
//          title = COALESCE($1, title),
//          description = COALESCE($2, description),
//          status = COALESCE($3, status),
//          updated_at = NOW()
//        WHERE id = $4
//        RETURNING id, title, description, status, owner_id, group_id, updated_at`,
//       [title, description, status, id]
//     );

//     // Invalidate cache
//     await redisClient.del('tasks:all');
//     await redisClient.del(`task:${id}`);

//     res.status(200).json({
//       message: '✅ Task updated successfully',
//       task: result.rows[0],
//     });
//   } catch (error) {
//     console.error('updateTask error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Delete task (admin or owner only)
// // @route  DELETE /api/tasks/:id
// export const deleteTask = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;

//     // Get existing task
//     const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
//     if (existing.rows.length === 0) {
//       res.status(404).json({ message: 'Task not found' });
//       return;
//     }

//     const task = existing.rows[0];

//     // Only admin or owner can delete
//     if (req.user?.role !== 'admin' && task.owner_id !== req.user?.id) {
//       res.status(403).json({ message: 'Only admin or task owner can delete this task' });
//       return;
//     }

//     await pool.query('DELETE FROM tasks WHERE id = $1', [id]);

//     // Invalidate cache
//     await redisClient.del('tasks:all');
//     await redisClient.del(`task:${id}`);

//     res.status(200).json({ message: '✅ Task deleted successfully' });
//   } catch (error) {
//     console.error('deleteTask error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };
import { Request, Response } from 'express';
import pool from '../config/database';
import redisClient from '../config/redis';

// @desc   Create a task
// @route  POST /api/tasks
export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, group_id, status } = req.body;

    if (!title) {
      res.status(400).json({ message: 'Title is required' });
      return;
    }

    const validStatuses = ['pending', 'in_progress', 'completed'];
    const taskStatus = validStatuses.includes(status) ? status : 'pending';

    if (group_id) {
      const group = await pool.query('SELECT id FROM groups WHERE id = $1', [group_id]);
      if (group.rows.length === 0) {
        res.status(404).json({ message: 'Group not found' });
        return;
      }
    }

    const result = await pool.query(
      `INSERT INTO tasks (title, description, status, owner_id, group_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, title, description, status, owner_id, group_id, created_at`,
      [title, description || null, taskStatus, req.user?.id, group_id || null]
    );

    // Invalidate tasks cache
    await redisClient.del(`tasks:user:${req.user?.id}`);
    await redisClient.del('tasks:admin');

    res.status(201).json({
      message: '✅ Task created successfully',
      task: result.rows[0],
    });
  } catch (error) {
    console.error('createTask error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Get tasks (admin sees all, user sees own + group tasks they belong to)
// @route  GET /api/tasks
export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const isAdmin = req.user?.role === 'admin';

    if (isAdmin) {
      // Admin: check cache then return all tasks
      const cached = await redisClient.get('tasks:admin');
      if (cached) {
        res.status(200).json({ tasks: JSON.parse(cached), fromCache: true });
        return;
      }

      const result = await pool.query(`
        SELECT 
          t.id, t.title, t.description, t.status,
          t.created_at, t.updated_at,
          u.id AS owner_id, u.name AS owner_name,
          g.id AS group_id, g.name AS group_name
        FROM tasks t
        LEFT JOIN users u ON t.owner_id = u.id
        LEFT JOIN groups g ON t.group_id = g.id
        ORDER BY t.created_at DESC
      `);

      await redisClient.setEx('tasks:admin', 60, JSON.stringify(result.rows));
      res.status(200).json({ tasks: result.rows, fromCache: false });
    } else {
      // Regular user: own tasks + tasks in groups they belong to
      const cacheKey = `tasks:user:${userId}`;
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        res.status(200).json({ tasks: JSON.parse(cached), fromCache: true });
        return;
      }

      const result = await pool.query(`
        SELECT DISTINCT
          t.id, t.title, t.description, t.status,
          t.created_at, t.updated_at,
          u.id AS owner_id, u.name AS owner_name,
          g.id AS group_id, g.name AS group_name
        FROM tasks t
        LEFT JOIN users u ON t.owner_id = u.id
        LEFT JOIN groups g ON t.group_id = g.id
        WHERE 
          t.owner_id = $1
          OR t.group_id IN (
            SELECT group_id FROM group_members WHERE user_id = $1
          )
        ORDER BY t.created_at DESC
      `, [userId]);

      await redisClient.setEx(cacheKey, 60, JSON.stringify(result.rows));
      res.status(200).json({ tasks: result.rows, fromCache: false });
    }
  } catch (error) {
    console.error('getTasks error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Get single task
// @route  GET /api/tasks/:id
export const getTaskById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const cached = await redisClient.get(`task:${id}`);
    if (cached) {
      res.status(200).json({ task: JSON.parse(cached), fromCache: true });
      return;
    }

    const result = await pool.query(`
      SELECT 
        t.id, t.title, t.description, t.status,
        t.created_at, t.updated_at,
        u.id AS owner_id, u.name AS owner_name,
        g.id AS group_id, g.name AS group_name
      FROM tasks t
      LEFT JOIN users u ON t.owner_id = u.id
      LEFT JOIN groups g ON t.group_id = g.id
      WHERE t.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    await redisClient.setEx(`task:${id}`, 60, JSON.stringify(result.rows[0]));
    res.status(200).json({ task: result.rows[0], fromCache: false });
  } catch (error) {
    console.error('getTaskById error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Update task (owner only)
// @route  PUT /api/tasks/:id
export const updateTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    const task = existing.rows[0];

    if (task.owner_id !== req.user?.id) {
      res.status(403).json({ message: 'Only the task owner can edit this task' });
      return;
    }

    const result = await pool.query(
      `UPDATE tasks
       SET 
         title = COALESCE($1, title),
         description = COALESCE($2, description),
         status = COALESCE($3, status),
         updated_at = NOW()
       WHERE id = $4
       RETURNING id, title, description, status, owner_id, group_id, updated_at`,
      [title, description, status, id]
    );

    // Invalidate caches
    await redisClient.del('tasks:admin');
    await redisClient.del(`tasks:user:${req.user?.id}`);
    await redisClient.del(`task:${id}`);

    res.status(200).json({
      message: '✅ Task updated successfully',
      task: result.rows[0],
    });
  } catch (error) {
    console.error('updateTask error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Delete task (admin or owner only)
// @route  DELETE /api/tasks/:id
export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    const task = existing.rows[0];

    if (req.user?.role !== 'admin' && task.owner_id !== req.user?.id) {
      res.status(403).json({ message: 'Only admin or task owner can delete this task' });
      return;
    }

    await pool.query('DELETE FROM tasks WHERE id = $1', [id]);

    await redisClient.del('tasks:admin');
    await redisClient.del(`tasks:user:${task.owner_id}`);
    await redisClient.del(`task:${id}`);

    res.status(200).json({ message: '✅ Task deleted successfully' });
  } catch (error) {
    console.error('deleteTask error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};