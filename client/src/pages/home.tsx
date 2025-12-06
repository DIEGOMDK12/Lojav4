import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Tv, 
  Gamepad2, 
  Zap, 
  Shield, 
  TrendingUp, 
  Users, 
  ArrowRight,
  Check,
  Play,
  Trophy,
  Wallet,
  Headphones,
  Link2,
  Store,
  Smartphone
} from "lucide-react";

export default function Home() {
  const categories = [
    {
      icon: Tv,
      title: "Streaming",
      description: "Netflix, Disney+, HBO Max, Spotify e mais",
      color: "#E50914"
    },
    {
      icon: Gamepad2,
      title: "Xbox & Games",
      description: "Game Pass, Xbox Live Gold, jogos digitais",
      color: "#107C10"
    },
    {
      icon: Trophy,
      title: "Contas Premium",
      description: "Contas verificadas e com garantia",
      color: "#FFD700"
    },
    {
      icon: Headphones,
      title: "Entretenimento",
      description: "YouTube Premium, Canva, Deezer e outros",
      color: "#FF0000"
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Entrega Autom\u00e1tica",
      description: "Produtos entregues instantaneamente ap\u00f3s o pagamento via PIX"
    },
    {
      icon: Shield,
      title: "100% Seguro",
      description: "Plataforma segura com garantia em todos os produtos"
    },
    {
      icon: TrendingUp,
      title: "Lucros Altos",
      description: "Margem de lucro atrativa para revendedores"
    },
    {
      icon: Users,
      title: "Suporte Dedicado",
      description: "Equipe pronta para ajudar voc\u00ea a crescer"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Crie sua conta",
      description: "Cadastre-se e receba seu link exclusivo: /loja/seunome"
    },
    {
      number: "02",
      title: "Adicione produtos",
      description: "Cadastre seus produtos de streaming, jogos e contas premium"
    },
    {
      number: "03",
      title: "Divulgue seu link",
      description: "Compartilhe seu link exclusivo no Instagram, WhatsApp e TikTok"
    },
    {
      number: "04",
      title: "Receba via PIX",
      description: "Clientes pagam via PIX e voce recebe na hora"
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b" style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#3B82F6" }}>
              <Play className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">MidiaStore</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-gray-300" data-testid="button-login">
                Entrar
              </Button>
            </Link>
            <Link href="/register">
              <Button style={{ backgroundColor: "#3B82F6" }} data-testid="button-register">
                Criar Loja
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-purple-900/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)" }}>
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-400">Entrega Autom\u00e1tica Instant\u00e2nea</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Revenda Produtos<br />
            <span style={{ color: "#3B82F6" }}>Digitais Premium</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Crie sua loja de revenda em minutos. Streaming, jogos, contas premium 
            e muito mais com entrega autom\u00e1tica via PIX.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="text-lg px-8 py-6" style={{ backgroundColor: "#3B82F6" }} data-testid="button-hero-register">
                Criar Minha Loja Gr\u00e1tis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-gray-700 text-gray-300" data-testid="button-hero-login">
                J\u00e1 tenho conta
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span>Sem mensalidade</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span>Lucro imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span>Suporte 24h</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20" style={{ backgroundColor: "#111111" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Categorias de Produtos
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Revenda os produtos digitais mais procurados do mercado
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="p-6 border-0 hover-elevate cursor-pointer transition-all duration-300"
                style={{ backgroundColor: "#1a1a1a" }}
                data-testid={`card-category-${index}`}
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <category.icon className="w-7 h-7" style={{ color: category.color }} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{category.title}</h3>
                <p className="text-gray-400 text-sm">{category.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Your Exclusive Store Section */}
      <section className="py-20" style={{ backgroundColor: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: "rgba(34,197,94,0.2)", border: "1px solid rgba(34,197,94,0.3)" }}>
                <Link2 className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-400">Sua Loja, Seu Link</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Cada Revendedor tem sua<br />
                <span style={{ color: "#3B82F6" }}>Loja Exclusiva</span>
              </h2>
              
              <p className="text-gray-400 text-lg mb-6">
                Ao criar sua conta, voce recebe automaticamente um link exclusivo para sua loja. 
                Seus clientes acessam diretamente pelo seu link e todos os produtos e vendas sao gerenciados por voce.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(59,130,246,0.2)" }}>
                    <Store className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Link personalizado</h4>
                    <p className="text-gray-400 text-sm">Sua loja fica em: seusite.com/loja/seunome</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(59,130,246,0.2)" }}>
                    <Smartphone className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Compartilhe nas redes</h4>
                    <p className="text-gray-400 text-sm">Divulgue seu link no Instagram, WhatsApp, TikTok e mais</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(59,130,246,0.2)" }}>
                    <Wallet className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Receba via PIX</h4>
                    <p className="text-gray-400 text-sm">Pagamentos vao direto para sua conta</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl p-6 border" style={{ backgroundColor: "#1a1a1a", borderColor: "rgba(255,255,255,0.1)" }}>
                <div className="flex items-center gap-2 mb-4 pb-4 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div className="flex-1 ml-4 px-4 py-1 rounded-full text-xs text-gray-400" style={{ backgroundColor: "#111" }}>
                    midiastore.com/loja/sualojaaqui
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="h-32 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#111" }}>
                    <Store className="w-12 h-12 text-blue-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-lg">Sua Loja</p>
                    <p className="text-gray-400 text-sm">Produtos exclusivos</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-20 rounded-lg" style={{ backgroundColor: "#111" }} />
                    <div className="h-20 rounded-lg" style={{ backgroundColor: "#111" }} />
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20" style={{ backgroundColor: "#111111" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Por que ser um Revendedor?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Tudo que voce precisa para comecar seu negocio digital
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="p-6 rounded-xl text-center"
                style={{ backgroundColor: "#1a1a1a" }}
                data-testid={`benefit-${index}`}
              >
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "rgba(59,130,246,0.2)" }}
                >
                  <benefit.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20" style={{ backgroundColor: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Como Funciona?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Comece a revender em 4 passos simples
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative" data-testid={`step-${index}`}>
                <div className="text-5xl font-bold mb-4" style={{ color: "rgba(59,130,246,0.3)" }}>
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-1/2 h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing/CTA Section */}
      <section className="py-20" style={{ backgroundColor: "#0a0a0a" }}>
        <div className="max-w-4xl mx-auto px-4">
          <Card 
            className="p-8 md:p-12 text-center border-0 relative overflow-hidden"
            style={{ backgroundColor: "#1a1a1a" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: "rgba(34,197,94,0.2)", border: "1px solid rgba(34,197,94,0.3)" }}>
                <Wallet className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-400">Planos a partir de R$ 29,90/m\u00eas</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Pronto para Come\u00e7ar?
              </h2>
              
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Crie sua loja agora e comece a lucrar revendendo produtos digitais 
                com entrega autom\u00e1tica e pagamento via PIX.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="text-lg px-8 py-6" style={{ backgroundColor: "#3B82F6" }} data-testid="button-cta-register">
                    Criar Minha Loja Agora
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
              
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-lg mx-auto">
                <div className="flex items-center gap-2 text-gray-300">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">Painel completo</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">Link exclusivo</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">Suporte via WhatsApp</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t" style={{ backgroundColor: "#0a0a0a", borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#3B82F6" }}>
                <Play className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">MidiaStore</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/admin" className="hover:text-white transition">
                Admin
              </Link>
              <a href="#" className="hover:text-white transition">Termos de Uso</a>
              <a href="#" className="hover:text-white transition">Privacidade</a>
            </div>
            
            <p className="text-sm text-gray-500">
              \u00a9 2024 MidiaStore. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
