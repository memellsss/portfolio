import '@fontsource-variable/space-grotesk'

const filters = document.querySelector<HTMLElement>('.project-filters')
const projects = Array.from(document.querySelectorAll<HTMLElement>('.project-card'))
const status = document.querySelector('#filter-status')

if (filters && status) {
  filters.hidden = false
  const buttons = Array.from(filters.querySelectorAll('button'))

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const category = button.dataset.filter
      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button))
      }
      for (const project of projects) {
        project.hidden = category !== 'todos' && project.dataset.category !== category
      }
      const visible = projects.filter((project) => !project.hidden).length
      status.textContent = visible === 1 ? '1 projeto exibido.' : `${visible} projetos exibidos.`
    })
  }
}
