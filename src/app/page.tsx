"use client";

import Image from "next/image";
import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

type Answers = {
  parentName: string;
  childName: string;
  childAge: string;
  values: string[];
  formation: string;
  concerns: string[];
  routine: string[];
  moment: string;
  environment: string;
  expectation: string;
  leadName: string;
  leadPhone: string;
  leadEmail: string;
};

type Option = {
  label: string;
  description: string;
};

type Step = {
  id: keyof Answers | "start" | "processing" | "preview" | "dashboard" | "cta";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  kind: "start" | "text" | "multi" | "single" | "processing" | "preview" | "lead" | "dashboard" | "cta";
  required?: (keyof Answers)[];
  field?: keyof Answers;
  options?: Option[];
  maxSelections?: number;
};

const brandAssets = {
  background: "/brand/2/background-main-happy-day-app.png.png",
  logo: "/brand/2/logotipo-happyday-2.png.png",
  puzzleBlue: "/brand/2/puzzle-piece-blue.png.png",
  puzzleGreen: "/brand/2/puzzle-piece-green.png.png",
  puzzleRed: "/brand/2/puzzle-piece-red.png.png",
  puzzleYellow: "/brand/2/puzzle-piece-yellow.png.png",
  icon30Years: "/icons/icon-30-anos.png.png",
  iconSmallerGroups: "/icons/icon-turmas-menores.png.png",
  iconFamilyClose: "/icons/icon-família-perto.png.png",
  iconPersonalReading: "/icons/icon-leitura-personalizada.png.png",
  iconLightFlow: "/icons/icon-fluxo-leve.png.png",
  iconClearNextStep: "/icons/icon-proximo-passo-claro.png.png",
  iconWhatsapp: "/icons/icon-falar-hd-pelo-whatsapp.png.png",
  iconScheduleSite: "/icons/icon-agendar-visita-site.png.png",
};

const initialAnswers: Answers = {
  parentName: "",
  childName: "",
  childAge: "",
  values: [],
  formation: "",
  concerns: [],
  routine: [],
  moment: "",
  environment: "",
  expectation: "",
  leadName: "",
  leadPhone: "",
  leadEmail: "",
};

const steps: Step[] = [
  {
    id: "start",
    eyebrow: "Mapa Familiar Happy Day",
    title: "Descubra o ambiente escolar que combina com a sua família",
    description:
      "Uma experiência breve, sensível e visual para transformar dúvidas em clareza antes de escolher a próxima escola.",
    image: "/brand/apresentacao-criancas.jpg.jpeg",
    kind: "start",
  },
  {
    id: "parentName",
    eyebrow: "Identificação básica",
    title: "Vamos conhecer sua família com cuidado",
    description: "Poucas informações ajudam a personalizar a leitura e deixar o mapa mais próximo da rotina de vocês.",
    image: "/brand/criancas-1.jpg.jpeg",
    kind: "text",
    required: ["parentName", "childName", "childAge"],
  },
  {
    id: "values",
    eyebrow: "Valores da família",
    title: "O que precisa estar presente todos os dias?",
    description: "Selecione os valores que mais pesam na decisão escolar da sua família.",
    image: "/brand/criancas-2.jpg.jpeg",
    kind: "multi",
    field: "values",
    required: ["values"],
    maxSelections: 3,
    options: [
      { label: "Acolhimento", description: "Uma rotina em que a criança se sinta vista, segura e pertencente." },
      { label: "Valores humanos", description: "Formação que fortaleça respeito, empatia e convivência." },
      { label: "Atenção individual", description: "Turmas menores e olhar próximo para cada criança." },
      { label: "Comunicação com a família", description: "Diálogo claro e presença da escola no dia a dia dos pais." },
      { label: "Tradição e confiança", description: "História, consistência e reputação na comunidade escolar." },
    ],
  },
  {
    id: "formation",
    eyebrow: "Formação com valores",
    title: "Como a formação humana entra nessa escolha?",
    description: "A escola ideal também precisa conversar com o jeito como a família educa em casa.",
    image: "/brand/criancas-3.jpg.jpeg",
    kind: "single",
    field: "formation",
    required: ["formation"],
    options: [
      { label: "Essencial", description: "Quero que valores estejam presentes em toda a rotina escolar." },
      { label: "Importante", description: "Busco equilíbrio entre conteúdo, convivência e desenvolvimento humano." },
      { label: "Complementar", description: "Vejo como um apoio, mas priorizo outros critérios na decisão." },
    ],
  },
  {
    id: "concerns",
    eyebrow: "Preocupações dos pais",
    title: "O que mais te preocupa na escolha de uma escola para o seu filho?",
    description:
      "Nomear essas preocupações ajuda a transformar insegurança em critérios claros de cuidado, confiança e acompanhamento para a família.",
    image: "/brand/criancas-4.jpg.jpeg",
    kind: "multi",
    field: "concerns",
    required: ["concerns"],
    maxSelections: 4,
    options: [
      { label: "Adaptação", description: "Medo de a criança não se sentir confortável nos primeiros dias." },
      { label: "Segurança", description: "Ambiente físico, cuidado e acompanhamento próximo." },
      { label: "Aprendizagem", description: "Receio de lacunas, ritmo inadequado ou pouca estimulação." },
      { label: "Socialização", description: "Desejo de amizades saudáveis e boa convivência." },
      { label: "Comunicação", description: "Necessidade de saber como a criança está evoluindo." },
    ],
  },
  {
    id: "routine",
    eyebrow: "Rotina da família",
    title: "Como é a rotina da sua família hoje?",
    description:
      "Entender a rotina ajuda a identificar o tipo de escola que melhor se encaixa no dia a dia do seu filho.",
    image: "/brand/criancas-5.jpg.jpeg",
    kind: "multi",
    field: "routine",
    required: ["routine"],
    maxSelections: 2,
    options: [
      { label: "Rotina bem estruturada e organizada", description: "A família já tem horários e combinados bem definidos." },
      { label: "Rotina corrida durante a semana", description: "Os dias pedem praticidade, previsibilidade e apoio confiável." },
      { label: "Precisamos de mais apoio na rotina da criança", description: "A escola precisa ajudar a sustentar bons hábitos e segurança." },
      { label: "Buscamos mais equilíbrio entre escola e família", description: "O desejo é uma parceria que deixe o cotidiano mais leve." },
      { label: "A rotina ainda está sendo ajustada", description: "A família vive uma fase de adaptação e precisa de acolhimento." },
    ],
  },
  {
    id: "moment",
    eyebrow: "Momento da criança",
    title: "Qual fase seu filho vive agora?",
    description: "Cada fase pede um tipo de presença, estímulo e acolhimento.",
    image: "/brand/criancas-7.jpg.jpeg",
    kind: "single",
    field: "moment",
    required: ["moment"],
    options: [
      { label: "Primeira escola", description: "A família busca uma entrada delicada e muito acolhedora." },
      { label: "Transição", description: "A criança vem de outra escola ou de uma experiência que merece cuidado." },
      { label: "Consolidação", description: "A criança já tem rotina escolar e precisa crescer com consistência." },
    ],
  },
  {
    id: "environment",
    eyebrow: "Ambiente escolar ideal",
    title: "Que clima escolar faria sua família respirar melhor?",
    description: "Imagine o ambiente que você gostaria que seu filho encontrasse todos os dias.",
    image: "/brand/criancas-8.jpg.jpeg",
    kind: "single",
    field: "environment",
    required: ["environment"],
    options: [
      { label: "Familiar e próximo", description: "Uma escola em que todos conhecem a criança pelo nome." },
      { label: "Organizado e seguro", description: "Rotina clara, cuidado constante e confiança para os pais." },
      { label: "Estimulante e afetivo", description: "Aprendizagem ativa com leveza, vínculo e curiosidade." },
    ],
  },
  {
    id: "expectation",
    eyebrow: "Expectativa emocional",
    title: "O que você espera sentir depois da escolha?",
    description: "A decisão escolar também é emocional. Ela precisa trazer paz para a família.",
    image: "/brand/criancas-9.jpg.jpeg",
    kind: "single",
    field: "expectation",
    required: ["expectation"],
    options: [
      { label: "Tranquilidade", description: "Sentir que meu filho está seguro, feliz e bem acompanhado." },
      { label: "Parceria", description: "Ter uma escola que converse comigo e caminhe junto." },
      { label: "Confiança no futuro", description: "Perceber uma base sólida para os próximos anos." },
    ],
  },
  {
    id: "processing",
    eyebrow: "Análise em andamento",
    title: "Estamos encaixando as peças do seu mapa",
    description:
      "Cruzando valores, rotina, expectativas e momento da criança para criar uma leitura clara para sua família.",
    image: "/brand/criancas-10.jpg.jpeg",
    kind: "processing",
  },
  {
    id: "preview",
    eyebrow: "Prévia do resultado",
    title: "Seu perfil aponta para acolhimento com estrutura",
    description: "Antes do mapa completo, veja os sinais mais fortes que apareceram nas suas respostas.",
    image: "/brand/criancas-11.jpg.jpeg",
    kind: "preview",
  },
  {
    id: "leadName",
    eyebrow: "Receber mapa completo",
    title: "Receba sua análise completa e personalizada",
    description:
      "Deixe seus dados para receber uma leitura consultiva do perfil da sua família e os próximos passos mais adequados para conhecer o Happy Day com tranquilidade.",
    image: "/brand/criancas-12.jpg.jpeg",
    kind: "lead",
    required: ["leadName", "leadPhone", "leadEmail"],
  },
  {
    id: "dashboard",
    eyebrow: "Dashboard final",
    title: "Mapa Familiar de Escolha Escolar",
    description: "Uma síntese personalizada para apoiar sua decisão com clareza, acolhimento e confiança.",
    image: "/brand/criancas-13.jpg.jpeg",
    kind: "dashboard",
  },
  {
    id: "cta",
    eyebrow: "Próximo passo",
    title: "Conheça o Happy Day de perto",
    description:
      "Mais de 30 anos de tradição, turmas menores, atenção personalizada e uma rotina acolhedora para a criança e a família.",
    image: "/brand/criancas-14.jpg.jpeg",
    kind: "cta",
  },
];

const journeySteps = steps.filter((step) => !["start", "processing", "preview", "dashboard", "cta"].includes(step.id));

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [touched, setTouched] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);

  const step = steps[currentStep];
  const progress = Math.round((currentStep / (steps.length - 1)) * 100);
  const canGoBack = currentStep > 0;
  const isProcessingLocked = step.kind === "processing" && processingProgress < 100;
  const isFinalStep = step.kind === "cta";
  const submitLabel =
    step.kind === "start"
      ? "Começar análise"
      : currentStep === steps.length - 2
        ? "Finalizar"
        : isProcessingLocked
          ? "Aguarde a análise"
          : "Continuar";

  useEffect(() => {
    if (step.kind !== "processing") {
      return;
    }

    const duration = 2600;
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const nextProgress = Math.min(100, Math.round((elapsed / duration) * 100));
      setProcessingProgress(nextProgress);

      if (nextProgress >= 100) {
        window.clearInterval(timer);
      }
    }, 40);

    return () => window.clearInterval(timer);
  }, [step.kind]);

  const missingFields = useMemo(() => {
    if (!step.required) return [];

    return step.required.filter((field) => {
      const value = answers[field];
      if (field === "leadPhone" && typeof value === "string") {
        return value.replace(/\D/g, "").length < 10;
      }

      return Array.isArray(value) ? value.length === 0 : !value.trim();
    });
  }, [answers, step]);

  const isInvalid = missingFields.length > 0;

  function updateAnswer<T extends keyof Answers>(field: T, value: Answers[T]) {
    setAnswers((current) => ({ ...current, [field]: value }));
  }

  function toggleMulti(field: keyof Answers, value: string, maxSelections = 3) {
    setAnswers((current) => {
      const selected = current[field];
      if (!Array.isArray(selected)) return current;

      const alreadySelected = selected.includes(value);
      const next = alreadySelected
        ? selected.filter((item) => item !== value)
        : selected.length >= maxSelections
          ? [...selected.slice(1), value]
          : [...selected, value];

      return { ...current, [field]: next };
    });
  }

  function goNext() {
    setTouched(true);
    if (isInvalid || isProcessingLocked) return;

    if (currentStep < steps.length - 1) {
      const nextStep = steps[currentStep + 1];
      if (nextStep.kind === "processing") {
        setProcessingProgress(0);
      }
      setCurrentStep((index) => index + 1);
      setTouched(false);
    }
  }

  function goBack() {
    if (canGoBack) {
      const previousStep = steps[currentStep - 1];
      if (previousStep.kind === "processing") {
        setProcessingProgress(0);
      }
      setCurrentStep((index) => index - 1);
      setTouched(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    goNext();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#041120] text-[#f8f1df]">
      <BackgroundAtmosphere />

      <section className="app-shell relative z-10 mx-auto flex min-h-screen w-full max-w-[1480px] flex-col px-3 py-3 sm:px-5 sm:py-5 lg:px-7">
        <Header progress={progress} currentStep={currentStep} />

        <div className="grid min-w-0 flex-1 items-start gap-4 py-4 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 lg:py-6">
          <VisualPanel step={step} progress={progress} answers={answers} />

          <form
            onSubmit={handleSubmit}
            className="premium-frame relative flex min-h-[560px] min-w-0 max-w-full flex-col overflow-hidden rounded-[1.65rem] border border-[#f5b73b]/62 bg-[#06182a]/90 p-4 shadow-[0_0_0_1px_rgba(255,224,149,0.08)_inset,0_34px_120px_rgba(0,0,0,0.42),0_0_46px_rgba(245,183,59,0.12)] backdrop-blur-xl sm:min-h-[620px] sm:p-6 lg:min-h-[660px] lg:p-9"
          >
            <PuzzleDecorations variant={step.kind === "start" ? "default" : "none"} />

            <div key={`${step.id}-head`} className="relative z-10 mb-6 animate-step-in">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-1 w-11 rounded-full bg-[#f5b73b] shadow-[0_0_18px_rgba(245,183,59,0.72)]" />
                <p className="text-[0.68rem] font-black uppercase tracking-[0.24em] text-[#f5b73b] sm:text-xs">
                  {step.eyebrow}
                </p>
              </div>
              <h1 className="max-w-3xl break-words pr-12 font-serif text-[1.85rem] font-semibold leading-[1.04] text-[#fff8eb] [overflow-wrap:anywhere] sm:pr-0 sm:text-5xl sm:leading-[0.98] lg:text-[4.15rem]">
                <TitleWithAccent text={step.title} />
              </h1>
              <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-[#e8dfca]/86 sm:text-lg">{step.description}</p>
            </div>

            <div key={step.id} className="relative z-10 flex-1 animate-step-in">
              <StepContent
                step={step}
                answers={answers}
                updateAnswer={updateAnswer}
                toggleMulti={toggleMulti}
                missingFields={touched ? missingFields : []}
                processingProgress={processingProgress}
              />
            </div>

            {touched && isInvalid ? (
              <div className="relative z-10 mt-5 rounded-2xl border border-[#ed3237]/45 bg-[#36151b]/82 px-4 py-3 text-sm font-bold text-[#ffd9d7] shadow-[0_16px_36px_rgba(237,50,55,0.12)]">
                Preencha os campos obrigatórios para continuar.
              </div>
            ) : null}

            {!isFinalStep ? (
              <div className="relative z-30 mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between sm:pr-28">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={!canGoBack}
                  className="group min-h-14 rounded-2xl border border-[#c98f2f]/38 bg-[#071929]/76 px-6 text-base font-black text-[#f8ead0] shadow-[0_14px_28px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-[#f5b73b]/70 hover:bg-[#0d2438] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0"
                >
                  Voltar
                </button>

                <button
                  type="submit"
                  disabled={isProcessingLocked}
                  className="min-h-14 rounded-2xl border border-[#ffe095]/75 bg-[linear-gradient(135deg,#ffe184_0%,#f5b73b_36%,#b86c14_100%)] px-8 text-base font-black text-[#201403] shadow-[0_0_0_1px_rgba(255,255,255,0.2)_inset,0_18px_44px_rgba(245,183,59,0.33)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.32)_inset,0_24px_54px_rgba(245,183,59,0.42)] focus:outline-none focus:ring-4 focus:ring-[#f5b73b]/24 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0"
                >
                  {submitLabel}
                </button>
              </div>
            ) : null}
          </form>
        </div>

        <footer className="relative z-10 pb-3 text-center font-serif text-sm text-[#f8ead0]/72 sm:text-base">
          Educação infantil de alto padrão • Acolhimento, presença e desenvolvimento integral
        </footer>
      </section>
    </main>
  );
}

function Header({ progress, currentStep }: { progress: number; currentStep: number }) {
  const activeStep = currentStep + 1;

  return (
    <header className="premium-frame relative z-20 w-full max-w-full overflow-hidden rounded-[1.55rem] border border-[#f5b73b]/58 bg-[#061827]/84 px-4 py-4 shadow-[0_0_0_1px_rgba(255,224,149,0.08)_inset,0_24px_88px_rgba(0,0,0,0.38),0_0_34px_rgba(245,183,59,0.1)] backdrop-blur-xl sm:px-6 sm:py-5">
      <div className="pointer-events-none absolute right-8 top-5 hidden opacity-25 lg:block">
        <Image src={brandAssets.puzzleBlue} alt="" width={154} height={154} className="rotate-[-18deg] object-contain" />
      </div>

      <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 items-center gap-4 sm:gap-5">
          <div className="relative h-16 w-44 shrink-0 overflow-hidden sm:h-[82px] sm:w-[292px]">
            <Image
              src={brandAssets.logo}
              alt="Colégio Happy Day"
              fill
              sizes="(min-width: 640px) 292px, 176px"
              className="object-contain object-left"
              priority
            />
          </div>

          <div className="hidden min-w-0 border-l border-[#d79b3b]/72 pl-5 sm:block">
            <p className="font-serif text-xl font-semibold text-[#fff5df]">Mapa Familiar</p>
            <p className="mt-1 text-sm font-medium text-[#f4e4c4]/86">Escolha escolar com clareza e acolhimento</p>
          </div>
        </div>

        <ProgressBadge progress={progress} />
      </div>

      <div className="relative z-10 mt-5">
        <div className="flex items-center gap-0.5 sm:gap-1.5">
          {steps.map((item, index) => {
            const number = index + 1;
            const isActive = index === currentStep;
            const isDone = index < currentStep;

            return (
              <div key={item.id} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                <div className="flex w-full items-center">
                  <span
                    className={`h-1 flex-1 rounded-full transition duration-500 ${
                      isDone ? "bg-[#f5b73b] shadow-[0_0_14px_rgba(245,183,59,0.62)]" : "bg-[#f5ead2]/24"
                    }`}
                  />
                  <span
                    className={`h-3 w-3 shrink-0 rounded-full border transition duration-500 ${
                      isActive
                        ? "border-[#f7d470] bg-[#f5b73b] shadow-[0_0_18px_rgba(245,183,59,0.78)]"
                        : isDone
                          ? "border-[#f5b73b] bg-[#f5b73b]"
                          : "border-[#f8ead0]/42 bg-[#071929]"
                    }`}
                  />
                </div>
                <span className={`hidden text-xs font-semibold sm:block ${isActive ? "text-[#f5b73b]" : "text-[#f8ead0]/52"}`}>
                  {String(number).padStart(2, "0")}
                </span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs font-semibold text-[#f8ead0]/76">
          Bloco {activeStep} de {steps.length}
        </p>
      </div>
    </header>
  );
}

function ProgressBadge({ progress }: { progress: number }) {
  return (
    <div className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-[#d39b3f]/66 bg-[#071929]/82 px-3 py-3 shadow-[0_18px_42px_rgba(0,0,0,0.22)] sm:w-auto sm:min-w-[186px] sm:px-4">
      <div className="flex min-w-0 items-center justify-between gap-3 sm:justify-end sm:gap-4">
        <div
          className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full sm:h-14 sm:w-14"
          style={{ background: `conic-gradient(#f5b73b ${progress}%, rgba(248,234,208,0.16) 0)` }}
        >
          <div className="h-9 w-9 rounded-full bg-[#071929] sm:h-10 sm:w-10" />
        </div>
        <div className="min-w-0 text-right">
          <p className="font-serif text-2xl font-semibold leading-none text-[#f5b73b] sm:text-3xl">{progress}%</p>
          <p className="mt-1 text-[0.58rem] font-black uppercase tracking-[0.12em] text-[#fff5df] sm:text-[0.65rem] sm:tracking-[0.15em]">concluído</p>
        </div>
      </div>
    </div>
  );
}

function VisualPanel({ step, progress, answers }: { step: Step; progress: number; answers: Answers }) {
  return (
    <aside className="premium-frame relative min-h-[520px] min-w-0 max-w-full overflow-hidden rounded-[1.65rem] border border-[#f5b73b]/66 bg-[#061827]/78 shadow-[0_0_0_1px_rgba(255,224,149,0.08)_inset,0_34px_110px_rgba(0,0,0,0.38),0_0_40px_rgba(245,183,59,0.12)] sm:min-h-[560px] lg:min-h-[660px]">
      <Image
        src={step.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="object-cover"
        priority={step.kind === "start"}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,32,0.08)_0%,rgba(4,17,32,0.34)_36%,rgba(4,17,32,0.94)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_12%,rgba(245,183,59,0.18),transparent_32%),linear-gradient(90deg,rgba(4,17,32,0.2),rgba(4,17,32,0.68))]" />

      <Image
        src={brandAssets.puzzleBlue}
        alt=""
        width={110}
        height={110}
        className="absolute right-3 top-3 z-10 w-20 rotate-[18deg] drop-shadow-[0_12px_22px_rgba(0,0,0,0.55)] sm:w-28"
      />
      <Image
        src={brandAssets.puzzleRed}
        alt=""
        width={116}
        height={116}
        className="absolute bottom-2 left-3 z-30 w-20 rotate-[-17deg] opacity-100 drop-shadow-[0_16px_24px_rgba(0,0,0,0.58)] sm:bottom-3 sm:left-4 sm:w-24"
      />

      <div className="absolute inset-x-0 bottom-4 z-40 p-5 text-white sm:bottom-5 sm:p-7 lg:p-8">
        <div className="mb-4 inline-flex items-center gap-3 rounded-2xl border border-[#f5b73b]/48 bg-[#071929]/58 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#fff2d6] backdrop-blur-md">
          <span className="h-5 w-5 rounded-full border border-[#f5b73b]/70 text-center leading-4 text-[#f5b73b]">+</span>
          Happy Day
        </div>
        <h2 className="max-w-xl break-words font-serif text-3xl font-semibold leading-[1.08] text-[#fff8eb] sm:text-4xl lg:text-[2.65rem]">
          {answers.childName
            ? `${answers.childName} merece uma rotina com presença, segurança e alegria.`
            : "As melhores escolhas acontecem quando cuidado e clareza se encaixam."}
        </h2>
        <p className="mt-3 max-w-lg break-words text-sm leading-6 text-[#f7ecd5]/86 sm:text-base">
          Um mapa em etapas para aproximar valores da família, momento da criança e ambiente escolar ideal.
        </p>

        <div className="mt-5 grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2 sm:gap-3">
          {[
            { icon: brandAssets.icon30Years, strong: "30+ anos", light: "de tradição" },
            { icon: brandAssets.iconSmallerGroups, strong: "Turmas", light: "menores" },
            { icon: brandAssets.iconFamilyClose, strong: "Família", light: "perto" },
          ].map((benefit) => (
            <div
              key={benefit.strong}
              className="flex min-h-[102px] min-w-0 flex-col items-center justify-center rounded-2xl border border-[#f5b73b]/42 bg-[#061827]/66 px-2 py-3 text-center text-[0.72rem] font-bold leading-tight text-[#fff8eb] shadow-[0_14px_32px_rgba(0,0,0,0.22)] backdrop-blur-md sm:min-h-[116px] sm:px-3 sm:text-sm"
            >
              <Image src={benefit.icon} alt="" width={44} height={44} className="mb-2 h-9 w-9 object-contain sm:h-11 sm:w-11" />
              <span className="block font-black text-[#f5b73b]">{benefit.strong}</span>
              <span className="mt-0.5 block text-[#f7ecd5]/82">{benefit.light}</span>
            </div>
          ))}
        </div>

        <div className="relative z-50 ml-14 mt-5 rounded-2xl border border-[#f5b73b]/34 bg-[#061827]/72 p-4 shadow-[0_18px_36px_rgba(0,0,0,0.24)] backdrop-blur-md sm:ml-16">
          <div className="flex items-center justify-between gap-4 text-sm font-bold text-[#fff5df]">
            <span>Análise familiar</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#f8ead0]/18">
            <div className="gold-progress h-full rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </aside>
  );
}

function StepContent({
  step,
  answers,
  updateAnswer,
  toggleMulti,
  missingFields,
  processingProgress,
}: {
  step: Step;
  answers: Answers;
  updateAnswer: <T extends keyof Answers>(field: T, value: Answers[T]) => void;
  toggleMulti: (field: keyof Answers, value: string, maxSelections?: number) => void;
  missingFields: (keyof Answers)[];
  processingProgress: number;
}) {
  if (step.kind === "start") {
    return (
      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <InfoTile title="Leitura personalizada" text="As respostas revelam prioridades reais da família." accent="yellow" icon={brandAssets.iconPersonalReading} />
          <InfoTile title="Fluxo leve" text="Uma etapa por vez, com perguntas claras e acolhedoras." accent="blue" icon={brandAssets.iconLightFlow} />
          <InfoTile title="Próximo passo claro" text="No final, um painel orienta contato e visita." accent="green" icon={brandAssets.iconClearNextStep} />
        </div>
        <div className="rounded-[1.5rem] border border-[#f5b73b]/28 bg-[#071929]/58 p-4 shadow-[0_18px_42px_rgba(0,0,0,0.18)] backdrop-blur">
          <div className="grid gap-3 sm:grid-cols-4">
            {journeySteps.slice(0, 4).map((item, index) => (
              <div key={item.id} className="rounded-2xl border border-[#f8ead0]/13 bg-[#f8ead0]/7 px-4 py-3 text-sm font-black text-[#f8ead0]">
                <span className="mr-2 text-[#f5b73b]">{String(index + 1).padStart(2, "0")}</span>
                {item.eyebrow}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step.kind === "text") {
    return (
      <div className="grid gap-4">
        <TextInput label="Nome do responsável" value={answers.parentName} error={missingFields.includes("parentName")} onChange={(value) => updateAnswer("parentName", value)} />
        <TextInput label="Nome da criança" value={answers.childName} error={missingFields.includes("childName")} onChange={(value) => updateAnswer("childName", value)} />
        <TextInput label="Idade da criança" value={answers.childAge} error={missingFields.includes("childAge")} onChange={(value) => updateAnswer("childAge", value)} />
      </div>
    );
  }

  if ((step.kind === "single" || step.kind === "multi") && step.field && step.options) {
    const selected = answers[step.field];
    return (
      <div className="grid gap-3">
        <ChoiceInstruction step={step} />
        {step.options.map((option) => {
          const isSelected = Array.isArray(selected) ? selected.includes(option.label) : selected === option.label;
          return (
            <button
              key={option.label}
              type="button"
              onClick={() =>
                step.kind === "multi"
                  ? toggleMulti(step.field as keyof Answers, option.label, step.maxSelections)
                  : updateAnswer(step.field as keyof Answers, option.label)
              }
              className={`group relative overflow-hidden rounded-[1.2rem] border p-4 text-left transition duration-300 sm:p-5 ${
                isSelected
                  ? "border-[#f5b73b]/90 bg-[#f5b73b]/12 shadow-[0_0_0_1px_rgba(245,183,59,0.26)_inset,0_18px_42px_rgba(245,183,59,0.12)]"
                  : "border-[#f8ead0]/16 bg-[#071929]/58 hover:-translate-y-0.5 hover:border-[#f5b73b]/54 hover:bg-[#0a2034] hover:shadow-[0_16px_36px_rgba(0,0,0,0.18)]"
              }`}
            >
              <div className="absolute inset-y-5 left-0 w-1 rounded-r-full bg-[#f5b73b]/0 transition duration-300 group-hover:bg-[#f5b73b]/80" />
              <div className="relative flex items-start gap-3">
                <span
                  className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition duration-300 ${
                    isSelected ? "scale-105 border-[#ffe095] bg-[#f5b73b]" : "border-[#f8ead0]/34 bg-[#061827] group-hover:border-[#f5b73b]/70"
                  }`}
                >
                  {isSelected ? <span className="h-2.5 w-2.5 rounded bg-[#1d1405]" /> : null}
                </span>
                <span className="pr-3">
                  <span className="block text-base font-black text-[#fff8eb]">{option.label}</span>
                  <span className="mt-1 block text-sm font-medium leading-6 text-[#e8dfca]/78">{option.description}</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  if (step.kind === "processing") {
    return (
      <div className="relative overflow-hidden rounded-[1.55rem] border border-[#f5b73b]/32 bg-[#071929]/72 p-5 shadow-[0_22px_54px_rgba(0,0,0,0.22)] sm:p-6">
        <div className="relative rounded-2xl border border-[#f8ead0]/16 bg-[#061827]/66 p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f5b73b]">Processamento</p>
            <p className="text-sm font-black text-[#fff8eb]">{processingProgress}%</p>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[#f8ead0]/16 shadow-inner">
            <div className="gold-progress h-full rounded-full transition-all duration-100 ease-linear" style={{ width: `${processingProgress}%` }} />
          </div>
        </div>
        <div className="relative mt-7 grid gap-3">
          <StatusLine text="Analisando o perfil da sua família..." active={processingProgress >= 10} />
          <StatusLine text="Organizando suas respostas..." active={processingProgress >= 38} />
          <StatusLine text="Montando seu Mapa Familiar..." active={processingProgress >= 72} />
        </div>
      </div>
    );
  }

  if (step.kind === "preview") {
    const highlights = [
      answers.values[0] || "Acolhimento",
      answers.concerns[0] || "Segurança",
      answers.expectation || "Tranquilidade",
    ];

    return (
      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((highlight, index) => (
            <InfoTile key={highlight} title={`Sinal ${index + 1}`} text={highlight} accent={index === 0 ? "yellow" : index === 1 ? "blue" : "green"} />
          ))}
        </div>
        <div className="rounded-[1.55rem] border border-[#f5b73b]/36 bg-[#f5b73b]/10 p-5 shadow-[0_18px_42px_rgba(0,0,0,0.18)]">
          <p className="text-base font-medium leading-7 text-[#f4e4c4]/88">
            O mapa mostra que sua família valoriza uma escola com presença próxima, rotina segura e formação humana. Esse perfil combina com ambientes menores, comunicação constante e vínculo real entre equipe, criança e responsáveis.
          </p>
        </div>
      </div>
    );
  }

  if (step.kind === "lead") {
    return (
      <div className="grid gap-4">
        <TextInput label="Nome completo" value={answers.leadName} error={missingFields.includes("leadName")} onChange={(value) => updateAnswer("leadName", value)} />
        <TextInput
          label="WhatsApp"
          value={answers.leadPhone}
          error={missingFields.includes("leadPhone")}
          inputMode="tel"
          maxLength={15}
          placeholder="(00) 00000-0000"
          onChange={(value) => updateAnswer("leadPhone", formatPhone(value))}
        />
        <TextInput label="E-mail" type="email" value={answers.leadEmail} error={missingFields.includes("leadEmail")} onChange={(value) => updateAnswer("leadEmail", value)} />
      </div>
    );
  }

  if (step.kind === "dashboard") {
    return <Dashboard answers={answers} />;
  }

  return (
    <div className="grid gap-4">
      <div className="relative overflow-hidden rounded-[1.55rem] border border-[#f5b73b]/34 bg-[#071929]/68 p-5 shadow-[0_18px_44px_rgba(0,0,0,0.18)] sm:p-6">
        <div className="gold-progress mb-5 h-1.5 w-32 rounded-full" />
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#f5b73b]">Próximo passo recomendado</p>
        <p className="mt-3 text-base font-medium leading-7 text-[#f4e4c4]/86">
          Para a família de {answers.childName || "sua criança"}, o Happy Day se destaca por unir acolhimento, atenção personalizada, formação com valores e proximidade com os pais. Uma conversa consultiva ajuda a transformar o mapa em uma decisão mais segura.
        </p>
      </div>
      <a
        href="https://wa.me/551144611826?text=Ol%C3%A1%2C%20quero%20conhecer%20o%20Col%C3%A9gio%20Happy%20Day"
        target="_blank"
        rel="noreferrer"
        className="flex min-h-16 items-center justify-center gap-3 rounded-2xl border border-[#ffe095]/75 bg-[linear-gradient(135deg,#ffe184_0%,#f5b73b_42%,#b86c14_100%)] px-6 text-center text-base font-black text-[#211403] shadow-[0_18px_44px_rgba(245,183,59,0.28)] transition duration-300 hover:-translate-y-0.5"
      >
        <Image src={brandAssets.iconWhatsapp} alt="" width={34} height={34} className="h-8 w-8 shrink-0 object-contain" />
        Falar com a Happy Day no WhatsApp
      </a>
      <a
        href="https://landing-happy-day.vercel.app/"
        target="_blank"
        rel="noreferrer"
        className="flex min-h-16 items-center justify-center gap-3 rounded-2xl border border-[#f5b73b]/38 bg-[#071929]/72 px-6 text-center text-base font-black text-[#fff5df] shadow-[0_14px_32px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-[#f5b73b]/70 hover:bg-[#0d2438]"
      >
        <Image src={brandAssets.iconScheduleSite} alt="" width={34} height={34} className="h-8 w-8 shrink-0 object-contain" />
        Agendar visita pelo site
      </a>
    </div>
  );
}

function Dashboard({ answers }: { answers: Answers }) {
  const values = answers.values.length ? answers.values : ["Acolhimento", "Atenção individual", "Comunicação com a família"];
  const concerns = answers.concerns.length ? answers.concerns : ["Segurança"];
  const routine = answers.routine.length ? answers.routine : ["Rotina familiar em construção"];
  const child = answers.childName || "sua criança";
  const parent = answers.parentName || "Sua família";

  const cards = [
    { label: "Principal valor identificado", value: values[0], detail: "O eixo emocional que mais orienta a escolha escolar.", accent: "yellow" },
    { label: "Perfil da família", value: answers.expectation || "Busca por tranquilidade", detail: "A decisão pede confiança, proximidade e uma rotina previsível.", accent: "blue" },
    { label: "Ambiente escolar ideal", value: answers.environment || "Familiar e próximo", detail: "Clima recomendado para sustentar pertencimento e segurança.", accent: "green" },
    { label: "Ponto de atenção", value: concerns[0], detail: "Tema para aprofundar em uma conversa consultiva com a escola.", accent: "red" },
  ];

  return (
    <div className="grid gap-4">
      <div className="relative overflow-hidden rounded-[1.55rem] border border-[#f5b73b]/36 bg-[#071929]/74 p-5 text-white shadow-[0_24px_58px_rgba(0,0,0,0.28)] sm:p-6">
        <Image src="/brand/criancas-15.jpg.jpeg" alt="" fill sizes="(min-width: 640px) 680px, 100vw" className="object-cover opacity-18" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(4,17,32,0.96),rgba(6,24,42,0.92),rgba(184,108,20,0.28))]" />
        <div className="relative">
          <div className="gold-progress mb-5 h-1.5 w-40 rounded-full" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f5b73b]">Mapa Familiar de Escolha Escolar</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#fff8eb] sm:text-4xl">
                Escola acolhedora, estruturada e próxima da família
              </h3>
            </div>
            <div className="rounded-2xl border border-[#f5b73b]/36 bg-[#061827]/58 px-4 py-3 text-left backdrop-blur sm:text-right">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f8ead0]/62">perfil</p>
              <p className="mt-1 text-sm font-black text-[#fff8eb]">Alta aderência</p>
            </div>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#f7ecd5]/86 sm:text-base">
            {parent} demonstra buscar uma escola que una segurança, vínculo afetivo e acompanhamento individual para {child}. A decisão pede um ambiente que seja afetuoso sem perder organização.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {values.slice(0, 3).map((value) => (
              <span key={value} className="rounded-2xl border border-[#f5b73b]/26 bg-[#f8ead0]/9 px-4 py-3 text-sm font-black text-[#fff8eb] backdrop-blur">
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((card) => (
          <ResultCard key={card.label} {...card} />
        ))}
      </div>

      <div className="rounded-[1.55rem] border border-[#f5b73b]/30 bg-[#071929]/64 p-5 shadow-[0_18px_44px_rgba(0,0,0,0.18)]">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f5b73b]">Ambiente escolar ideal</p>
            <h4 className="mt-3 font-serif text-2xl font-semibold leading-tight text-[#fff8eb]">{answers.environment || "Familiar e próximo"}</h4>
          </div>
          <p className="text-base font-medium leading-7 text-[#f4e4c4]/84">
            Para este perfil, o ambiente ideal deve combinar rotina previsível, vínculo com adultos de referência e comunicação próxima. A escola precisa transmitir confiança tanto na chegada da criança quanto no acompanhamento diário da família.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-[1.55rem] border border-[#f5b73b]/26 bg-[#071929]/58 p-5 shadow-[0_16px_38px_rgba(0,0,0,0.16)]">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f5b73b]">Perfil da família</p>
          <p className="mt-3 text-base font-medium leading-7 text-[#f4e4c4]/84">
            O mapa indica uma família que procura segurança emocional, rotina próxima e sinais claros de cuidado. A escola ideal precisa mostrar presença adulta, comunicação transparente e um cotidiano em que {child} seja percebido de perto.
          </p>
          <p className="mt-4 rounded-2xl border border-[#f8ead0]/12 bg-[#f8ead0]/8 px-4 py-3 text-sm font-bold leading-6 text-[#fff8eb]">
            Rotina observada: {routine[0]}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[1.55rem] border border-[#f5b73b]/34 bg-[#f5b73b]/9 p-5 shadow-[0_16px_38px_rgba(0,0,0,0.16)]">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f5b73b]">Como a Happy Day se conecta</p>
          <div className="relative mt-4 grid gap-3">
            {[
              "Turmas menores favorecem atenção personalizada.",
              "Ambiente acolhedor ajuda na adaptação e na confiança.",
              "Formação com valores aproxima escola e família.",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-[#f8ead0]/12 bg-[#061827]/56 px-4 py-3 text-sm font-bold leading-6 text-[#f4e4c4]/86">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f5b73b] shadow-[0_0_12px_rgba(245,183,59,0.65)]" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChoiceInstruction({ step }: { step: Step }) {
  if (step.kind === "multi") {
    const limit = step.maxSelections || 3;
    return (
      <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl border border-[#f5b73b]/30 bg-[#f5b73b]/10 px-4 py-3 text-sm font-black text-[#fff3d8]">
        <span>Escolha até {limit} opções</span>
        <span className="hidden text-xs uppercase tracking-[0.16em] text-[#f5b73b] sm:inline">seleção múltipla</span>
      </div>
    );
  }

  if (step.kind === "single") {
    return (
      <div className="mt-2 rounded-2xl border border-[#f5b73b]/28 bg-[#071929]/58 px-4 py-3 text-sm font-black text-[#f5b73b]">
        Escolha uma opção
      </div>
    );
  }

  return null;
}

function ResultCard({ label, value, detail, accent }: { label: string; value: string; detail: string; accent: string }) {
  const accentClass =
    accent === "blue" ? "bg-[#0098da]" : accent === "green" ? "bg-[#a8cf45]" : accent === "red" ? "bg-[#ed3237]" : "bg-[#f5b73b]";

  return (
    <div className="group relative overflow-hidden rounded-[1.35rem] border border-[#f5b73b]/24 bg-[#071929]/62 p-5 shadow-[0_16px_38px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-[#f5b73b]/46 hover:shadow-[0_22px_48px_rgba(0,0,0,0.24)]">
      <div className="absolute inset-y-0 right-0 w-16 border-l border-[#f8ead0]/8 bg-[#f8ead0]/5" />
      <div className={`h-1.5 w-14 rounded-full ${accentClass} opacity-95`} />
      <p className="mt-5 text-xs font-black uppercase tracking-[0.14em] text-[#f8ead0]/58">{label}</p>
      <p className="mt-2 text-xl font-black text-[#fff8eb]">{value}</p>
      <p className="mt-2 text-sm font-medium leading-6 text-[#e8dfca]/74">{detail}</p>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  error,
  type = "text",
  inputMode,
  maxLength,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  type?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-[#fff4dc]">{label}</span>
      <input
        type={type}
        value={value}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`min-h-14 w-full rounded-2xl border bg-[#071929]/74 px-4 text-base font-semibold text-[#fff8eb] shadow-[0_14px_30px_rgba(0,0,0,0.18)] outline-none transition duration-300 placeholder:text-[#e8dfca]/38 focus:-translate-y-0.5 focus:border-[#f5b73b] focus:ring-4 focus:ring-[#f5b73b]/18 ${
          error ? "border-[#ed3237]/72 bg-[#36151b]/82" : "border-[#f8ead0]/18"
        }`}
      />
      {error ? <span className="mt-2 block text-sm font-bold text-[#ffd9d7]">Campo obrigatório.</span> : null}
    </label>
  );
}

function InfoTile({
  title,
  text,
  accent = "yellow",
  icon,
}: {
  title: string;
  text: ReactNode;
  accent?: "yellow" | "blue" | "green";
  icon?: string;
}) {
  const accentClass = accent === "blue" ? "bg-[#0098da]" : accent === "green" ? "bg-[#a8cf45]" : "bg-[#f5b73b]";

  return (
    <div className="relative min-h-[188px] overflow-hidden rounded-[1.35rem] border border-[#f5b73b]/30 bg-[#071929]/62 p-5 shadow-[0_16px_42px_rgba(0,0,0,0.2)]">
      {icon ? <Image src={icon} alt="" width={54} height={54} className="mb-3 h-12 w-12 object-contain" /> : null}
      <div className={`mb-4 h-1.5 w-12 rounded-full ${accentClass} opacity-95`} />
      <p className="font-serif text-xl font-semibold leading-tight text-[#fff8eb]">{title}</p>
      <p className="mt-2 text-sm font-medium leading-6 text-[#e8dfca]/76">{text}</p>
    </div>
  );
}

function StatusLine({ text, active = true }: { text: string; active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-bold shadow-[0_12px_24px_rgba(0,0,0,0.12)] transition duration-500 ${
        active ? "border-[#f5b73b]/36 bg-[#f5b73b]/10 text-[#fff8eb]" : "border-[#f8ead0]/14 bg-[#061827]/58 text-[#f4e4c4]/58"
      }`}
    >
      <span className={`h-2.5 w-2.5 rounded-full transition duration-500 ${active ? "bg-[#f5b73b] shadow-[0_0_12px_rgba(245,183,59,0.7)]" : "bg-[#f8ead0]/28"}`} />
      {text}
    </div>
  );
}

function PuzzleDecorations({ variant = "default" }: { variant?: "default" | "clean" | "none" }) {
  if (variant === "none") {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <Image
        src={brandAssets.puzzleYellow}
        alt=""
        width={122}
        height={122}
        className="absolute right-5 top-5 w-16 rotate-[18deg] opacity-100 drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)] sm:right-8 sm:top-8 sm:w-24"
      />
      {variant === "default" ? (
        <Image
          src={brandAssets.puzzleGreen}
          alt=""
          width={104}
          height={104}
          className="absolute bottom-6 right-5 hidden w-20 rotate-[-14deg] opacity-100 drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)] sm:block sm:w-24"
        />
      ) : null}
    </div>
  );
}

function TitleWithAccent({ text }: { text: string }) {
  const terms = ["que combina", "família", "Mapa Familiar", "Happy Day", "acolhimento", "estrutura"];
  const term = terms.find((item) => text.includes(item));

  if (!term) return <>{text}</>;

  const [before, after] = text.split(term);
  return (
    <>
      {before}
      <span className="text-[#f5b73b]">{term}</span>
      {after}
    </>
  );
}

function BackgroundAtmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Image src={brandAssets.background} alt="" fill sizes="100vw" className="object-cover" priority />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(13,48,77,0.18),rgba(4,17,32,0.66)_62%,rgba(2,8,15,0.9)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#02080f]/36 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#02080f]/48 to-transparent" />
    </div>
  );
}

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  const area = digits.slice(0, 2);
  const first = digits.slice(2, 7);
  const second = digits.slice(7, 11);

  if (digits.length <= 2) return area ? `(${area}` : "";
  if (digits.length <= 7) return `(${area}) ${first}`;
  return `(${area}) ${first}-${second}`;
}
