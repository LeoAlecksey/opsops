/** Общие данные бренда. Меняются в одном месте. */
export const SITE = {
  name: 'OpsOps Expertise',
  fullName: 'SYSOPS · DEVOPS · OPSOPS EXPERTISE',
  slogan: 'LEARN. BUILD. OPERATE.',
  tagline: 'Инструменты для DevOps, локальный ИИ и практическое IT-образование',
  description:
    'OpsOps Expertise создаёт OpsDeck — рабочее место DevOps-инженера, OpsOpsAi для локального ИИ и практические IT-курсы по Linux, автоматизации, Kubernetes и эксплуатации инфраструктуры.',
  lang: 'ru',
  locale: 'ru_RU',
  telegram: 'https://t.me/sys_admin_expert',
  telegramHandle: '@sys_admin_expert',
  stepikProfile: '', // ссылка на профиль автора на Stepik — заполнить при необходимости
  opsdeckRepo: 'https://github.com/LeoAlecksey/opsdeck',
  opsopsAiRepo: 'https://github.com/LeoAlecksey/OpsOpsAi',
  opsdeckSite: 'https://leoalecksey.github.io/opsdeck/',
  opsdeckWiki: 'https://leoalecksey.github.io/opsdeck/wiki/index.html',
  opsopsAiSite: 'https://leoalecksey.github.io/OpsOpsAi/',
  supportYooMoney: 'https://yoomoney.ru/to/4100119645604976',
  /** Дата, на которую сверены цены и программы с Stepik */
  dataCheckedAt: '2026-12-09',
} as const;
