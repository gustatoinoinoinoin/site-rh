import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { ArrowLeft, Inbox, Send, Star } from "lucide-react";
import { toast } from "sonner";
import { projectId } from "/utils/supabase/info";
import { motion } from "motion/react";

interface Feedback {
  id: string;
  category: string;
  message: string;
  rating: number;
  createdAt: string;
  fromUserName?: string;
  toUserName?: string;
}

const categoryEmojis: Record<string, string> = {
  desempenho: "🎯",
  comunicacao: "💬",
  trabalho_equipe: "🤝",
  lideranca: "👑",
  criatividade: "💡",
  proatividade: "⚡",
};

const categoryNames: Record<string, string> = {
  desempenho: "Desempenho",
  comunicacao: "Comunicação",
  trabalho_equipe: "Trabalho em Equipe",
  lideranca: "Liderança",
  criatividade: "Criatividade",
  proatividade: "Proatividade",
};

export function FeedbacksList() {
  const navigate = useNavigate();
  const [receivedFeedbacks, setReceivedFeedbacks] = useState<Feedback[]>([]);
  const [sentFeedbacks, setSentFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const loadFeedbacks = async () => {
    const token = localStorage.getItem("access_token");
    
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      // Load received feedbacks
      const receivedResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-155c6f77/feedbacks/received`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (receivedResponse.ok) {
        const receivedData = await receivedResponse.json();
        setReceivedFeedbacks(receivedData.feedbacks || []);
      }

      // Load sent feedbacks
      const sentResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-155c6f77/feedbacks/sent`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (sentResponse.ok) {
        const sentData = await sentResponse.json();
        setSentFeedbacks(sentData.feedbacks || []);
      }
    } catch (error: any) {
      console.error("Erro ao carregar feedbacks:", error);
      toast.error("Erro ao carregar feedbacks");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const FeedbackCard = ({ feedback, type }: { feedback: Feedback; type: "received" | "sent" }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4"
    >
      <Card className="bg-white/95 backdrop-blur-lg border-2 hover:border-purple-300 transition-all">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                {categoryEmojis[feedback.category]} {categoryNames[feedback.category]}
              </CardTitle>
              <CardDescription className="text-base mt-1">
                {type === "received" ? `De: ${feedback.fromUserName}` : `Para: ${feedback.toUserName}`}
              </CardDescription>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(feedback.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 text-lg mb-4">{feedback.message}</p>
          <p className="text-sm text-gray-500">{formatDate(feedback.createdAt)}</p>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-2xl font-bold">Carregando feedbacks...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/dashboard")}
          className="mb-6 text-white hover:text-white/80 hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar ao Dashboard
        </Button>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-black text-white mb-2">Meus Feedbacks</h1>
          <p className="text-xl text-white/80">Veja todos os feedbacks recebidos e enviados</p>
        </motion.div>

        <Tabs defaultValue="received" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/20 backdrop-blur-lg h-14">
            <TabsTrigger value="received" className="text-lg font-bold data-[state=active]:bg-white">
              <Inbox className="w-5 h-5 mr-2" />
              Recebidos ({receivedFeedbacks.length})
            </TabsTrigger>
            <TabsTrigger value="sent" className="text-lg font-bold data-[state=active]:bg-white">
              <Send className="w-5 h-5 mr-2" />
              Enviados ({sentFeedbacks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="received">
            {receivedFeedbacks.length === 0 ? (
              <Card className="bg-white/95 backdrop-blur-lg border-0">
                <CardContent className="pt-12 pb-12 text-center">
                  <Inbox className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-xl text-gray-500">
                    Você ainda não recebeu nenhum feedback
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div>
                {receivedFeedbacks.map((feedback) => (
                  <FeedbackCard key={feedback.id} feedback={feedback} type="received" />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="sent">
            {sentFeedbacks.length === 0 ? (
              <Card className="bg-white/95 backdrop-blur-lg border-0">
                <CardContent className="pt-12 pb-12 text-center">
                  <Send className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-xl text-gray-500">
                    Você ainda não enviou nenhum feedback
                  </p>
                  <Button
                    onClick={() => navigate("/feedback/new")}
                    className="mt-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                  >
                    Enviar Primeiro Feedback
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div>
                {sentFeedbacks.map((feedback) => (
                  <FeedbackCard key={feedback.id} feedback={feedback} type="sent" />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
