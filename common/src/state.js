export const ticketStages = [
  { status: 'submitted', label: '待分派', app: 'Vue', event: '提交工单' },
  { status: 'assigned', label: '待核验', app: 'React', event: '确认分派' },
  { status: 'closed', label: '已关闭', app: '原生应用', event: '核验并关闭' }
]

export function ticketLabel(ticket) {
  return ticketStages.find(stage => stage.status === ticket?.status)?.label || '待提交'
}

export function createTicket(title, priority) {
  const cleanTitle = typeof title === 'string' ? title.trim() : ''
  if (!cleanTitle || cleanTitle.length > 60 || !['普通', '紧急'].includes(priority)) return null
  return { title: cleanTitle, priority, status: 'submitted', team: '' }
}

export function assignTicket(ticket, team) {
  if (ticket?.status !== 'submitted' || !['前端组', '平台组'].includes(team)) return null
  return { ...ticket, team, status: 'assigned' }
}

export function closeTicket(ticket) {
  if (ticket?.status !== 'assigned') return null
  return { ...ticket, status: 'closed' }
}

export const defaultState = () => ({ user: { name: '微前端体验者' }, count: 0, source: '主应用', ticket: null })
const clone = value => JSON.parse(JSON.stringify(value))
// 每次挂载创建一个桥接实例；退出时注销 qiankun 监听，避免重挂载重复通知。
export function createBridge(props = {}) {
  let state = clone(props.getGlobalState ? props.getGlobalState() : defaultState())
  const listeners = new Set()
  let revision = 0
  const publish = next => {
    revision++
    state = clone(next)
    listeners.forEach(listener => listener(clone(state)))
  }
  if (props.onGlobalStateChange) props.onGlobalStateChange(publish, true)
  return {
    getState: () => clone(state),
    subscribe(listener) { listeners.add(listener); listener(clone(state)); return () => listeners.delete(listener) },
    setState(patch) {
      const next = { ...state, ...clone(patch) }
      const beforeWrite = revision
      if (props.setGlobalState) {
        const accepted = props.setGlobalState(patch)
        if (accepted === false) return false
      }
      // qiankun 同步广播时已完成通知；不要再用旧合并结果覆盖宿主状态。
      if (revision === beforeWrite) publish(next)
      return true
    },
    destroy() { listeners.clear(); if (props.offGlobalStateChange) props.offGlobalStateChange() }
  }
}
