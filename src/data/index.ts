import type { NavLink, Service, ProcessStep, AboutDetail, FooterLink } from '../types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Serviços',  href: '#servicos'  },
  { label: 'Processo',  href: '#processo'  },
  { label: 'Sobre',     href: '#sobre'     },
  { label: 'Contato',   href: '#contato'   },
]

export const SERVICES: Service[] = [
  {
    number: '001',
    title: 'Sites Personalizados',
    description:
      'Desenvolvemos sites únicos, construídos do zero com foco em performance, usabilidade e identidade da sua marca. Cada projeto é tratado como uma obra singular.',
    tags: ['Next.js', 'React', 'SEO', 'E-commerce'],
  },
  {
    number: '002',
    title: 'Design Gráfico',
    description:
      'Identidade visual, branding e materiais gráficos que comunicam a essência da sua marca com precisão estética e intencionalidade estratégica.',
    tags: ['Branding', 'Logotipo', 'UI/UX', 'Materiais'],
  },
  {
    number: '003',
    title: 'Automação',
    description:
      'Automatizamos processos repetitivos, integramos sistemas e criamos fluxos inteligentes que liberam seu time para o que realmente importa.',
    tags: ['Make', 'N8N', 'APIs', 'IA'],
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Descoberta',
    description:
      'Entendemos seus objetivos, público-alvo e o contexto do seu negócio antes de qualquer linha de código ou traço.',
  },
  {
    number: '02',
    title: 'Estratégia',
    description:
      'Definimos a direção criativa e técnica, alinhando expectativas e estabelecendo marcos claros do projeto.',
  },
  {
    number: '03',
    title: 'Execução',
    description:
      'Desenvolvemos com atenção aos detalhes, mantendo comunicação constante e revisões iterativas.',
  },
  {
    number: '04',
    title: 'Entrega',
    description:
      'Lançamos com suporte completo e monitoramos os resultados para garantir que tudo funciona na perfeição.',
  },
]

export const ABOUT_DETAILS: AboutDetail[] = [
  { label: 'Localização',       value: 'Brasil'                  },
  { label: 'Especialidade',     value: 'Tecnologia & Design'     },
  { label: 'Projetos entregues', value: '+50 projetos'           },
  { label: 'Disponibilidade',   value: 'Novos projetos abertos'  },
]

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn',  href: 'https://linkedin.com'  },
  { label: 'WhatsApp',  href: 'https://wa.me'         },
]

export const CONTACT_EMAIL = 'contato@scents.com.br'
