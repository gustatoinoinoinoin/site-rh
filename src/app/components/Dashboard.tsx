import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { LogOut, MessageSquarePlus, MessagesSquare, TrendingUp, Users, Star } from "lucide-react";
import { toast } from "sonner";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import { motion } from "motion/react";

interface Stats {
  totalUsers: number;
  totalFeedbacks: number;
  receivedFeedbacks: number;
  averageRating: string;
}

interface Profile {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem("access_token");
    
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      // Verify session with Supabase
      const sessionResponse = await fetch(`https://${projectId}.supabase.co/auth/v1/user`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "apikey": publicAnonKey,
        },
      });

      if (!sessionResponse.ok) {
        localStorage.removeItem("access_token");
        navigate("/login");
        return;
      }

      // Get profile
      const profileResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-155c6f77/profile`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!profileResponse.ok) {
        throw new Error("Erro ao carregar perfil");
      }

      const profileData = await profileResponse.json();
      setProfile(profileData.profile);

      // Get stats
      const statsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-155c6f77/stats`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }
    } catch (error: any) {
      console.error("Erro ao carregar dados:", error);
      toast.error("Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    // Sign out from Supabase
    try {
      const token = localStorage.getItem("access_token");
      await fetch(`https://${projectId}.supabase.co/auth/v1/logout`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "apikey": publicAnonKey,
        },
      });
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
    
    localStorage.removeItem("access_token");
    toast.success("Logout realizado com sucesso!");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-2xl font-bold">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
        >
          <div>
            <h1 className="text-5xl font-black text-white mb-2">
              Olá, {profile?.name}! 👋
            </h1>
            <p className="text-xl text-white/80">
              {profile?.role === "rh" ? "RH" : profile?.role === "gestor" ? "Gestor" : "Colaborador"}
            </p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="bg-white/20 backdrop-blur-lg border-white/30 text-white hover:bg-white/30"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </motion.div>

        {/* Stats */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <Card className="bg-gradient-to-br from-cyan-400 to-blue-500 border-0 text-white shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="w-5 h-5" />
                  Usuários
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-black">{stats.totalUsers}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-400 to-rose-500 border-0 text-white shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessagesSquare className="w-5 h-5" />
                  Total Feedbacks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-black">{stats.totalFeedbacks}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-400 to-orange-500 border-0 text-white shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="w-5 h-5" />
                  Recebidos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-black">{stats.receivedFeedbacks}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-400 to-indigo-500 border-0 text-white shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Star className="w-5 h-5" />
                  Média
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-black">{stats.averageRating}</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <Card className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl hover:shadow-3xl transition-shadow cursor-pointer"
            onClick={() => navigate("/feedback/new")}>
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-4">
                <MessageSquarePlus className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-3xl font-black">
                Dar Feedback
              </CardTitle>
              <CardDescription className="text-lg">
                Compartilhe suas impressões com seus colegas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 font-bold text-lg h-12">
                Criar Novo Feedback
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl hover:shadow-3xl transition-shadow cursor-pointer"
            onClick={() => navigate("/feedbacks")}>
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-4">
                <MessagesSquare className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-3xl font-black">
                Ver Feedbacks
              </CardTitle>
              <CardDescription className="text-lg">
                Visualize todos os feedbacks recebidos e enviados
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 font-bold text-lg h-12">
                Acessar Feedbacks
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}