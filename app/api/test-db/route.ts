// app/test-db/route.ts
import mysql from "mysql2/promise";

export async function GET() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    const [rows] = await connection.execute(`
      SELECT 
          p.ID,
          p.post_title,
          p.post_name AS slug,
          p.post_date,
          p.post_content,
          u.display_name AS author
      FROM akb_posts p
      JOIN akb_users u ON p.post_author = u.ID
      WHERE p.post_type = 'post'
        AND p.post_status = 'publish'
      ORDER BY p.post_date DESC
      LIMIT 10
    `);

    await connection.end();

    return Response.json({ success: true, posts: rows });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return Response.json({ success: false, error: "Database query failed" });
  }
}
