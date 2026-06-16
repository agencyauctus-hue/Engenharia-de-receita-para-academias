import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
// @ts-ignore
import heroImg3d from './assets/images/hero_kettlebell_growth_1781475612864.jpg';
// @ts-ignore
import operationsRiskImg from './assets/images/gym_warning_sign_dark_1781476040765.jpg';
// @ts-ignore
import journeyTrackImg from './assets/images/gym_journey_track_1781476707242.jpg';
// @ts-ignore
import acquisitionPremiumImg from './assets/images/clean_prism_spectrum_1781634062922.jpg';
// @ts-ignore
import retentionEvasionImg from './assets/images/gym_retention_churn_no_circle_1781477997033.jpg';
// @ts-ignore
import onboardingDiagnosticoImg from './assets/images/gym_neon_target_1781634220169.jpg';
// @ts-ignore
import onboardingValueImg from './assets/images/gym_matricula_produto_1781479895100.jpg';
// @ts-ignore
import supplementBarImg from './assets/images/gym_community_workout_1781533001101.jpg';
// @ts-ignore
import financialAnalyticsImg from './assets/images/gym_method_growth_loop_1781533158500.jpg';
import { 
  Calendar, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  Sparkles, 
  Users, 
  TrendingUp, 
  ShieldAlert, 
  Clock, 
  Smartphone, 
  Award, 
  HeartHandshake, 
  CheckCircle,
  Target,
  BarChart2
} from 'lucide-react';

// Custom Type declarations
interface PainPoint {
  id: string;
  title: string;
  description: string;
  solution: string;
}

interface JourneyStep {
  id: string;
  title: string;
  description: string;
  metric: string;
}

interface MetricTarget {
  id: string;
  title: string;
  benefit: string;
  tactics: string;
}

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<string>('risco');
  


  // Active interaction states for content cards
  const [selectedPainPoint, setSelectedPainPoint] = useState<string | null>("AMEAÇA EMINENTE");
  const [selectedJourney, setSelectedJourney] = useState<string | null>("DESCOBERTA");
  const [selectedAcquisition, setSelectedAcquisition] = useState<string | null>("Esse público já chega comparando");
  const [selectedRetention, setSelectedRetention] = useState<string | null>("O QUE É A EVASÃO?");
  const [selectedMatricula, setSelectedMatricula] = useState<string | null>("CONTRATO DA EXPECTATIVA");
  const [selectedMethod, setSelectedMethod] = useState<string | null>("ATRAIR ALUNOS MELHORES");

  // Calculator "Ajustes na jornada" states
  const [calcDescoberta, setCalcDescoberta] = useState<number>(100);
  const [calcConvAtraçao, setCalcConvAtraçao] = useState<number>(40);
  const [calcConvConsideraçao, setCalcConvConsideraçao] = useState<number>(50);
  const [calcConvAçao, setCalcConvAçao] = useState<number>(40);
  const [calcConvApologia, setCalcConvApologia] = useState<number>(25);
  const [showOptimized, setShowOptimized] = useState<boolean>(false);

  // Strategic Data dictionaries to populate tooltips/accordion toggles dynamically on card clicks
  const painPoints: PainPoint[] = [
    {
      id: "AMEAÇA EMINENTE",
      title: "Planejamento Tributário",
      description: "A partir de janeiro, entra em vigor a nova reforma fiscal.",
      solution: "Engenharia fiscal focada em Academias."
    },
    {
      id: "COMPETIÇÃO SEM DIFERENCIAÇÃO",
      title: "Guerra de Tarifas",
      description: "A academia apresenta os mesmos critérios de diferenciação: preço, estrutura e localização",
      solution: "Posicionamento baseado em diferenciação de marca."
    },
    {
      id: "PERMANÊNCIA MÉDIA DO ALUNO EM 3 MESES",
      title: "Retenção Deficitária",
      description: "taxa de evasão média de 14%.",
      solution: "Ações direcionadas de controle de faltas."
    },
    {
      id: "ACADEMIA REFÉM DE VENDER MENSALIDADE",
      title: "Sazonalidade de Caixa",
      description: "esteira de produtos/serviços de baixo valor agregado.",
      solution: "Transição para contratos anuais consolidados."
    },
    {
      id: "GARGALO NO PROCESSO COMERCIAL",
      title: "Espaço Subutilizado",
      description: "Quando o lead chega, ele é atendido no improviso. Sem roteiro, sem CRM, sem follow-up. Oportunidade perdida todo dia.",
      solution: "Ativação comercial de espaços secundários."
    }
  ];

  const journeySteps: JourneyStep[] = [
    {
      id: "DESCOBERTA",
      title: "1. Descoberta",
      description: "Eu sei que existe",
      metric: "Visualizações de anúncios locais"
    },
    {
      id: "ATRAÇÃO",
      title: "2. Atração",
      description: "Eu gosto",
      metric: "Taxa de retorno comercial instantâneo"
    },
    {
      id: "CONSIDERAÇÃO",
      title: "3. Consideração",
      description: "Quero saber mais",
      metric: "Conversão: visitas x assinaturas"
    },
    {
      id: "AÇÃO",
      title: "4. Ação",
      description: "Vou comprar",
      metric: "Matrículas em débito recorrente"
    },
    {
      id: "APOLOGIA",
      title: "5. Apologia",
      description: "Eu recomendo",
      metric: "NPS e indicações qualificadas"
    }
  ];

  const acquisitionTargets = [
    {
      id: "Todo mundo disputa o mesmo público",
      title: "Redução de Medidas",
      benefit: "Programas rápidos com bioimpedância e acompanhamento técnico.",
      tactics: "Rotinas integradas com apoio nutricional básico."
    },
    {
      id: "Esse público já chega comparando",
      title: "Hipertrofia Física",
      benefit: "Infraestrutura avançada de maquinário biomecânico.",
      tactics: "Grade ampla de peso livre de alto padrão."
    },
    {
      id: "O problema não é só o time de vendas",
      title: "Condicionamento e Longevidade",
      benefit: "Prevenção activa voltada a público qualificado.",
      tactics: "Acompanhamento funcional individualizado por profissional."
    },
    {
      id: "As academias estão reciclando os mesmos alunos",
      title: "Alta Rotina",
      benefit: "Soluções ágeis para quem possui agendas complexas.",
      tactics: "Protocolos otimizados com duração máxima de 30 minutos."
    },
    {
      id: "O grande potencial está nos 95% que ainda não estão procurando",
      title: "Público Sênior",
      benefit: "Retenção estável e baixa sazonalidade sazonal.",
      tactics: "Grupos e atividades direcionadas à mobilidade ativa."
    }
  ];

  const retentionPoints = [
    {
      id: "O QUE É A EVASÃO?",
      title: "O que é a evasão?",
      text: "A evasão (Churn Rate) é a taxa de alunos que deixam de frequentar e suspenderam seus planos em um determinado período. Ela representa o maior vazamento invisível de faturamento da sua academia.",
      action: "Reter um aluno ativo custa até 7 vezes menos do que adquirir um novo aluno. Focar nessa métrica estabiliza seu caixa."
    },
    {
      id: "COMO CALCULAR?",
      title: "Como calcular a evasão?",
      text: "A fórmula é simples e direta: divida o número de alunos que cancelaram no mês pelo número de alunos ativos que você tinha no início desse período, e multiplique por 100 para obter o percentual.",
      action: "Equação: (Cancelados no mês ÷ Total de Ativos no Início) x 100 = % de Evasão mensal"
    }
  ];

  const onboardingSteps = [
    { id: "MATRÍCULA COMO PRODUTO DE ENTRADA", title: "Ativação com Alto Valor Percebido", detail: "A matrícula deixa de ser uma burocracia comercial e se transforma na entrega de um kit inicial de boas-vindas estruturado para elevar a percepção de valor desde o minuto zero." },
    { id: "ONBOARDING DE 30 DIAS", title: "Acompanhamento Guiado Inicial", detail: "Periodização personalizada e suporte técnico intensivo focado em frequência nos primeiros 30 dias do aluno para fixação de hábito e garantia de constância." },
    { id: "ACOMPANHAMENTO TOTAL", title: "Identificação Ativa e Preventiva", detail: "Estratégia de monitoramento contínuo de frequência com intervenções nominais e comerciais antecipadas diante de qualquer sinal inusitado de inassiduidade." }
  ];

  const productEnrollment = [
    { id: "Contrato da Expectativa" },
    { id: "A Academia como Comunidade" },
    { id: "Patrocínio" },
    { id: "Parcerias Estratégicas" },
    { id: "O Valor Financeiro da Comunidade" }
  ];

  const currentMethod = [
    { id: "Crescer a Comunidade" },
    { id: "Atrair Alunos Qualificados" },
    { id: "Nutrir e Reter Alunos" },
    { id: "Monetizar a Comunidade" }
  ];

  return (
    <div className="min-h-screen bg-[#060706] text-white selection:bg-[#9fe822] selection:text-black mesh-grid relative">
      
      {/* Absolute overlay ambient glows */}
      <div className="absolute top-0 left-0 w-full h-[600px] ambient-glow pointer-events-none z-0" />
      <div className="absolute top-[1800px] right-0 w-full h-[800px] ambient-glow pointer-events-none z-0" />
      <div className="absolute top-[4000px] left-0 w-full h-[800px] ambient-glow pointer-events-none z-0" />

      {/* Header NAVBAR */}
      <header id="header" className="sticky top-0 z-50 bg-[#060706]/90 backdrop-blur-md border-b border-neutral-950 px-4 md:px-8 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Barbell Custom SVG */}
          <a href="#header" className="flex items-center gap-3 group focus:outline-none" aria-label="Engenharia de Receita - Inicio">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="14" width="8" height="12" rx="1.5" fill="#121412" stroke="#9fe822" strokeWidth="2"/>
              <circle cx="9" cy="20" r="2" fill="#9fe822"/>
              <line x1="13" y1="20" x2="27" y2="20" stroke="#9fe822" strokeWidth="3" strokeLinecap="round"/>
              <rect x="27" y="14" width="8" height="12" rx="1.5" fill="#121412" stroke="#9fe822" strokeWidth="2"/>
              <circle cx="31" cy="20" r="2" fill="#9fe822"/>
              {/* Little Upward arrows above columns to represent Revenue Scaling */}
              <path d="M9 7L13 11M9 7L5 11M9 7V13" stroke="#9fe822" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M31 7L35 11M31 7L27 11M31 7V13" stroke="#9fe822" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="hidden sm:block">
              <span className="font-display font-medium text-lg tracking-wider text-white uppercase group-hover:text-[#9fe822] transition-colors">
                ENGENHARIA
              </span>
              <span className="font-mono text-[9px] block text-neutral-500 tracking-widest leading-none">
                DE RECEITA
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="flex items-center gap-2 md:gap-8">
            <a 
              href="#risco" 
              onClick={() => setActiveTab('risco')}
              className={`font-mono text-xs tracking-widest uppercase py-1 px-3 border-b-2 transition-colors ${
                activeTab === 'risco' ? 'text-[#9fe822] border-[#9fe822]' : 'text-neutral-400 border-transparent hover:text-white'
              }`}
            >
              Risco
            </a>
            <a 
              href="#jornada" 
              onClick={() => setActiveTab('jornada')}
              className={`font-mono text-xs tracking-widest uppercase py-1 px-3 border-b-2 transition-colors ${
                activeTab === 'jornada' ? 'text-[#9fe822] border-[#9fe822]' : 'text-neutral-400 border-transparent hover:text-white'
              }`}
            >
              Jornada
            </a>
          </nav>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-4 md:px-8 pt-16 md:pt-24 pb-20 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Subheader tag with glow */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9fe822" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse">
              <rect x="3" y="11" width="4" height="10" rx="1" />
              <rect x="17" y="11" width="4" height="10" rx="1" />
              <line x1="7" y1="16" x2="17" y2="16" />
            </svg>
            <span className="font-mono text-xs md:text-sm text-neutral-400 tracking-widest uppercase font-semibold">
              EVENTO EXCLUSIVO
            </span>
          </div>

          {/* Huge high-contrast Display Title */}
          <h1 className="font-display font-extrabold text-5xl md:text-8xl leading-none tracking-tight uppercase text-white mb-2 selection:bg-white selection:text-black">
            ENGENHARIA
            <span className="block mt-1">DE RECEITA</span>
            <span className="block mt-2 text-[#9fe822] text-glow font-bold filter drop-shadow-[0_0_15px_rgba(159,232,34,0.4)]">
              PARA ACADEMIAS
            </span>
          </h1>

          {/* Horizontal lines framing subheadline */}
          <div className="w-24 h-[1px] bg-[#9fe822]/40 mx-auto mt-8 mb-6" />
          
          <p className="font-mono text-xs md:text-base text-neutral-300 max-w-xl mx-auto leading-relaxed uppercase tracking-wider">
            AS ESTRATÉGIAS COMERCIAIS QUE ESTÃO
            <span className="block mt-1 font-sans font-semibold text-[#9fe822] text-sm">TRANSFORMANDO AS MAIORES ACADEMIAS DO BRASIL.</span>
          </p>

          <div className="w-24 h-[1px] bg-[#9fe822]/40 mx-auto mt-6 mb-12" />

          {/* Hero Banner Image Slot with customized business-growth kettlebell and line graph */}
          <div className="relative max-w-5xl mx-auto rounded-lg overflow-hidden border border-[#9fe822]/20 shadow-2xl shadow-[#9fe822]/5 group mb-12">
            <img 
              src={heroImg3d} 
              alt="Premium kettlebell with bar chart business growth symbol and rising neon-green performance graph" 
              className="w-full h-[250px] md:h-[450px] object-cover filter brightness-[0.82] transition-all duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Visual gradient overlay protecting the aesthetic layout */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060706] via-transparent to-transparent opacity-40" />
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#9fe822]/20 transition-all duration-300 pointer-events-none" />
          </div>

          {/* Decorative minimalist fitness outline shapes of dumbbells / shaker plates */}
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex items-center gap-8 text-neutral-600 mt-2 saturate-50 hover:saturate-100 transition-all">
              {/* Shaker cup icon SVG */}
              <svg width="24" height="32" viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="hover:text-[#9fe822] transition-colors" aria-label="Shaker shape element">
                <path d="M4 6L6 28C6 29 7 30 8 30H16C17 30 18 29 18 28L20 6" strokeLinecap="round" />
                <path d="M2 6H22M6 2H18M10 2V6M14 2V6" strokeLinecap="round" />
                <circle cx="12" cy="18" r="3" strokeDasharray="3 3"/>
              </svg>
              {/* Dumbbell plate connection SVG */}
              <svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="hover:text-[#9fe822] transition-colors" aria-label="Dumbbell shape element">
                <rect x="2" y="3" width="4" height="14" rx="1" />
                <rect x="6" y="1" width="3" height="18" rx="0.5" />
                <line x1="9" y1="10" x2="25" y2="10" strokeWidth="3" />
                <rect x="25" y="1" width="3" height="18" rx="0.5" />
                <rect x="28" y="3" width="4" height="14" rx="1" />
              </svg>
              {/* Weight bumper plate circular shape */}
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" className="hover:text-[#9fe822] transition-colors" aria-label="Plate shape element">
                <circle cx="14" cy="14" r="12" />
                <circle cx="14" cy="14" r="4" strokeDasharray="2 2" />
                <circle cx="14" cy="14" r="1.5" fill="currentColor" />
              </svg>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION: "Quem Sou Eu" */}
      <section id="quem-sou-eu" className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-900 bg-black">
        <div className="max-w-3xl mx-auto">
          
          {/* Biography */}
          <div className="w-full">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                ORGANIZADOR
              </span>
            </div>

            <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white tracking-tight uppercase leading-none mb-8">
              QUEM SOU <span className="text-[#9fe822] text-glow">EU</span>
            </h2>

            <div className="flex flex-col gap-6 font-sans text-neutral-300 text-base md:text-lg leading-relaxed">
              <p className="border-l-2 border-[#9fe822]/40 pl-4 py-1">
                Meu nome é <strong className="text-white font-semibold">Miguel Sperandio</strong>, sócio-fundador da Aguará, empresa responsável pela organização deste evento.
              </p>
              
              <p className="pl-4">
                Sou graduando em Gestão Comercial pelo Unasp e especialista em Jornada de Compra, com atuação voltada à compreensão do comportamento do consumidor, da experiência do cliente e da construção de processos comerciais mais estratégicos e eficientes.
              </p>
            </div>

            {/* Subtle decorative quote accent matching the page's elegant mood */}
            <div className="mt-8 pt-6 border-t border-neutral-900 flex items-center gap-3 text-neutral-500 font-mono text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#9fe822] animate-pulse" />
              <span>FOCO EM RESULTADOS E ENGENHARIA DE PROCESSO</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 1: "O Problema" (Risco) */}
      <section id="risco" className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950 bg-[#090a09]/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Leftside dramatic warning sign image in premium dark gym */}
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
            <img 
              src={operationsRiskImg} 
              alt="Glowing red neon warning alert triangle reflecting on elegant dark gym floor with upscale workout equipment and mirrors around" 
              className="w-full h-full object-cover filter brightness-[0.75] transition-all duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded border border-neutral-800">
              <span className="font-mono text-[10px] text-[#9fe822] tracking-widest uppercase block mb-1">CUSTO DE AQUISIÇÃO</span>
              <p className="font-sans text-xs text-neutral-300">Descontos eliminam sua capacidade de reinvestir.</p>
            </div>
          </div>

          {/* Rightside content panel */}
          <div className="lg:col-span-6">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                O PROBLEMA
              </span>
            </div>

            <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white tracking-tight uppercase leading-none mb-8">
              A MARGEM DA SUA <span className="block text-neutral-400">ACADEMIA ESTÁ</span> EM RISCO
            </h2>

            {/* List of Pain Point boxes horizontally aligned matching screen 3 */}
            <div className="flex flex-col gap-3">
              {painPoints.map((point) => (
                <div 
                  key={point.id}
                  onClick={() => setSelectedPainPoint(point.id)}
                  className={`premium-card p-4 rounded cursor-pointer transition-all duration-300 flex items-start gap-4 ${
                    selectedPainPoint === point.id ? 'premium-card-active border-[#9fe822]/60' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <span className={`font-mono text-xs mt-1 transition-colors ${selectedPainPoint === point.id ? 'text-[#9fe822]' : 'text-neutral-500'}`}>
                    ▶
                  </span>
                  <div className="flex-1">
                    <span className="font-display font-medium text-base tracking-wider uppercase text-white block">
                      {point.id}
                    </span>
                    
                    {/* Expandable smart details with animation */}
                    <AnimatePresence initial={false}>
                      {selectedPainPoint === point.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mt-2"
                        >
                          <p className="font-sans text-sm text-neutral-400 leading-relaxed">
                            {point.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 2: "Jornada do Aluno" */}
      <section id="jornada" className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Leftside content panel */}
          <div className="lg:col-span-6 lg:order-1">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                JORNADA DO ALUNO
              </span>
            </div>

            <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white tracking-tight uppercase leading-none mb-2">
              O ALUNO PRECISA
              <span className="block text-neutral-400">PASSAR POR UMA</span> JORNADA
            </h2>
            
            <p className="font-mono text-xs text-[#9fe822] tracking-wider uppercase mb-8 font-semibold">
              CADA ETAPA PRECISA CONVERTER MELHOR.
            </p>

            {/* Stage items layout horizontal block as requested */}
            <div className="flex flex-col gap-3">
              {journeySteps.map((step) => (
                <div 
                  key={step.id}
                  onClick={() => setSelectedJourney(step.id)}
                  className={`premium-card p-4 rounded cursor-pointer transition-all duration-300 flex items-start gap-4 ${
                    selectedJourney === step.id ? 'premium-card-active border-[#9fe822]/60' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <span className={`font-mono text-xs mt-1 transition-colors ${selectedJourney === step.id ? 'text-[#9fe822]' : 'text-neutral-500'}`}>
                    ▶
                  </span>
                  <div className="flex-1">
                    <span className="font-display font-medium text-base tracking-wider uppercase text-white block">
                      {step.id}
                    </span>

                    <AnimatePresence initial={false}>
                      {selectedJourney === step.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mt-2"
                        >
                          <p className="font-sans text-sm text-neutral-400">
                            {step.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Rightside photo space populated with winding neon gym path track indicating student journey points */}
          <div className="lg:col-span-6 lg:order-2 relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
            <img 
              src={journeyTrackImg} 
              alt="Winding dark gym running track illuminated with neon lime-green borders and target checkpoint posts with glowing symbols" 
              className="w-full h-full object-cover filter brightness-[0.78] transition-all duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-bl from-black/80 to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded border border-neutral-800">
              <span className="font-mono text-[10px] text-[#9fe822] tracking-widest uppercase block mb-1">CONVERSÃO RECORRENTE</span>
              <p className="font-sans text-xs text-neutral-300">Interações determinam a renovação contratual.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION: "Ajustes na jornada" (Interactive Calculator) */}
      <section id="ajustes-jornada" className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950 bg-[#070807]/90">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center md:text-left mb-12">
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                PROCESSO DE CONVERSÃO
              </span>
            </div>

            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white tracking-tight uppercase leading-none mb-3">
              AJUSTES NA JORNADA
            </h2>
            <p className="font-sans text-sm text-neutral-400 max-w-2xl leading-relaxed">
              Utilize o simulador interativo abaixo para mensurar o impacto direto de pequenas otimizações nas taxas de conversão de clientes em cada etapa da jornada.
            </p>
          </div>

          {/* Interactive Calculator Block */}
          {(() => {
            const atraçao = calcDescoberta * (calcConvAtraçao / 100);
            const consideraçao = atraçao * (calcConvConsideraçao / 100);
            const açao = consideraçao * (calcConvAçao / 100);
            const apologia = açao * (calcConvApologia / 100);
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
                
                {/* COLUMN 1: Inputs (Painel de Ajustes) */}
                <div className="lg:col-span-5 bg-[#0b0c0b] border border-neutral-800/80 rounded-xl p-5 md:p-6 shadow-2xl space-y-5">
                  <h3 className="font-display font-bold text-xs text-white uppercase tracking-widest pb-3 border-b border-neutral-800 flex items-center justify-between">
                    <span>🎛️ Painel de Ajustes</span>
                    <span className="font-mono text-[9px] text-neutral-500 uppercase">Valores ajustáveis</span>
                  </h3>

                  {/* 1. Descoberta */}
                  <div className="bg-neutral-900/30 p-4 rounded border border-neutral-800/60 hover:border-[#9fe822]/20 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider block font-bold">1. Descoberta</span>
                      <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 rounded px-2 py-0.5 max-w-[120px]">
                        <input 
                          type="number"
                          min="0"
                          max="10000"
                          value={calcDescoberta}
                          onChange={(e) => setCalcDescoberta(e.target.value === '' ? 0 : Math.max(0, parseInt(e.target.value) || 0))}
                          className="bg-transparent font-mono text-xs text-[#9fe822] font-semibold focus:outline-none w-full text-right"
                        />
                        <span className="font-mono text-[9px] text-neutral-500 uppercase leading-none">un.</span>
                      </div>
                    </div>
                    <label className="text-[10px] text-neutral-400 font-sans block mb-2">Pessoas iniciais na boca do funil</label>
                    <input 
                      type="range"
                      min="0"
                      max="1000"
                      step="1"
                      value={calcDescoberta}
                      onChange={(e) => setCalcDescoberta(Number(e.target.value))}
                      className="w-full accent-[#9fe822] h-1 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-neutral-500 font-mono mt-1">
                      <span>0</span>
                      <span>1000</span>
                    </div>
                  </div>

                  {/* 2. Conv Descoberta -> Atração */}
                  <div className="bg-neutral-900/30 p-4 rounded border border-neutral-800/60 hover:border-[#9fe822]/20 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider block font-bold">2. Descoberta ➔ Atração</span>
                      <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded px-2 py-0.5 max-w-[100px]">
                        <input 
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          value={calcConvAtraçao}
                          onChange={(e) => setCalcConvAtraçao(e.target.value === '' ? 0 : Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                          className="bg-transparent font-mono text-xs text-[#9fe822] font-semibold focus:outline-none w-full text-right"
                        />
                        <span className="font-mono text-[9px] text-neutral-500 leading-none">%</span>
                      </div>
                    </div>
                    <label className="text-[10px] text-neutral-400 font-sans block mb-2">Percentual de contatos qualificados</label>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={calcConvAtraçao}
                      onChange={(e) => setCalcConvAtraçao(Number(e.target.value))}
                      className="w-full accent-[#9fe822] h-1 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-neutral-500 font-mono mt-1">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* 3. Conv Atração -> Consideração */}
                  <div className="bg-neutral-900/30 p-4 rounded border border-neutral-800/60 hover:border-[#9fe822]/20 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider block font-bold">3. Atração ➔ Consideração</span>
                      <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded px-2 py-0.5 max-w-[100px]">
                        <input 
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          value={calcConvConsideraçao}
                          onChange={(e) => setCalcConvConsideraçao(e.target.value === '' ? 0 : Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                          className="bg-transparent font-mono text-xs text-[#9fe822] font-semibold focus:outline-none w-full text-right"
                        />
                        <span className="font-mono text-[9px] text-neutral-500 leading-none">%</span>
                      </div>
                    </div>
                    <label className="text-[10px] text-neutral-400 font-sans block mb-2">Percentual que agenda diagnostico</label>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={calcConvConsideraçao}
                      onChange={(e) => setCalcConvConsideraçao(Number(e.target.value))}
                      className="w-full accent-[#9fe822] h-1 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-neutral-500 font-mono mt-1">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* 4. Conv Consideração -> Ação */}
                  <div className="bg-neutral-900/30 p-4 rounded border border-neutral-800/60 hover:border-[#9fe822]/20 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider block font-bold">4. Consideração ➔ Ação</span>
                      <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded px-2 py-0.5 max-w-[100px]">
                        <input 
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          value={calcConvAçao}
                          onChange={(e) => setCalcConvAçao(e.target.value === '' ? 0 : Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                          className="bg-transparent font-mono text-xs text-[#9fe822] font-semibold focus:outline-none w-full text-right"
                        />
                        <span className="font-mono text-[9px] text-neutral-500 leading-none">%</span>
                      </div>
                    </div>
                    <label className="text-[10px] text-neutral-400 font-sans block mb-2">Taxa de fechamento de matrículas</label>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={calcConvAçao}
                      onChange={(e) => setCalcConvAçao(Number(e.target.value))}
                      className="w-full accent-[#9fe822] h-1 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-neutral-500 font-mono mt-1">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* 5. Conv Ação -> Apologia */}
                  <div className="bg-neutral-900/30 p-4 rounded border border-neutral-800/60 hover:border-[#9fe822]/20 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider block font-bold">5. Ação ➔ Apologia</span>
                      <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded px-2 py-0.5 max-w-[100px]">
                        <input 
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          value={calcConvApologia}
                          onChange={(e) => setCalcConvApologia(e.target.value === '' ? 0 : Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                          className="bg-transparent font-mono text-xs text-[#9fe822] font-semibold focus:outline-none w-full text-right"
                        />
                        <span className="font-mono text-[9px] text-neutral-500 leading-none">%</span>
                      </div>
                    </div>
                    <label className="text-[10px] text-neutral-400 font-sans block mb-2">Fidelização extrema (Promotores/Fãs)</label>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={calcConvApologia}
                      onChange={(e) => setCalcConvApologia(Number(e.target.value))}
                      className="w-full accent-[#9fe822] h-1 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-neutral-500 font-mono mt-1">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>

                {/* COLUMN 2: Outputs (Caminho da Jornada) */}
                <div className="lg:col-span-7 bg-[#0b0c0b]/40 border border-neutral-800/80 rounded-xl p-5 md:p-6 shadow-2xl flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xs text-white uppercase tracking-widest pb-3 border-b border-neutral-800 mb-6 flex items-center justify-between">
                      <span>📊 Jornada do Lead Recalculada</span>
                      <span className="font-mono text-[9px] text-[#9fe822] uppercase font-bold">Ao Vivo</span>
                    </h3>

                    <div className="space-y-3.5">
                      {/* Step 1: DESCOBERTA */}
                      <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-lg flex items-center justify-between transition-all">
                        <div>
                          <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest block mb-0.5">Etapa 1</span>
                          <h4 className="font-display font-black text-sm text-neutral-200 uppercase tracking-wider">Descoberta</h4>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-black text-xl md:text-2xl text-white tracking-tight">{calcDescoberta}</p>
                          <span className="text-[9px] text-neutral-400 uppercase tracking-normal font-mono block">pessoas</span>
                        </div>
                      </div>

                      {/* CONVERSION BAR 1 */}
                      <div className="flex justify-center -my-1 relative z-20">
                        <div className="flex items-center gap-2 bg-[#9fe822]/10 border border-[#9fe822]/20 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(159,232,34,0.05)]">
                          <span className="text-[#9fe822] text-[10px] font-bold">⬇</span>
                          <span className="font-mono text-[9px] text-[#9fe822] font-black uppercase tracking-wider">Atração: {calcConvAtraçao}%</span>
                        </div>
                      </div>

                      {/* Step 2: ATREÇÃO */}
                      <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-lg flex items-center justify-between transition-all">
                        <div>
                          <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest block mb-0.5">Etapa 2</span>
                          <h4 className="font-display font-black text-sm text-neutral-300 uppercase tracking-wider">Atração</h4>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-black text-xl md:text-2xl text-white tracking-tight">{Math.round(atraçao)}</p>
                          <span className="text-[9px] text-neutral-400 uppercase tracking-normal font-mono block">pessoas</span>
                        </div>
                      </div>

                      {/* CONVERSION BAR 2 */}
                      <div className="flex justify-center -my-1 relative z-20">
                        <div className="flex items-center gap-2 bg-[#9fe822]/10 border border-[#9fe822]/20 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(159,232,34,0.05)]">
                          <span className="text-[#9fe822] text-[10px] font-bold">⬇</span>
                          <span className="font-mono text-[9px] text-[#9fe822] font-black uppercase tracking-wider">Consideração: {calcConvConsideraçao}%</span>
                        </div>
                      </div>

                      {/* Step 3: CONSIDERAÇÃO */}
                      <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-lg flex items-center justify-between transition-all">
                        <div>
                          <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest block mb-0.5">Etapa 3</span>
                          <h4 className="font-display font-black text-sm text-neutral-300 uppercase tracking-wider">Consideração</h4>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-black text-xl md:text-2xl text-white tracking-tight">{Math.round(consideraçao)}</p>
                          <span className="text-[9px] text-neutral-400 uppercase tracking-normal font-mono block">pessoas</span>
                        </div>
                      </div>

                      {/* CONVERSION BAR 3 */}
                      <div className="flex justify-center -my-1 relative z-20">
                        <div className="flex items-center gap-2 bg-[#9fe822]/10 border border-[#9fe822]/20 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(159,232,34,0.05)]">
                          <span className="text-[#9fe822] text-[10px] font-bold">⬇</span>
                          <span className="font-mono text-[9px] text-[#9fe822] font-black uppercase tracking-wider">Ação: {calcConvAçao}%</span>
                        </div>
                      </div>

                      {/* Step 4: AÇÃO / MATRÍCULAS */}
                      <div className="bg-[#9fe822]/5 border border-[#9fe822]/30 p-4 rounded-lg flex items-center justify-between shadow-xl shadow-[#9fe822]/2">
                        <div>
                          <span className="font-mono text-[8px] text-[#9fe822] uppercase tracking-widest block mb-0.5 font-bold">Etapa 4</span>
                          <h4 className="font-display font-black text-sm text-[#9fe822] uppercase tracking-wider">Ação / Matrículas</h4>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-black text-xl md:text-2xl text-[#9fe822] tracking-tight">{Math.round(açao)}</p>
                          <span className="text-[9px] text-neutral-300 uppercase tracking-normal font-mono block">matrículas</span>
                        </div>
                      </div>

                      {/* CONVERSION BAR 4 */}
                      <div className="flex justify-center -my-1 relative z-20">
                        <div className="flex items-center gap-2 bg-[#9fe822]/10 border border-[#9fe822]/20 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(159,232,34,0.05)]">
                          <span className="text-[#9fe822] text-[10px] font-bold">⬇</span>
                          <span className="font-mono text-[9px] text-[#9fe822] font-black uppercase tracking-wider">Apologia: {calcConvApologia}%</span>
                        </div>
                      </div>

                      {/* Step 5: APOLOGIA / ALUNOS FIÉIS */}
                      <div className="bg-gradient-to-r from-[#9fe822]/10 to-[#9fe822]/5 border-2 border-[#9fe822] p-4.5 rounded-lg flex items-center justify-between shadow-2xl shadow-[#9fe822]/5">
                        <div>
                          <span className="font-mono text-[8px] text-[#9fe822] uppercase tracking-widest block mb-0.5 font-bold">Etapa 5</span>
                          <h4 className="font-display font-black text-sm md:text-base text-white uppercase tracking-wider flex items-center gap-1.5">
                            Apologia <span className="text-[#9fe822] text-[10px]">★</span>
                          </h4>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-black text-2xl text-[#9fe822] tracking-tight text-glow">{Math.round(apologia)}</p>
                          <span className="text-[9px] text-white font-bold block leading-none">alunos fiéis</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  
                </div>

              </div>
            );
          })()}

        </div>
      </section>

      {/* SECTION 3: "Aquisição" */}
      <section className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950 bg-[#090a09]/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Leftside prism refracting single beam of light into beautiful spectrum showing market segmentation */}
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
            <img 
              src={acquisitionPremiumImg} 
              alt="Scientific luxury glass prism on dark textured gym floor dispersing a single bright beam of light into a spectrum of rainbow colors" 
              className="w-full h-full object-cover filter brightness-[0.74] transition-all duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded border border-neutral-800">
              <span className="font-mono text-[10px] text-[#9fe822] tracking-widest uppercase block mb-1">SEGMENTAÇÃO DE VALOR</span>
              <p className="font-sans text-xs text-neutral-300">Assim como o prisma filtra a luz, você seleciona o público de alto valor.</p>
            </div>
          </div>

          {/* Rightside content panel */}
          <div className="lg:col-span-6">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                AQUISIÇÃO
              </span>
            </div>

            <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white tracking-tight uppercase leading-none mb-2">
              PARE DE BRIGAR
              <span className="block text-neutral-400">PELOS MESMOS</span> 5%
            </h2>

            <p className="font-mono text-xs text-[#9fe822] tracking-wider uppercase mb-8 font-semibold">
              FALE COM DORES, DESEJOS E OBJETIVOS DIFERENTES.
            </p>

            {/* Row of horizontal selector cards */}
            <div className="flex flex-col gap-3">
              {acquisitionTargets.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedAcquisition(item.id)}
                  className={`premium-card p-4 rounded cursor-pointer transition-all duration-300 flex items-center gap-4 ${
                    selectedAcquisition === item.id ? 'premium-card-active border-[#9fe822]/60' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <span className={`font-mono text-xs transition-colors ${selectedAcquisition === item.id ? 'text-[#9fe822]' : 'text-neutral-500'}`}>
                    ▶
                  </span>
                  <div className="flex-1">
                    <span className="font-display font-medium text-base tracking-wider uppercase text-white block">
                      {item.id}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* REFLECTION QUOTE SECTION */}
      <section className="relative z-10 px-4 md:px-8 py-24 border-t border-neutral-950 bg-[#060706]">
        <div className="max-w-3xl mx-auto text-center relative">
          <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-9xl font-serif text-[#9fe822]/10 pointer-events-none select-none">
            “
          </span>
          
          <div className="relative z-10 space-y-6">
            <p className="font-sans text-neutral-300 text-base md:text-lg leading-relaxed">
              “Eu estou acostumado a ver pessoas dizendo: ‘Ah, mas eu nunca treinei. Para que eu vou começar agora?’
            </p>
            <p className="font-sans text-neutral-300 text-base md:text-lg leading-relaxed">
              A verdade é que o melhor dia para começar foi ontem. Mas o segundo melhor dia é hoje.
            </p>
            <p className="font-sans text-neutral-300 text-base md:text-lg leading-relaxed">
              Existem diversos estudos sobre qualidade de vida e longevidade que mostram que começar a treinar, mesmo depois dos 50 anos, ainda gera benefícios importantes: aumento de força, melhora da capacidade cardiovascular e preservação da musculatura.
            </p>
            <p className="font-sans text-neutral-300 text-base md:text-lg leading-relaxed">
              E tem mais: melhorar sua função física hoje impacta diretamente na qualidade dos anos que você ainda vai viver.
            </p>
            <p className="font-sans text-[#9fe822] text-base md:text-lg leading-relaxed font-semibold">
              A pergunta é simples: você quer apenas viver mais ou viver melhor?
            </p>
            <p className="font-display font-extrabold text-white text-lg md:text-xl uppercase tracking-wider">
              O caminho começa agora.”
            </p>
            
            <div className="pt-8 border-t border-neutral-900/80 flex flex-col items-center gap-1">
              <cite className="font-display font-black text-sm text-[#9fe822] not-italic uppercase tracking-widest">
                — Paulo Muzy
              </cite>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: "Retenção" */}
      <section className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Leftside content block */}
          <div className="lg:col-span-6 lg:order-1">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                RETENÇÃO
              </span>
            </div>

            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight uppercase leading-none mb-8">
              A métrica que revela
              <span className="block text-neutral-400 mt-2">quanto dinheiro sua academia deixa na mesa</span>
            </h2>

            {/* Clean grid of primary topics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-neutral-900/30 border border-neutral-800/60 p-5 rounded-lg flex items-center gap-3 hover:border-[#9fe822]/30 transition-colors">
                <span className="w-1.5 h-6 bg-[#9fe822]" />
                <span className="font-display font-black text-sm uppercase tracking-wider text-white">
                  O que é a evasão?
                </span>
              </div>
              <div className="bg-neutral-900/30 border border-neutral-800/60 p-5 rounded-lg flex items-center gap-3 hover:border-[#9fe822]/30 transition-colors">
                <span className="w-1.5 h-6 bg-[#9fe822]" />
                <span className="font-display font-black text-sm uppercase tracking-wider text-white">
                  Como calcular a evasão?
                </span>
              </div>
            </div>

            {/* Mini Quadro: Os 3 Tipos de Evasão (Only Topics) */}
            <div className="bg-gradient-to-r from-neutral-900/90 to-neutral-950/90 border border-neutral-800/80 rounded-lg p-5">
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                Os 3 Tipos de Evasão
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 1. Evasão Voluntária */}
                <div className="bg-neutral-950/50 p-4 rounded border border-neutral-900 hover:border-neutral-800/80 transition-colors flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
                    1. Evasão Voluntária
                  </span>
                </div>

                {/* 2. Evasão Involuntária */}
                <div className="bg-neutral-950/50 p-4 rounded border border-neutral-900 hover:border-neutral-800/80 transition-colors flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
                    2. Evasão Involuntária
                  </span>
                </div>

                {/* 3. Evasão Silenciosa */}
                <div className="bg-neutral-950/50 p-4 rounded border border-neutral-900 hover:border-neutral-800/80 transition-colors flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#9fe822]" />
                  <span className="font-display font-extrabold text-xs text-[#9fe822] uppercase tracking-wider">
                    3. Evasão Silenciosa
                  </span>
                </div>
              </div>
            </div>

            {/* Mini Quadro: Os 4 Sinais de Evasão (Only Topics) */}
            <div className="bg-gradient-to-r from-neutral-900/90 to-neutral-950/90 border border-neutral-800/80 rounded-lg p-5 mt-4">
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9fe822] animate-pulse" />
                Os 4 Sinais de Evasão
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* 1. Queda de Frequência */}
                <div className="bg-neutral-950/50 p-4 rounded border border-neutral-900 hover:border-neutral-800/80 transition-colors flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
                    1. Queda de Frequência
                  </span>
                </div>

                {/* 2. Isolamento na Sala */}
                <div className="bg-neutral-950/50 p-4 rounded border border-neutral-900 hover:border-neutral-800/80 transition-colors flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
                    2. Isolamento na Sala
                  </span>
                </div>

                {/* 3. Silêncio no WhatsApp ou na Academia */}
                <div className="bg-neutral-950/50 p-4 rounded border border-neutral-900 hover:border-neutral-800/80 transition-colors flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
                    3. Silêncio no WhatsApp ou na Academia
                  </span>
                </div>

                {/* 4. Barreira da Dor */}
                <div className="bg-neutral-950/50 p-4 rounded border border-neutral-900 hover:border-neutral-800/80 transition-colors flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#9fe822]" />
                  <span className="font-display font-extrabold text-xs text-[#9fe822] uppercase tracking-wider">
                    4. Barreira da Dor
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Rightside professional gym setup representing student churn with a student walking out */}
          <div className="lg:col-span-6 lg:order-2 relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
            <img 
              src={retentionEvasionImg} 
              alt="Professional shot of a student carrying a gym bag walking away inside an elegant dark premium gym, indicating retention churn risk" 
              className="w-full h-full object-cover filter brightness-[0.74] transition-all duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-bl from-black/80 to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded border border-neutral-800">
              <span className="font-mono text-[10px] text-[#9fe822] tracking-widest uppercase block mb-1">CONTROLE DE EVASÃO</span>
              <p className="font-sans text-xs text-neutral-300">Identificação proativa contra riscos de cancelamento.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5: "Onboarding" */}
      <section className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950 bg-[#090a09]/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Leftside onboarding 30-day premium neon calendar visualization */}
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
            <img 
              src={onboardingDiagnosticoImg} 
              alt="Glowing neon-green calendar showing '30 DIAS' with custom progress checkmarks on a premium black gym wall" 
              className="w-full h-full object-cover filter brightness-[0.77] transition-all duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded border border-neutral-800">
              <span className="font-mono text-[10px] text-[#9fe822] tracking-widest uppercase block mb-1">IMPLANTAÇÃO DE HÁBITO</span>
              <p className="font-sans text-xs text-neutral-300">Acompanhamento diário estratégico para garantir a adesão do aluno.</p>
            </div>
          </div>

          {/* Rightside content panel */}
          <div className="lg:col-span-6">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                PLANO DE AÇÃO
              </span>
            </div>

            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight uppercase leading-none mb-8">
              A Engenharia da Retenção na Prática
            </h2>

            {/* List of horizontal Onboarding cards */}
            <div className="flex flex-col gap-3">
              {onboardingSteps.map((step) => (
                <div 
                  key={step.id}
                  className="premium-card p-5 rounded border border-neutral-800/60 bg-neutral-900/30 flex items-center gap-4 hover:border-[#9fe822]/30 transition-colors"
                >
                  <span className="w-1.5 h-6 bg-[#9fe822]" />
                  <span className="font-display font-black text-sm uppercase tracking-wider text-white">
                    {step.id}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 6: "Novas Linhas de Receita" */}
      <section className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950 bg-[#060706]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Leftside content block */}
          <div className="lg:col-span-6">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                COMUNIDADE & MONETIZAÇÃO
              </span>
            </div>

            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight uppercase leading-none mb-8">
              Novas Linhas de Receita
            </h2>

            {/* List of horizontal revenue topics */}
            <div className="flex flex-col gap-3">
              {productEnrollment.map((prod) => (
                <div 
                  key={prod.id}
                  className="premium-card p-5 rounded border border-neutral-800/60 bg-neutral-900/30 flex items-center gap-4 hover:border-[#9fe822]/30 transition-colors"
                >
                  <span className="w-1.5 h-6 bg-[#9fe822]" />
                  <span className="font-display font-black text-sm uppercase tracking-wider text-white">
                    {prod.id}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Rightside premium gym enrollment representation with coins, shaker, card, and contract on desk */}
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
            <img 
              src={onboardingValueImg} 
              alt="Elite gym member card on a contract clipboard with stacked gold coins, money, shaker bottle and black towel under an illuminated neon-green dollar sign signal on background" 
              className="w-full h-full object-cover filter brightness-[0.76] transition-all duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-bl from-black/80 to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded border border-neutral-800">
              <span className="font-mono text-[10px] text-[#9fe822] tracking-widest uppercase block mb-1">MONETIZAÇÃO ADICIONAL</span>
              <p className="font-sans text-xs text-neutral-300">Estruture o ecossistema da sua academia para gerar receitas além da mensalidade básica.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 8: "Método" */}
      <section className="relative z-10 px-4 md:px-8 py-20 border-t border-neutral-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Leftside real professional performance dashboard with clean metrics graph */}
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] group">
            <img 
              src={financialAnalyticsImg} 
              alt="Modelo 3D integrado de crescimento empresarial com gráficos de barras verdes neon ascendentes, moedas de ouro empilhadas e um ciclo de faturamento recorrente" 
              className="w-full h-full object-cover filter brightness-[0.75] transition-all duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-md rounded border border-neutral-800">
              <span className="font-mono text-[10px] text-[#9fe822] tracking-widest uppercase block mb-1">MÉTODO MULTIPLIER</span>
              <p className="font-sans text-xs text-neutral-300">Integração perfeita entre Atração, Retenção e Monetização.</p>
            </div>
          </div>

          {/* Rightside content panel */}
          <div className="lg:col-span-6">
            
            {/* Tag block */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-6 bg-[#9fe822]" />
              <span className="font-mono text-xs tracking-widest text-[#9fe822] uppercase font-bold">
                RECAPITULAÇÃO
              </span>
            </div>

            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight uppercase leading-none mb-8">
              Recapitulação Final <span className="text-neutral-400 block mt-2">das 4 Aulas</span>
            </h2>

            {/* List layout with clean, direct cards */}
            <div className="flex flex-col gap-3">
              {currentMethod.map((item) => (
                <div 
                  key={item.id}
                  className="premium-card p-4 rounded border border-neutral-800/60 bg-neutral-900/30 flex items-center gap-4 hover:border-[#9fe822]/30 transition-all duration-300"
                >
                  <span className="w-1.5 h-5 bg-[#9fe822] rounded-full shrink-0" />
                  <span className="font-display font-bold text-sm md:text-base uppercase tracking-wider text-white select-none">
                    {item.id}
                  </span>
                </div>
              ))}
            </div>

            {/* Visual Highlight block with strong impact */}
            <div className="mt-8 relative overflow-hidden rounded-lg border border-[#9fe822]/40 bg-gradient-to-r from-neutral-950 to-neutral-900 p-6 md:p-8 shadow-[0_0_25px_rgba(159,232,34,0.15)] flex flex-col sm:flex-row items-center gap-6">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#9fe822]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-[#55800a]/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="p-3 bg-[#9fe822]/10 rounded-full border border-[#9fe822]/30 shrink-0 flex items-center justify-center w-12 h-12">
                <span className="text-[#9fe822] text-xl font-bold animate-pulse font-mono">✦</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="font-mono text-[9px] tracking-widest text-[#9fe822] uppercase font-black block mb-1">
                  MÉTODO CONSOLIDADO
                </span>
                <h3 className="font-display font-extrabold text-lg md:text-2xl text-white tracking-normal leading-tight">
                  Engenharia de Receita Final: <span className="text-[#9fe822] text-glow">Crescer, Nutrir e Monetizar</span>
                </h3>
              </div>
            </div>

          </div>

        </div>
      </section>



      {/* Aesthetic mini bottom footer */}
      <footer className="border-t border-neutral-950 py-8 bg-[#040504]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between text-neutral-500 font-mono text-[10px] tracking-widest">
          <p>© 2026 ENGENHARIA DE RECEITA PARA ACADEMIAS. TODOS OS DIREITOS RESERVADOS.</p>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <span className="text-neutral-600 block">SISTEMA ATIVO</span>
            <span className="text-green-500 animate-pulse font-bold">● ONLINE</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
