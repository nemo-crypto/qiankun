import React, { useEffect, useState } from 'react'
import { assignTicket, createTicket, ticketLabel } from 'common'
export default function App({ bridge, embedded, hostBase }) {
  const [state, setState] = useState(() => bridge.getState())
  const [name, setName] = useState('')
  const [team, setTeam] = useState('前端组')
  useEffect(() => bridge.subscribe(setState), [bridge])
  function save(event) {
    event.preventDefault()
    if (!name.trim()) return
    bridge.setState({ user: { name: name.trim() }, source: 'React 应用' })
    setName('')
  }
  return <section className="mf-demo" data-testid="react-app">
    <div className="mf-eyebrow">REACT / COMPONENT EXPERIENCE</div><h1>不同框架，相同的协作方式。</h1><p>React 使用 Hooks 订阅共享状态。离开页面时清理订阅，返回后重新读取最新值。</p>
    <section className="mf-panel mf-workflow" aria-labelledby="react-ticket-heading">
      <h2 id="react-ticket-heading">分派工单</h2>
      {state.ticket ? <>
        <p><strong>{state.ticket.title}</strong> · {state.ticket.priority} · {ticketLabel(state.ticket)}</p>
        {state.ticket.status === 'submitted' ? <form onSubmit={event => {
          event.preventDefault()
          const ticket = assignTicket(bridge.getState().ticket, team)
          if (ticket) bridge.setState({ ticket, source: 'React 应用' })
        }}>
          <label htmlFor="ticket-team">处理团队</label>
          <select id="ticket-team" value={team} onChange={event => setTeam(event.target.value)}>
            <option>前端组</option><option>平台组</option>
          </select>
          <div className="mf-actions"><button className="mf-primary">确认分派</button></div>
        </form> : <p>处理团队 · {state.ticket.team}</p>}
        {embedded && state.ticket.status === 'assigned' && <a className="mf-link" href={hostBase + 'sub-html'} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
          event.preventDefault()
          history.pushState(null, '', hostBase + 'sub-html')
        }}>去原生应用核验</a>}
      </> : <>
        <p>{embedded ? '请先在 Vue 应用提交工单。' : '载入一张待分派工单，体验独立模式。'}</p>
        {!embedded && <button type="button" onClick={() => bridge.setState({
          ticket: createTicket('修复移动端导航', '紧急'), source: 'React 应用'
        })}>载入本地示例</button>}
      </>}
    </section>
    <div className="mf-grid">
      <section className="mf-panel"><h2>共享用户</h2><div className="mf-value" data-testid="child-user">{state.user.name}</div><form onSubmit={save}><label htmlFor="react-name">新用户名称</label><input id="react-name" value={name} maxLength={30} onChange={event => setName(event.target.value)} placeholder="输入一个名字" /><div className="mf-actions"><button className="mf-primary" disabled={!name.trim()}>更新共享用户</button></div></form></section>
      <section className="mf-panel"><h2>共享计数器</h2><div className="mf-value" data-testid="child-count">{state.count}</div><p>最近更新：{state.source}</p><div className="mf-actions"><button className="mf-primary" onClick={() => bridge.setState({ count: bridge.getState().count + 1, source: 'React 应用' })}>共享计数 +1</button></div></section>
    </div>
    <div className="mf-note">运行模式：{embedded ? 'qiankun 基座内' : '独立运行'} · React 19 createRoot，挂载节点限定在子应用容器内。</div>
  </section>
}
