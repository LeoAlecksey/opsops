/**
 * Блок «Об авторе». Все формулировки — на согласовании у владельца.
 * Показывается на главной (полная версия) и на страницах курсов (короткая).
 */
export const AUTHOR = {
  name: 'Алексей Андреев',
  experienceStartYear: 2013,
  role: 'DevOps / Infrastructure Engineer',
  /** Путь к фото в public/, например /images/author.webp. Пусто — показывается монограмма. */
  photo: '',
  facts: [
    'Опыт в сетях, системном администрировании и информационной безопасности.',
    'Руководил IT-отделом строительной компании: нанимал и вводил в работу джунов техподдержки, администраторов и специалистов по безопасности.',
    'Сертифицированный эксперт в области компьютерно-сетевой криминалистики.',
    'Обучаю и веду начинающих специалистов.',
    'Автор open-source проекта OpsDeck — рабочего места DevOps-инженера.',
  ],
  stack: ['Kubernetes (K3s, K8s)', 'Helm', 'ArgoCD', 'Ansible', 'Terraform', 'GitLab CI', 'Docker', 'Proxmox', 'Prometheus', 'Grafana', 'VictoriaMetrics', 'Zabbix', 'Linux', 'Windows Server', 'WireGuard', 'MikroTik', 'Nginx', 'Rust', 'Python', 'Bash'],
  github: 'https://github.com/LeoAlecksey',
} as const;
