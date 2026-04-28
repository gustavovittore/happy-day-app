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
    description: "Cruzando valores, preocupações e expectativas para criar uma leitura clara do momento da família.",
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
    title: "Seu Mapa Familiar de Escolha Escolar",
    description: "Uma síntese personalizada para apoiar sua decisão com clareza, acolhimento e confiança.",
    image: "/brand/criancas-13.jpg.jpeg",
    kind: "dashboard",
  },
  {
    id: "cta",
    eyebrow: "Próximo passo",
    title: "Conheça o Happy Day de perto",
    description: "Mais de 30 anos de tradição, turmas menores, atenção personalizada e uma rotina acolhedora para a criança e a família.",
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
    <main className="relative min-h-screen overflow-hidden bg-[#f8f3e8] text-[#24323f]">
      <BackgroundMotifs />

      <section className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-3 py-3 sm:px-6 sm:py-5 lg:px-8">
        <Header progress={progress} currentStep={currentStep} />

        <div className="grid flex-1 items-stretch gap-4 py-4 lg:grid-cols-[0.92fr_1.08fr] lg:gap-7 lg:py-7">
          <VisualPanel step={step} progress={progress} answers={answers} />

          <form
            onSubmit={handleSubmit}
            className="relative flex min-h-[590px] flex-col overflow-hidden rounded-[1.75rem] border border-[#e7dfd0] bg-[#fffdfa]/95 p-4 shadow-[0_28px_80px_rgba(45,58,69,0.13)] backdrop-blur-xl sm:min-h-[650px] sm:p-7 lg:p-9"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d5b76d] to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 border-b border-l border-[#eadfcb]/70 bg-[#fbf7ee]/60" />

            <div key={`${step.id}-head`} className="relative mb-6 animate-step-in">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#d5a33c]" />
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#d99022]">{step.eyebrow}</p>
              </div>
              <h1 className="max-w-3xl text-[2rem] font-semibold leading-[1.05] text-[#1f3140] sm:text-5xl lg:text-[3.45rem]">
                {step.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#65727f] sm:text-lg">{step.description}</p>
            </div>

            <div key={step.id} className="relative flex-1 animate-step-in">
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
              <div className="relative mt-5 rounded-2xl border border-[#f2c6b8] bg-[#fff5f1] px-4 py-3 text-sm font-semibold text-[#9b4a32] shadow-[0_12px_26px_rgba(155,74,50,0.08)]">
                Preencha os campos obrigatórios para continuar.
              </div>
            ) : null}

            {!isFinalStep ? (
            <div className="relative mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={goBack}
                disabled={!canGoBack}
                className="group h-14 rounded-2xl border border-[#d7e1e4] bg-white/70 px-6 text-base font-bold text-[#526170] transition duration-300 hover:-translate-y-0.5 hover:border-[#a9c4c9] hover:bg-[#f6fbfb] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                Voltar
              </button>

              <button
                type="submit"
                disabled={isProcessingLocked}
                className="h-14 rounded-2xl bg-[#245b64] px-8 text-base font-black text-white shadow-[0_18px_38px_rgba(36,91,100,0.3)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#1d4d55] hover:shadow-[0_22px_46px_rgba(36,91,100,0.36)] focus:outline-none focus:ring-4 focus:ring-[#8ec9cf]/45 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0 disabled:hover:bg-[#245b64]"
              >
                {submitLabel}
              </button>
            </div>
            ) : null}
          </form>
        </div>
      </section>
    </main>
  );
}

function Header({ progress, currentStep }: { progress: number; currentStep: number }) {
  const isComplete = currentStep === steps.length - 1;

  return (
    <header className="relative z-10 overflow-hidden rounded-[1.5rem] border border-[#e7dfd0] bg-[#fffdfa]/92 px-4 py-4 shadow-[0_16px_46px_rgba(56,71,87,0.08)] backdrop-blur-xl sm:px-6">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-64 border-l border-[#eadfcb]/70 bg-[linear-gradient(135deg,rgba(248,243,232,0.78),rgba(255,255,255,0.22))] lg:block" />
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="relative h-16 w-32 shrink-0 overflow-hidden sm:h-[76px] sm:w-40">
            <Image
              src="/brand/logo-happy-day.png.png"
              alt="Colégio Happy Day"
              fill
              sizes="(min-width: 640px) 160px, 128px"
              className="object-contain object-left"
              priority
            />
          </div>
          <div className="hidden min-w-0 border-l border-[#d9e2e4] pl-4 sm:block">
            <p className="text-sm font-black text-[#24323f]">Mapa Familiar</p>
            <p className="mt-1 text-sm font-semibold text-[#6e7a85]">Escolha escolar com clareza e acolhimento</p>
          </div>
        </div>

        <div className="relative min-w-[104px] rounded-xl border border-[#dce8e8] bg-[#f8fcfb] px-3 py-2 text-right sm:min-w-[150px] sm:px-4">
          <p className="text-lg font-black text-[#245b64] sm:text-2xl">{progress}%</p>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#7a8793]">concluído</p>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#edf1ec]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#d5a33c] via-[#79c4c8] to-[#245b64] transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-3 hidden items-center gap-2 md:flex">
        {steps.map((item, index) => (
          <span
            key={item.id}
            className={`h-1 flex-1 rounded-full transition duration-500 ${
              index < currentStep || isComplete ? "bg-[#245b64]" : "bg-[#dfe7e4]"
            }`}
          />
        ))}
      </div>
      <p className="mt-2 text-xs font-semibold text-[#7a8793]">Bloco {currentStep + 1} de {steps.length}</p>
    </header>
  );
}

function VisualPanel({ step, progress, answers }: { step: Step; progress: number; answers: Answers }) {
  return (
    <aside className="relative min-h-[330px] overflow-hidden rounded-[1.75rem] border border-[#e7dfd0] shadow-[0_28px_90px_rgba(56,71,87,0.16)] sm:min-h-[440px] lg:min-h-[650px]">
      <Image
        src={step.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="object-cover"
        priority={step.kind === "start"}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#102b34]/88 via-[#102b34]/38 to-[#f8f3e8]/10" />

      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 lg:p-8">
        <div className="mb-4 inline-flex items-center gap-3 rounded-xl border border-white/24 bg-white/16 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] backdrop-blur-md">
          <span className="h-px w-7 bg-[#f7d98a]" />
          Happy Day
        </div>
        <h2 className="max-w-xl text-2xl font-semibold leading-tight sm:text-4xl">
          {answers.childName
            ? `${answers.childName} merece uma rotina com presença, segurança e alegria.`
            : "As melhores escolhas acontecem quando cuidado e clareza se encaixam."}
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-6 text-white/84 sm:text-base">
          Um mapa em etapas para aproximar valores da família, momento da criança e ambiente escolar ideal.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-2">
          {["30+ anos", "Turmas menores", "Família perto"].map((item) => (
            <div key={item} className="rounded-xl border border-white/22 bg-white/15 px-3 py-3 text-center text-xs font-black backdrop-blur-md sm:text-sm">
              {item}
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/18 bg-white/14 p-4 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 text-sm font-bold text-white/90">
            <span>Análise familiar</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-[#f2b546] transition-all duration-700" style={{ width: `${progress}%` }} />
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
          <InfoTile title="Leitura personalizada" text="As respostas revelam prioridades reais da família." accent="yellow" />
          <InfoTile title="Fluxo leve" text="Uma etapa por vez, com perguntas claras e acolhedoras." accent="blue" />
          <InfoTile title="Próximo passo claro" text="No final, um painel orienta contato e visita." accent="green" />
        </div>
        <div className="rounded-[1.75rem] border border-[#e0e8e9] bg-[#f8fcfb] p-5">
          <div className="grid gap-3 sm:grid-cols-4">
            {journeySteps.slice(0, 4).map((item) => (
              <div key={item.id} className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#526170] shadow-[0_10px_24px_rgba(56,71,87,0.06)]">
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
              className={`group relative overflow-hidden rounded-[1.25rem] border p-4 text-left transition duration-300 sm:p-5 ${
                isSelected
                  ? "border-[#245b64] bg-[#f5fbfa] shadow-[0_18px_42px_rgba(36,91,100,0.12)]"
                  : "border-[#e2dbce] bg-white hover:-translate-y-0.5 hover:border-[#b9cdd0] hover:bg-[#fffefa] hover:shadow-[0_14px_32px_rgba(56,71,87,0.08)]"
              }`}
            >
              <div className="absolute inset-y-5 left-0 w-1 bg-[#d5a33c]/0 transition duration-300 group-hover:bg-[#d5a33c]/35" />
              <div className="relative flex items-start gap-3">
                <span
                  className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition duration-300 ${
                    isSelected ? "scale-105 border-[#245b64] bg-[#245b64]" : "border-[#c7d0d2] bg-white group-hover:border-[#77bfc5]"
                  }`}
                >
                  {isSelected ? <span className="h-2.5 w-2.5 rounded-sm bg-white" /> : null}
                </span>
                <span className="pr-5">
                  <span className="block text-base font-black text-[#263746]">{option.label}</span>
                  <span className="mt-1 block text-sm leading-6 text-[#64717f]">{option.description}</span>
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
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[#dce8e8] bg-[#fffdfa] p-5 shadow-[0_20px_50px_rgba(56,71,87,0.09)] sm:p-6">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d5a33c] to-transparent" />
        <div className="rounded-2xl border border-[#e3ecec] bg-[#f7fbfb] p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#245b64]">Processamento</p>
            <p className="text-sm font-black text-[#245b64]">{processingProgress}%</p>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#245b64] via-[#79c4c8] to-[#d5a33c] transition-all duration-100 ease-linear"
              style={{ width: `${processingProgress}%` }}
            />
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
        <div className="rounded-[2rem] border border-[#eadfbc] bg-gradient-to-br from-[#fffaf0] to-[#f7fbfb] p-5 shadow-[0_16px_36px_rgba(56,71,87,0.08)]">
          <p className="text-base leading-7 text-[#526170]">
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
      <div className="rounded-[2rem] border border-[#dfe9e9] bg-[#f7fbfb] p-5 shadow-[0_18px_44px_rgba(56,71,87,0.08)] sm:p-6">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-[#d99022]">Próximo passo recomendado</p>
        <p className="mt-3 text-base leading-7 text-[#526170]">
          Para a família de {answers.childName || "sua criança"}, o Happy Day se destaca por unir acolhimento, atenção personalizada, formação com valores e proximidade com os pais. Uma conversa consultiva ajuda a transformar o mapa em uma decisão mais segura.
        </p>
      </div>
      <a
        href="https://wa.me/551144611826?text=Ol%C3%A1%2C%20quero%20conhecer%20o%20Col%C3%A9gio%20Happy%20Day"
        target="_blank"
        rel="noreferrer"
        className="flex min-h-16 items-center justify-center rounded-2xl bg-[#245b64] px-6 text-center text-base font-black text-white shadow-[0_18px_38px_rgba(36,91,100,0.3)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#1d4d55]"
      >
        Falar no WhatsApp
      </a>
      <a
        href="https://wa.me/551144611826?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20visita%20ao%20Col%C3%A9gio%20Happy%20Day"
        target="_blank"
        rel="noreferrer"
        className="flex min-h-16 items-center justify-center rounded-2xl border border-[#245b64]/25 bg-white px-6 text-center text-base font-black text-[#245b64] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f4fbfb]"
      >
        Agendar visita pelo WhatsApp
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
    { label: "Prioridade central", value: values[0], detail: "O valor que mais orienta a escolha escolar.", accent: "yellow" },
    { label: "Maior cuidado", value: concerns[0], detail: "Tema para conversar com profundidade na visita.", accent: "blue" },
    { label: "Rotina familiar", value: routine[0], detail: "Contexto que orienta a escolha de uma escola parceira.", accent: "green" },
    { label: "Ambiente ideal", value: answers.environment || "Familiar e próximo", detail: "Clima escolar desejado para a rotina.", accent: "blue" },
  ];

  return (
    <div className="grid gap-4">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[#dce8e8] bg-[#102f39] p-5 text-white shadow-[0_24px_58px_rgba(16,47,57,0.22)] sm:p-6">
        <Image
          src="/brand/criancas-15.jpg.jpeg"
          alt=""
          fill
          sizes="(min-width: 640px) 680px, 100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#102f39]/94 via-[#174956]/86 to-[#245b64]/80" />
        <div className="relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f7d98a]">Relatório familiar premium</p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight sm:text-4xl">Escola acolhedora, estruturada e próxima da família</h3>
            </div>
            <div className="rounded-xl border border-white/18 bg-white/12 px-4 py-3 text-left backdrop-blur sm:text-right">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/62">perfil</p>
              <p className="mt-1 text-sm font-black text-white">Alta aderência</p>
            </div>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/84 sm:text-base">
            {parent} demonstra buscar uma escola que una segurança, vínculo afetivo e acompanhamento individual para {child}. A decisão pede um ambiente que seja afetuoso sem perder organização.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {values.slice(0, 3).map((value) => (
              <span key={value} className="rounded-xl border border-white/16 bg-white/14 px-4 py-3 text-sm font-black backdrop-blur">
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

      <div className="rounded-[1.75rem] border border-[#e5ddcd] bg-[#fffdfa] p-5 shadow-[0_18px_44px_rgba(56,71,87,0.08)]">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#d99022]">Ambiente ideal recomendado</p>
            <h4 className="mt-3 text-2xl font-semibold leading-tight text-[#24323f]">{answers.environment || "Familiar e próximo"}</h4>
          </div>
          <p className="text-base leading-7 text-[#526170]">
            Para este perfil, o ambiente ideal deve combinar rotina previsível, vínculo com adultos de referência e comunicação próxima. A escola precisa transmitir confiança tanto na chegada da criança quanto no acompanhamento diário da família.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-[1.75rem] border border-[#e0e8e9] bg-white p-5 shadow-[0_16px_38px_rgba(56,71,87,0.08)]">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#d99022]">Resumo do perfil</p>
          <p className="mt-3 text-base leading-7 text-[#526170]">
            O mapa indica uma família que procura segurança emocional, rotina próxima e sinais claros de cuidado. A escola ideal precisa mostrar presença adulta, comunicação transparente e um cotidiano em que {child} seja percebido de perto.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-[#dce8e8] bg-[#f7fbfb] p-5 shadow-[0_16px_38px_rgba(56,71,87,0.08)]">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#245b64]">Como o Happy Day se conecta</p>
          <div className="mt-4 grid gap-3">
            {[
              "Turmas menores favorecem atenção personalizada.",
              "Ambiente acolhedor ajuda na adaptação e na confiança.",
              "Formação com valores aproxima escola e família.",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold leading-6 text-[#526170]">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#d5a33c]" />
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
      <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-[#e5ddcd] bg-[#fffaf0] px-4 py-3 text-sm font-bold text-[#715d32]">
        <span>Escolha até {limit} opções</span>
        <span className="hidden text-xs uppercase tracking-[0.16em] text-[#9b8757] sm:inline">seleção múltipla</span>
      </div>
    );
  }

  if (step.kind === "single") {
    return (
      <div className="mt-2 rounded-xl border border-[#dbe7e7] bg-[#f6fbfa] px-4 py-3 text-sm font-bold text-[#245b64]">
        Escolha uma opção
      </div>
    );
  }

  return null;
}

function ResultCard({ label, value, detail, accent }: { label: string; value: string; detail: string; accent: string }) {
  const accentClass = accent === "blue" ? "bg-[#77c7cc]" : accent === "green" ? "bg-[#8abf78]" : "bg-[#f2b546]";

  return (
    <div className="group relative overflow-hidden rounded-[1.5rem] border border-[#e0e8e9] bg-white p-5 shadow-[0_16px_38px_rgba(56,71,87,0.08)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(56,71,87,0.12)]">
      <div className="absolute inset-y-0 right-0 w-16 border-l border-[#eee6d8] bg-[#fbf7ee]/70" />
      <div className={`h-1.5 w-14 rounded-full ${accentClass}`} />
      <p className="mt-5 text-xs font-black uppercase tracking-[0.14em] text-[#7a8793]">{label}</p>
      <p className="mt-2 text-xl font-black text-[#24323f]">{value}</p>
      <p className="mt-2 text-sm leading-6 text-[#64717f]">{detail}</p>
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
      <span className="mb-2 block text-sm font-black text-[#394b5a]">{label}</span>
      <input
        type={type}
        value={value}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`h-15 min-h-14 w-full rounded-2xl border bg-white px-4 text-base font-semibold text-[#223244] shadow-[0_12px_26px_rgba(56,71,87,0.05)] outline-none transition duration-300 placeholder:text-[#a1aab3] focus:-translate-y-0.5 focus:border-[#245b64] focus:ring-4 focus:ring-[#8ec9cf]/25 ${
          error ? "border-[#d77b61] bg-[#fff8f5]" : "border-[#dce5e7]"
        }`}
      />
      {error ? <span className="mt-2 block text-sm font-semibold text-[#9b4a32]">Campo obrigatório.</span> : null}
    </label>
  );
}

function InfoTile({ title, text, accent = "yellow" }: { title: string; text: ReactNode; accent?: "yellow" | "blue" | "green" }) {
  const accentClass = accent === "blue" ? "bg-[#77c7cc]" : accent === "green" ? "bg-[#8abf78]" : "bg-[#f2b546]";

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-[#e0e8e9] bg-white p-5 shadow-[0_16px_38px_rgba(56,71,87,0.08)]">
      <div className={`mb-4 h-1.5 w-12 rounded-full ${accentClass} opacity-90`} />
      <p className="text-base font-black text-[#24323f]">{title}</p>
      <p className="mt-2 text-sm leading-6 text-[#64717f]">{text}</p>
    </div>
  );
}

function StatusLine({ text, active = true }: { text: string; active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-bold shadow-[0_12px_24px_rgba(56,71,87,0.05)] transition duration-500 ${
        active ? "border-[#dbe7e7] bg-white text-[#526170]" : "border-[#ebe3d5] bg-[#fffaf0] text-[#9b8757]"
      }`}
    >
      <span className={`h-2.5 w-2.5 rounded-sm transition duration-500 ${active ? "bg-[#245b64]" : "bg-[#d5a33c]/45"}`} />
      {text}
    </div>
  );
}

function BackgroundMotifs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(213,163,60,0.12),transparent_34%),linear-gradient(300deg,rgba(36,91,100,0.1),transparent_38%)]" />
      <div className="absolute inset-0 opacity-[0.28] [background-image:linear-gradient(#dfd6c6_1px,transparent_1px),linear-gradient(90deg,#dfd6c6_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute left-0 top-24 h-px w-full bg-gradient-to-r from-transparent via-[#d6c7aa] to-transparent" />
      <div className="absolute bottom-16 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c9d8d8] to-transparent" />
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
