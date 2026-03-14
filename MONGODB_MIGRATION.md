# 🔄 Guia de Migração para MongoDB

## 📌 Informações Importantes

Seu projeto atual usa **Supabase (PostgreSQL)** porque é o banco de dados integrado ao Figma Make.

Você forneceu esta connection string do MongoDB:
```
mongodb+srv://admin:Riverdale02@cluster0.bqvpfo6.mongodb.net/rh_feedbacks?retryWrites=true&w=majority&family=4
```

## ⚠️ AVISO DE SEGURANÇA

**NUNCA compartilhe suas credenciais de banco de dados publicamente!**
A senha `Riverdale02` está agora visível. Recomendo:

1. Mudar a senha no MongoDB Atlas
2. Usar variáveis de ambiente (.env)
3. Adicionar `.env` ao `.gitignore`

## 🛠️ Como Migrar para MongoDB no VS Code

### Passo 1: Instalar Dependências

```bash
npm install mongodb mongoose dotenv
```

### Passo 2: Criar arquivo .env

Crie um arquivo `.env` na raiz do projeto:

```env
MONGODB_URI=mongodb+srv://admin:NOVA_SENHA@cluster0.bqvpfo6.mongodb.net/rh_feedbacks?retryWrites=true&w=majority&family=4
```

### Passo 3: Criar arquivo .gitignore

```
node_modules/
dist/
.env
.env.local
```

### Passo 4: Criar Modelos MongoDB

Crie `/src/models/User.ts`:

```typescript
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['colaborador', 'gestor', 'rh'], default: 'colaborador' },
  createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model('User', userSchema);
```

Crie `/src/models/Feedback.ts`:

```typescript
import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  toUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { 
    type: String, 
    enum: ['desempenho', 'comunicacao', 'trabalho_equipe', 'lideranca', 'criatividade', 'proatividade'],
    required: true 
  },
  message: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  createdAt: { type: Date, default: Date.now }
});

export const Feedback = mongoose.model('Feedback', feedbackSchema);
```

### Passo 5: Criar Conexão MongoDB

Crie `/src/lib/mongodb.ts`:

```typescript
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
  throw new Error('Por favor defina a variável MONGODB_URI no arquivo .env');
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;
```

### Passo 6: Criar API Backend (Express)

Instale Express:

```bash
npm install express cors bcryptjs jsonwebtoken
npm install -D @types/express @types/cors @types/bcryptjs @types/jsonwebtoken
```

Crie `/server/index.ts`:

```typescript
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import connectDB from '../src/lib/mongodb';
import { User } from '../src/models/User';
import { Feedback } from '../src/models/Feedback';

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'seu-secret-super-secreto';

// Middleware
app.use(cors());
app.use(express.json());

// Conectar ao MongoDB
connectDB();

// Middleware de autenticação
const authMiddleware = async (req: any, res: any, next: any) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

// Rotas

// Sign up
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Verificar se usuário já existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email já cadastrado' });
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar usuário
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'colaborador'
    });

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Erro no signup:', error);
    res.status(500).json({ error: 'Erro ao criar conta' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuário
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Verificar senha
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Gerar token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
});

// Get profile
app.get('/api/profile', authMiddleware, async (req: any, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json({ profile: user });
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({ error: 'Erro ao buscar perfil' });
  }
});

// Get all users
app.get('/api/users', authMiddleware, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ users });
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    res.status(500).json({ error: 'Erro ao listar usuários' });
  }
});

// Create feedback
app.post('/api/feedbacks', authMiddleware, async (req: any, res) => {
  try {
    const { toUserId, category, message, rating } = req.body;

    const feedback = await Feedback.create({
      fromUserId: req.userId,
      toUserId,
      category,
      message,
      rating
    });

    res.json({ success: true, feedback });
  } catch (error) {
    console.error('Erro ao criar feedback:', error);
    res.status(500).json({ error: 'Erro ao criar feedback' });
  }
});

// Get received feedbacks
app.get('/api/feedbacks/received', authMiddleware, async (req: any, res) => {
  try {
    const feedbacks = await Feedback.find({ toUserId: req.userId })
      .populate('fromUserId', 'name')
      .sort({ createdAt: -1 });

    const feedbacksFormatted = feedbacks.map(f => ({
      ...f.toObject(),
      fromUserName: f.fromUserId.name
    }));

    res.json({ feedbacks: feedbacksFormatted });
  } catch (error) {
    console.error('Erro ao buscar feedbacks recebidos:', error);
    res.status(500).json({ error: 'Erro ao buscar feedbacks' });
  }
});

// Get sent feedbacks
app.get('/api/feedbacks/sent', authMiddleware, async (req: any, res) => {
  try {
    const feedbacks = await Feedback.find({ fromUserId: req.userId })
      .populate('toUserId', 'name')
      .sort({ createdAt: -1 });

    const feedbacksFormatted = feedbacks.map(f => ({
      ...f.toObject(),
      toUserName: f.toUserId.name
    }));

    res.json({ feedbacks: feedbacksFormatted });
  } catch (error) {
    console.error('Erro ao buscar feedbacks enviados:', error);
    res.status(500).json({ error: 'Erro ao buscar feedbacks' });
  }
});

// Get stats
app.get('/api/stats', authMiddleware, async (req: any, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalFeedbacks = await Feedback.countDocuments();
    const receivedFeedbacks = await Feedback.find({ toUserId: req.userId });
    
    const avgRating = receivedFeedbacks.length > 0
      ? receivedFeedbacks.reduce((sum, f) => sum + f.rating, 0) / receivedFeedbacks.length
      : 0;

    res.json({
      totalUsers,
      totalFeedbacks,
      receivedFeedbacks: receivedFeedbacks.length,
      averageRating: avgRating.toFixed(1)
    });
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    res.status(500).json({ error: 'Erro ao buscar estatísticas' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
```

### Passo 7: Atualizar Frontend

Modifique as chamadas de API para apontar para `http://localhost:3001/api` ao invés do Supabase.

Exemplo em `Login.tsx`:

```typescript
// Trocar de:
const { data, error } = await supabase.auth.signInWithPassword({...});

// Para:
const response = await fetch('http://localhost:3001/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
const data = await response.json();
localStorage.setItem('access_token', data.token);
```

### Passo 8: Executar o Projeto

Terminal 1 (Backend):
```bash
npx tsx server/index.ts
```

Terminal 2 (Frontend):
```bash
npm run dev
```

## 📚 Recursos Adicionais

- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)

## ✅ Checklist de Migração

- [ ] Instalar dependências MongoDB
- [ ] Criar arquivo .env com credenciais
- [ ] Criar modelos (User, Feedback)
- [ ] Configurar conexão MongoDB
- [ ] Criar API backend com Express
- [ ] Atualizar chamadas no frontend
- [ ] Testar autenticação
- [ ] Testar criação de feedbacks
- [ ] Testar listagem de feedbacks
- [ ] Deploy do backend

## 🚀 Deploy do Backend MongoDB

**Opções:**
1. **Railway.app** - Deploy gratuito
2. **Render.com** - Free tier disponível
3. **Heroku** - Plano gratuito
4. **DigitalOcean App Platform**

---

**Nota:** A versão atual do projeto já está funcional com Supabase. Migre para MongoDB apenas se realmente precisar!
