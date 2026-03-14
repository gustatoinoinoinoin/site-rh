import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { MessageSquareHeart, Sparkles, Users, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div className="bg-white/20 backdrop-blur-lg p-6 rounded-3xl shadow-2xl">
              <MessageSquareHeart className="w-20 h-20 text-white" />
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-black text-white mb-4 drop-shadow-lg"
          >
            FeedbackRH
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-2xl md:text-3xl text-white/90 font-semibold mb-8"
          >
            Transforme sua equipe com feedbacks contínuos! 🚀
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => navigate("/login")}
              className="bg-white text-purple-600 hover:bg-gray-100 text-xl px-8 py-6 rounded-full font-bold shadow-xl transform hover:scale-105 transition-all"
            >
              Entrar Agora
            </Button>
            <Button
              size="lg"
              onClick={() => navigate("/signup")}
              className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 text-xl px-8 py-6 rounded-full font-bold shadow-xl transform hover:scale-105 transition-all"
            >
              Criar Conta Grátis
            </Button>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {[
            {
              icon: <Sparkles className="w-12 h-12" />,
              title: "Feedbacks Instantâneos",
              description: "Dê e receba feedbacks em tempo real",
              color: "from-cyan-400 to-blue-500"
            },
            {
              icon: <Users className="w-12 h-12" />,
              title: "Equipe Conectada",
              description: "Fortaleça os laços da sua equipe",
              color: "from-pink-400 to-rose-500"
            },
            {
              icon: <TrendingUp className="w-12 h-12" />,
              title: "Crescimento Contínuo",
              description: "Acompanhe a evolução de todos",
              color: "from-amber-400 to-orange-500"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className={`bg-gradient-to-br ${feature.color} p-8 rounded-3xl shadow-2xl text-white transform transition-all`}>
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-lg opacity-90">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
