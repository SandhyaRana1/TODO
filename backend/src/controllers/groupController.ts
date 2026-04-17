
// import { Request, Response } from 'express';
// import { v4 as uuidv4 } from 'uuid';
// import pool from '../config/database';
// import bcrypt from 'bcryptjs';

// // @desc   Create a group (Admin only)
// // @route  POST /api/groups
// export const createGroup = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { name } = req.body;
//     if (!name) {
//       res.status(400).json({ message: 'Group name is required' });
//       return;
//     }

//     const result = await pool.query(
//       `INSERT INTO groups (name, created_by)
//        VALUES ($1, $2)
//        RETURNING id, name, created_by, created_at`,
//       [name, req.user?.id]
//     );

//     res.status(201).json({
//       message: '✅ Group created successfully',
//       group: result.rows[0],
//     });
//   } catch (error) {
//     console.error('createGroup error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Get all groups with member count
// // @route  GET /api/groups
// export const getGroups = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const result = await pool.query(`
//       SELECT 
//         g.id, g.name, g.created_at,
//         u.name AS created_by_name,
//         COUNT(gm.user_id)::int AS member_count
//       FROM groups g
//       LEFT JOIN users u ON g.created_by = u.id
//       LEFT JOIN group_members gm ON g.id = gm.group_id
//       GROUP BY g.id, u.name
//       ORDER BY g.created_at DESC
//     `);

//     res.status(200).json({ groups: result.rows });
//   } catch (error) {
//     console.error('getGroups error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Get single group with its members
// // @route  GET /api/groups/:id
// export const getGroupById = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;

//     const groupResult = await pool.query(
//       `SELECT g.id, g.name, g.created_at, u.name AS created_by_name
//        FROM groups g
//        LEFT JOIN users u ON g.created_by = u.id
//        WHERE g.id = $1`,
//       [id]
//     );

//     if (groupResult.rows.length === 0) {
//       res.status(404).json({ message: 'Group not found' });
//       return;
//     }

//     const membersResult = await pool.query(
//       `SELECT u.id, u.name, u.full_name, u.email, u.role
//        FROM group_members gm
//        JOIN users u ON gm.user_id = u.id
//        WHERE gm.group_id = $1`,
//       [id]
//     );

//     res.status(200).json({
//       group: {
//         ...groupResult.rows[0],
//         members: membersResult.rows,
//       },
//     });
//   } catch (error) {
//     console.error('getGroupById error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Get tasks for a specific group
// // @route  GET /api/groups/:id/tasks
// export const getGroupTasks = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;

//     // Check group exists
//     const group = await pool.query('SELECT id, name FROM groups WHERE id = $1', [id]);
//     if (group.rows.length === 0) {
//       res.status(404).json({ message: 'Group not found' });
//       return;
//     }

//     const result = await pool.query(`
//       SELECT 
//         t.id, t.title, t.description, t.status,
//         t.created_at, t.updated_at,
//         u.id AS owner_id,
//         COALESCE(u.full_name, u.name) AS owner_name,
//         g.id AS group_id, g.name AS group_name
//       FROM tasks t
//       LEFT JOIN users u ON t.owner_id = u.id
//       LEFT JOIN groups g ON t.group_id = g.id
//       WHERE t.group_id = $1
//       ORDER BY t.created_at DESC
//     `, [id]);

//     res.status(200).json({
//       group: group.rows[0],
//       tasks: result.rows,
//     });
//   } catch (error) {
//     console.error('getGroupTasks error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Add user to group (Admin only)
// // @route  POST /api/groups/:id/members
// export const addMember = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const { userId } = req.body;

//     if (!userId) {
//       res.status(400).json({ message: 'userId is required' });
//       return;
//     }

//     const group = await pool.query('SELECT id FROM groups WHERE id = $1', [id]);
//     if (group.rows.length === 0) {
//       res.status(404).json({ message: 'Group not found' });
//       return;
//     }

//     const user = await pool.query('SELECT id FROM users WHERE id = $1', [userId]);
//     if (user.rows.length === 0) {
//       res.status(404).json({ message: 'User not found' });
//       return;
//     }

//     await pool.query(
//       `INSERT INTO group_members (group_id, user_id)
//        VALUES ($1, $2)
//        ON CONFLICT (group_id, user_id) DO NOTHING`,
//       [id, userId]
//     );

//     res.status(200).json({ message: '✅ User added to group successfully' });
//   } catch (error) {
//     console.error('addMember error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Remove user from group (Admin only)
// // @route  DELETE /api/groups/:id/members/:userId
// export const removeMember = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id, userId } = req.params;

//     await pool.query(
//       'DELETE FROM group_members WHERE group_id = $1 AND user_id = $2',
//       [id, userId]
//     );

//     res.status(200).json({ message: '✅ User removed from group successfully' });
//   } catch (error) {
//     console.error('removeMember error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Delete a group (Admin only)
// // @route  DELETE /api/groups/:id
// export const deleteGroup = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;

//     const result = await pool.query(
//       'DELETE FROM groups WHERE id = $1 RETURNING id',
//       [id]
//     );

//     if (result.rows.length === 0) {
//       res.status(404).json({ message: 'Group not found' });
//       return;
//     }

//     res.status(200).json({ message: '✅ Group deleted successfully' });
//   } catch (error) {
//     console.error('deleteGroup error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Generate invite link for a group (Admin only)
// // @route  POST /api/groups/:id/invite
// export const generateInvite = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;

//     const group = await pool.query('SELECT id, name FROM groups WHERE id = $1', [id]);
//     if (group.rows.length === 0) {
//       res.status(404).json({ message: 'Group not found' });
//       return;
//     }

//     // Delete any existing invite for this group by this admin
//     await pool.query(
//       'DELETE FROM group_invites WHERE group_id = $1 AND created_by = $2',
//       [id, req.user?.id]
//     );

//     const token = uuidv4();
//     const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

//     await pool.query(
//       `INSERT INTO group_invites (group_id, token, created_by, expires_at)
//        VALUES ($1, $2, $3, $4)`,
//       [id, token, req.user?.id, expiresAt]
//     );

//     const inviteUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/invite/${token}`;

//     res.status(201).json({
//       message: '✅ Invite link generated',
//       inviteUrl,
//       token,
//       expiresAt,
//       groupName: group.rows[0].name,
//     });
//   } catch (error) {
//     console.error('generateInvite error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Get invite info (public — used on signup page)
// // @route  GET /api/groups/invite/:token
// export const getInviteInfo = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { token } = req.params;

//     const result = await pool.query(
//       `SELECT gi.token, gi.expires_at, g.id AS group_id, g.name AS group_name
//        FROM group_invites gi
//        JOIN groups g ON gi.group_id = g.id
//        WHERE gi.token = $1`,
//       [token]
//     );

//     if (result.rows.length === 0) {
//       res.status(404).json({ message: 'Invite link is invalid or has been revoked' });
//       return;
//     }

//     const invite = result.rows[0];
//     if (new Date(invite.expires_at) < new Date()) {
//       res.status(410).json({ message: 'This invite link has expired' });
//       return;
//     }

//     res.status(200).json({
//       groupId: invite.group_id,
//       groupName: invite.group_name,
//       expiresAt: invite.expires_at,
//     });
//   } catch (error) {
//     console.error('getInviteInfo error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // @desc   Sign up via invite link (public)
// // @route  POST /api/groups/invite/:token/signup
// export const signupViaInvite = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { token } = req.params;
//     const { full_name, email, password } = req.body;

//     if (!email || !password) {
//       res.status(400).json({ message: 'Email and password are required' });
//       return;
//     }
//     if (password.length < 6) {
//       res.status(400).json({ message: 'Password must be at least 6 characters' });
//       return;
//     }

//     // Validate token
//     const inviteResult = await pool.query(
//       `SELECT gi.group_id, gi.expires_at, g.name AS group_name
//        FROM group_invites gi
//        JOIN groups g ON gi.group_id = g.id
//        WHERE gi.token = $1`,
//       [token]
//     );

//     if (inviteResult.rows.length === 0) {
//       res.status(404).json({ message: 'Invite link is invalid or has been revoked' });
//       return;
//     }

//     const invite = inviteResult.rows[0];
//     if (new Date(invite.expires_at) < new Date()) {
//       res.status(410).json({ message: 'This invite link has expired' });
//       return;
//     }

//     // Check if email already exists
//     const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
//     if (existing.rows.length > 0) {
//       res.status(400).json({ message: 'Email already registered. Please log in instead.' });
//       return;
//     }

//     const hashedPassword = await bcrypt.hash(password, 12);
//     const name = full_name || email.split('@')[0];

//     // Create user
//     const userResult = await pool.query(
//       `INSERT INTO users (name, full_name, email, password, role)
//        VALUES ($1, $2, $3, $4, 'user')
//        RETURNING id, name, full_name, email, role`,
//       [name, full_name || null, email, hashedPassword]
//     );

//     const newUser = userResult.rows[0];

//     // Add to group
//     await pool.query(
//       `INSERT INTO group_members (group_id, user_id)
//        VALUES ($1, $2)
//        ON CONFLICT (group_id, user_id) DO NOTHING`,
//       [invite.group_id, newUser.id]
//     );

//     res.status(201).json({
//       message: `✅ Account created and added to "${invite.group_name}"`,
//       groupName: invite.group_name,
//     });
//   } catch (error) {
//     console.error('signupViaInvite error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../config/database';
import bcrypt from 'bcryptjs';

// @desc   Create a group (Admin only)
// @route  POST /api/groups
export const createGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name } = req.body;
    if (!name) {
      res.status(400).json({ message: 'Group name is required' });
      return;
    }

    const result = await pool.query(
      `INSERT INTO groups (name, created_by)
       VALUES ($1, $2)
       RETURNING id, name, created_by, created_at`,
      [name, req.user?.id]
    );

    res.status(201).json({
      message: '✅ Group created successfully',
      group: result.rows[0],
    });
  } catch (error) {
    console.error('createGroup error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Get groups
//   - Admin: sees ALL groups
//   - User: sees ONLY groups they are a member of
// @route  GET /api/groups
export const getGroups = async (req: Request, res: Response): Promise<void> => {
  try {
    const isAdmin = req.user?.role === 'admin';
    const userId = req.user?.id;

    let query: string;
    let params: any[];

    if (isAdmin) {
      query = `
        SELECT 
          g.id, g.name, g.created_at,
          u.name AS created_by_name,
          COUNT(gm.user_id)::int AS member_count
        FROM groups g
        LEFT JOIN users u ON g.created_by = u.id
        LEFT JOIN group_members gm ON g.id = gm.group_id
        GROUP BY g.id, u.name
        ORDER BY g.created_at DESC
      `;
      params = [];
    } else {
      // Only return groups the user belongs to
      query = `
        SELECT 
          g.id, g.name, g.created_at,
          u.name AS created_by_name,
          COUNT(gm2.user_id)::int AS member_count
        FROM groups g
        LEFT JOIN users u ON g.created_by = u.id
        LEFT JOIN group_members gm2 ON g.id = gm2.group_id
        INNER JOIN group_members gm_me ON g.id = gm_me.group_id AND gm_me.user_id = $1
        GROUP BY g.id, u.name
        ORDER BY g.created_at DESC
      `;
      params = [userId];
    }

    const result = await pool.query(query, params);
    res.status(200).json({ groups: result.rows });
  } catch (error) {
    console.error('getGroups error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Get single group with its members
// @route  GET /api/groups/:id
export const getGroupById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const isAdmin = req.user?.role === 'admin';

    const groupResult = await pool.query(
      `SELECT g.id, g.name, g.created_at, u.name AS created_by_name
       FROM groups g
       LEFT JOIN users u ON g.created_by = u.id
       WHERE g.id = $1`,
      [id]
    );

    if (groupResult.rows.length === 0) {
      res.status(404).json({ message: 'Group not found' });
      return;
    }

    // Non-admin users can only view groups they belong to
    if (!isAdmin) {
      const membership = await pool.query(
        'SELECT 1 FROM group_members WHERE group_id = $1 AND user_id = $2',
        [id, userId]
      );
      if (membership.rows.length === 0) {
        res.status(403).json({ message: 'You are not a member of this group' });
        return;
      }
    }

    const membersResult = await pool.query(
      `SELECT u.id, u.name, u.full_name, u.email, u.role
       FROM group_members gm
       JOIN users u ON gm.user_id = u.id
       WHERE gm.group_id = $1`,
      [id]
    );

    res.status(200).json({
      group: {
        ...groupResult.rows[0],
        members: membersResult.rows,
      },
    });
  } catch (error) {
    console.error('getGroupById error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Get tasks for a specific group
// @route  GET /api/groups/:id/tasks
export const getGroupTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const isAdmin = req.user?.role === 'admin';

    const group = await pool.query('SELECT id, name FROM groups WHERE id = $1', [id]);
    if (group.rows.length === 0) {
      res.status(404).json({ message: 'Group not found' });
      return;
    }

    // Non-admin users can only view tasks in groups they belong to
    if (!isAdmin) {
      const membership = await pool.query(
        'SELECT 1 FROM group_members WHERE group_id = $1 AND user_id = $2',
        [id, userId]
      );
      if (membership.rows.length === 0) {
        res.status(403).json({ message: 'You are not a member of this group' });
        return;
      }
    }

    const result = await pool.query(`
      SELECT 
        t.id, t.title, t.description, t.status,
        t.created_at, t.updated_at,
        u.id AS owner_id,
        COALESCE(u.full_name, u.name) AS owner_name,
        g.id AS group_id, g.name AS group_name
      FROM tasks t
      LEFT JOIN users u ON t.owner_id = u.id
      LEFT JOIN groups g ON t.group_id = g.id
      WHERE t.group_id = $1
      ORDER BY t.created_at DESC
    `, [id]);

    res.status(200).json({
      group: group.rows[0],
      tasks: result.rows,
    });
  } catch (error) {
    console.error('getGroupTasks error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Add user to group (Admin only)
// @route  POST /api/groups/:id/members
export const addMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      res.status(400).json({ message: 'userId is required' });
      return;
    }

    const group = await pool.query('SELECT id FROM groups WHERE id = $1', [id]);
    if (group.rows.length === 0) {
      res.status(404).json({ message: 'Group not found' });
      return;
    }

    const user = await pool.query('SELECT id FROM users WHERE id = $1', [userId]);
    if (user.rows.length === 0) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    await pool.query(
      `INSERT INTO group_members (group_id, user_id)
       VALUES ($1, $2)
       ON CONFLICT (group_id, user_id) DO NOTHING`,
      [id, userId]
    );

    res.status(200).json({ message: '✅ User added to group successfully' });
  } catch (error) {
    console.error('addMember error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Remove user from group (Admin only)
// @route  DELETE /api/groups/:id/members/:userId
export const removeMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id, userId } = req.params;

    await pool.query(
      'DELETE FROM group_members WHERE group_id = $1 AND user_id = $2',
      [id, userId]
    );

    res.status(200).json({ message: '✅ User removed from group successfully' });
  } catch (error) {
    console.error('removeMember error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Delete a group (Admin only)
// @route  DELETE /api/groups/:id
export const deleteGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM groups WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ message: 'Group not found' });
      return;
    }

    res.status(200).json({ message: '✅ Group deleted successfully' });
  } catch (error) {
    console.error('deleteGroup error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Generate invite link for a group (Admin only)
// @route  POST /api/groups/:id/invite
export const generateInvite = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const group = await pool.query('SELECT id, name FROM groups WHERE id = $1', [id]);
    if (group.rows.length === 0) {
      res.status(404).json({ message: 'Group not found' });
      return;
    }

    await pool.query(
      'DELETE FROM group_invites WHERE group_id = $1 AND created_by = $2',
      [id, req.user?.id]
    );

    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await pool.query(
      `INSERT INTO group_invites (group_id, token, created_by, expires_at)
       VALUES ($1, $2, $3, $4)`,
      [id, token, req.user?.id, expiresAt]
    );

    const inviteUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/invite/${token}`;

    res.status(201).json({
      message: '✅ Invite link generated',
      inviteUrl,
      token,
      expiresAt,
      groupName: group.rows[0].name,
    });
  } catch (error) {
    console.error('generateInvite error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Get invite info (public)
// @route  GET /api/groups/invite/:token
export const getInviteInfo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = req.params;

    const result = await pool.query(
      `SELECT gi.token, gi.expires_at, g.id AS group_id, g.name AS group_name
       FROM group_invites gi
       JOIN groups g ON gi.group_id = g.id
       WHERE gi.token = $1`,
      [token]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ message: 'Invite link is invalid or has been revoked' });
      return;
    }

    const invite = result.rows[0];
    if (new Date(invite.expires_at) < new Date()) {
      res.status(410).json({ message: 'This invite link has expired' });
      return;
    }

    res.status(200).json({
      groupId: invite.group_id,
      groupName: invite.group_name,
      expiresAt: invite.expires_at,
    });
  } catch (error) {
    console.error('getInviteInfo error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc   Sign up via invite link (public)
// @route  POST /api/groups/invite/:token/signup
export const signupViaInvite = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = req.params;
    const { full_name, email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required' });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ message: 'Password must be at least 6 characters' });
      return;
    }

    const inviteResult = await pool.query(
      `SELECT gi.group_id, gi.expires_at, g.name AS group_name
       FROM group_invites gi
       JOIN groups g ON gi.group_id = g.id
       WHERE gi.token = $1`,
      [token]
    );

    if (inviteResult.rows.length === 0) {
      res.status(404).json({ message: 'Invite link is invalid or has been revoked' });
      return;
    }

    const invite = inviteResult.rows[0];
    if (new Date(invite.expires_at) < new Date()) {
      res.status(410).json({ message: 'This invite link has expired' });
      return;
    }

    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      res.status(400).json({ message: 'Email already registered. Please log in instead.' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const name = full_name || email.split('@')[0];

    const userResult = await pool.query(
      `INSERT INTO users (name, full_name, email, password, role)
       VALUES ($1, $2, $3, $4, 'user')
       RETURNING id, name, full_name, email, role`,
      [name, full_name || null, email, hashedPassword]
    );

    const newUser = userResult.rows[0];

    await pool.query(
      `INSERT INTO group_members (group_id, user_id)
       VALUES ($1, $2)
       ON CONFLICT (group_id, user_id) DO NOTHING`,
      [invite.group_id, newUser.id]
    );

    res.status(201).json({
      message: `✅ Account created and added to "${invite.group_name}"`,
      groupName: invite.group_name,
    });
  } catch (error) {
    console.error('signupViaInvite error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};