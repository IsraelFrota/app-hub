import {
  Building2,
  CalendarSync,
  ChartColumn,
  ClipboardCheck,
  Clock,
  FolderKanban,
  KeyRound,
  LibraryBig,
  ListChecks,
  MessagesSquare,
  Music,
  NotebookPen,
  Scale,
  Server,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type AppCategory =
  | 'auditoria'
  | 'rh'
	| 'dp'
  | 'infra'
  | 'utilidades';

export type App = {
  id: string;
  title: string;
  icon: LucideIcon;
  url: string;
  description: string;
  external: boolean;
	category: AppCategory;
	group: number;
};

const DEV_SERVER = process.env.NEXT_PUBLIC_DEV_SERVER ?? '';
const FILE_SERVER = process.env.NEXT_PUBLIC_FILE_SERVER ?? '';

if (!DEV_SERVER) {
  throw new Error('NEXT_PUBLIC_DEV_SERVER não definida');
}

if (!FILE_SERVER) {
  throw new Error('NEXT_PUBLIC_FILE_SERVER não definida');
}

export const apps: App[] = [
	{
		id: 'app-5s',
		title: 'App 5S',
		icon: ClipboardCheck,
		url: `${DEV_SERVER}:3001`,
		description: 'Sistema para realização de auditorias da metodologia 5S.',
		external: true,
		category: 'auditoria',
		group: 2,
	},
	{
		id: 'criterios-auditoria',
		title: 'Critérios de Auditoria',
		icon: ListChecks,
		url: 'https://docs.google.com/spreadsheets/d/10YdvT6qfqdJuHmHZp_KXCZ_8DV_h6C1bkgpsDwVKqsY/edit?usp=sharing',
		description: 'Planilha com os critérios de avaliação para a auditoria 5S.',
		external: true,
		category: 'auditoria',
		group: 2,
	},
	{
		id: 'catalago-livros',
		title: 'Catálogo de Livros',
		icon: LibraryBig,
		url: 'https://docs.google.com/spreadsheets/d/1Qd5tLyTvan9-EJuW2g_UYQaV7HRADrMuA402mDRNo2o/edit?gid=921363456#gid=921363456',
		description: 'Planilha do Google com o catálogo de livros disponíveis.',
		external: true,
		category: 'utilidades',
		group: 2,
	},
	{
		id: 'dashboard-5s',
		title: 'Dashboard 5S',
		icon: ChartColumn,
		url: `${DEV_SERVER}:3001/ui/dashboard`,
		description: 'Painel para visualização dos resultados das auditorias 5S.',
		external: true,
		category: 'auditoria',
		group: 2,
	},
	{
		id: 'if-music',
		title: 'IF Music',
		icon: Music,
		url: `${DEV_SERVER}:9078`,
		description: 'Player de música local para streaming interno.',
		external: true,
		category: 'utilidades',
		group: 2,
	},
	{
		id: 'if-controle-ponto',
		title: 'IF Controle de Ponto',
		icon: Clock,
		url: `${DEV_SERVER}:3008/login`,
		description: 'Sistema digital de controle de ponto para estagiários.',
		external: true,
		category: 'rh',
		group: 2,
	},
	{
		id: 'servidor-arquivos',
		title: 'Servidor de Arquivos',
		icon: Server,
		url: `${FILE_SERVER}`,
		description: 'Servidor local para gerenciamento e acesso a arquivos compartilhados.',
		external: true,
		category: 'infra',
		group: 2,
	},
	{
		id: 'office-track',
		title: 'Office Track',
		icon: FolderKanban,
		url: `${DEV_SERVER}:3010`,
		description: 'Sistema para colaboração e organização das atividades da empresa no setor de recursos humanos.',
		external: true,
		category: 'dp',
		group: 2,
	},
	{
		id: 'accesso-iss-locacoes-prestadoras',
		title: 'Acesso ISS, Locações e Prestadoras',
		icon: KeyRound,
		url: 'https://docs.google.com/spreadsheets/d/19FOkuy8LLExLu3WB2MtxIMIJrI4P2wXla5LAcW__76k/edit?gid=986229493#gid=986229493',
		description: 'Planilha do Google de acesso ISS, Locações e Pretadoras.',
		external: true,
		category: 'utilidades',
		group: 2,
	},
	{
		id: 'feedbacks',
		title: 'Feedbacks',
		icon: MessagesSquare,
		url: '/suggestion',
		description: 'Página com os feedbacks e sugestões dos colaboradores.',
		external: false,
		category: 'utilidades',
		group: 2,
	},
	{
		id: 'empresas',
		title: 'Consulta de Empresas',
		icon: Building2,
		url: `${DEV_SERVER}:3014`,
		description: 'Acesse informações públicas de empresas',
		external: false,
		category: 'utilidades',
		group: 2,
	},
	{
		id: 'dash-legalizacao',
		title: 'Dashboard Legalização',
		icon: Scale,
		url: 'https://legalizacao-ifcontabil.web.app/',
		description: 'Painel para acompanhamento do processo de legalização de empresas.',
		external: true,
		category: 'utilidades',
		group: 1,
	},
	{
		id: 'customer',
		title: 'Controle de Clientes',
		icon: Users,
		url: 'https://client-control-ifcontabil.web.app/',
		description: 'Sistema para gerenciamento e cadastro de clientes.',
		external: true,
		category: 'utilidades',
		group: 1,
	},
	{
		id: 'atas',
		title: 'Registro de Atas',
		icon: NotebookPen,
		url: 'https://atas-ifcontabil.web.app/',
		description: 'Registre e organize atas de reuniões.',
		external: true,
		category: 'utilidades',
		group: 1,
	},
	{
		id: 'rotatividade',
		title: 'Rotatividade',
		icon: CalendarSync,
		url: 'http://192.168.0.3:18090',
		description: '',
		external: false,
		category: 'utilidades',
		group: 2
	}
];
