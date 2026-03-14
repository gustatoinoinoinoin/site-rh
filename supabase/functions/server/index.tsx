import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Supabase client with service role for admin operations
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-155c6f77/health", (c) => {
  return c.json({ status: "ok" });
});

// Sign up endpoint
app.post("/make-server-155c6f77/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, role } = body;

    if (!email || !password || !name) {
      return c.json({ error: "Email, password e nome são obrigatórios" }, 400);
    }

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role: role || 'colaborador' },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log(`Erro ao criar usuário durante signup: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    // Store user profile in KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      role: role || 'colaborador',
      createdAt: new Date().toISOString()
    });

    return c.json({ 
      success: true, 
      user: {
        id: data.user.id,
        email: data.user.email,
        name,
        role: role || 'colaborador'
      }
    });
  } catch (error) {
    console.log(`Erro inesperado no signup: ${error}`);
    return c.json({ error: "Erro ao criar conta" }, 500);
  }
});

// Get user profile
app.get("/make-server-155c6f77/profile", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Token não fornecido" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      console.log(`Erro ao obter usuário: ${error?.message}`);
      return c.json({ error: "Não autorizado" }, 401);
    }

    const profile = await kv.get(`user:${user.id}`);
    
    return c.json({ 
      profile: profile || {
        id: user.id,
        email: user.email,
        name: user.user_metadata?.name,
        role: user.user_metadata?.role || 'colaborador'
      }
    });
  } catch (error) {
    console.log(`Erro ao buscar perfil: ${error}`);
    return c.json({ error: "Erro ao buscar perfil" }, 500);
  }
});

// Get all users (for feedback recipient selection)
app.get("/make-server-155c6f77/users", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Token não fornecido" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Não autorizado" }, 401);
    }

    const users = await kv.getByPrefix('user:');
    
    return c.json({ users: users || [] });
  } catch (error) {
    console.log(`Erro ao listar usuários: ${error}`);
    return c.json({ error: "Erro ao listar usuários" }, 500);
  }
});

// Create feedback
app.post("/make-server-155c6f77/feedbacks", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Token não fornecido" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      console.log(`Erro de autenticação ao criar feedback: ${error?.message}`);
      return c.json({ error: "Não autorizado" }, 401);
    }

    const body = await c.req.json();
    const { toUserId, category, message, rating } = body;

    if (!toUserId || !category || !message || !rating) {
      return c.json({ error: "Todos os campos são obrigatórios" }, 400);
    }

    const feedbackId = crypto.randomUUID();
    const feedback = {
      id: feedbackId,
      fromUserId: user.id,
      toUserId,
      category,
      message,
      rating,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`feedback:${feedbackId}`, feedback);

    return c.json({ success: true, feedback });
  } catch (error) {
    console.log(`Erro ao criar feedback: ${error}`);
    return c.json({ error: "Erro ao criar feedback" }, 500);
  }
});

// Get feedbacks received by user
app.get("/make-server-155c6f77/feedbacks/received", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Token não fornecido" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Não autorizado" }, 401);
    }

    const allFeedbacks = await kv.getByPrefix('feedback:');
    const receivedFeedbacks = allFeedbacks.filter((f: any) => f.toUserId === user.id);

    // Get sender info for each feedback
    const feedbacksWithSenders = await Promise.all(
      receivedFeedbacks.map(async (feedback: any) => {
        const sender = await kv.get(`user:${feedback.fromUserId}`);
        return {
          ...feedback,
          fromUserName: sender?.name || 'Usuário Anônimo'
        };
      })
    );

    return c.json({ feedbacks: feedbacksWithSenders });
  } catch (error) {
    console.log(`Erro ao buscar feedbacks recebidos: ${error}`);
    return c.json({ error: "Erro ao buscar feedbacks" }, 500);
  }
});

// Get feedbacks sent by user
app.get("/make-server-155c6f77/feedbacks/sent", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Token não fornecido" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Não autorizado" }, 401);
    }

    const allFeedbacks = await kv.getByPrefix('feedback:');
    const sentFeedbacks = allFeedbacks.filter((f: any) => f.fromUserId === user.id);

    // Get recipient info for each feedback
    const feedbacksWithRecipients = await Promise.all(
      sentFeedbacks.map(async (feedback: any) => {
        const recipient = await kv.get(`user:${feedback.toUserId}`);
        return {
          ...feedback,
          toUserName: recipient?.name || 'Usuário Desconhecido'
        };
      })
    );

    return c.json({ feedbacks: feedbacksWithRecipients });
  } catch (error) {
    console.log(`Erro ao buscar feedbacks enviados: ${error}`);
    return c.json({ error: "Erro ao buscar feedbacks" }, 500);
  }
});

// Get all feedbacks (admin only)
app.get("/make-server-155c6f77/feedbacks/all", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Token não fornecido" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Não autorizado" }, 401);
    }

    const allFeedbacks = await kv.getByPrefix('feedback:');

    // Get user info for each feedback
    const feedbacksWithUsers = await Promise.all(
      allFeedbacks.map(async (feedback: any) => {
        const sender = await kv.get(`user:${feedback.fromUserId}`);
        const recipient = await kv.get(`user:${feedback.toUserId}`);
        return {
          ...feedback,
          fromUserName: sender?.name || 'Usuário Anônimo',
          toUserName: recipient?.name || 'Usuário Desconhecido'
        };
      })
    );

    return c.json({ feedbacks: feedbacksWithUsers });
  } catch (error) {
    console.log(`Erro ao buscar todos os feedbacks: ${error}`);
    return c.json({ error: "Erro ao buscar feedbacks" }, 500);
  }
});

// Get statistics
app.get("/make-server-155c6f77/stats", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Token não fornecido" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Não autorizado" }, 401);
    }

    const allUsers = await kv.getByPrefix('user:');
    const allFeedbacks = await kv.getByPrefix('feedback:');
    
    const userFeedbacks = allFeedbacks.filter((f: any) => f.toUserId === user.id);
    const avgRating = userFeedbacks.length > 0
      ? userFeedbacks.reduce((sum: number, f: any) => sum + f.rating, 0) / userFeedbacks.length
      : 0;

    return c.json({
      totalUsers: allUsers.length,
      totalFeedbacks: allFeedbacks.length,
      receivedFeedbacks: userFeedbacks.length,
      averageRating: avgRating.toFixed(1)
    });
  } catch (error) {
    console.log(`Erro ao buscar estatísticas: ${error}`);
    return c.json({ error: "Erro ao buscar estatísticas" }, 500);
  }
});

Deno.serve(app.fetch);
