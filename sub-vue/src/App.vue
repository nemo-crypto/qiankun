<template>
  <section class="mf-demo" data-testid="vue-app">
    <div class="mf-eyebrow">VUE / REACTIVE EXPERIENCE</div><h1>让状态，连接每个应用。</h1><p>Vue + Vuex 示例。修改用户或计数，再切换到其他应用，查看同一份共享状态。</p>
    <div class="mf-actions"><router-link class="mf-link" to="/">交互示例</router-link><router-link class="mf-link" to="/about">路由说明</router-link></div>
    <router-view />
    <section class="mf-panel mf-workflow" aria-labelledby="vue-ticket-heading">
      <h2 id="vue-ticket-heading">提交工单</h2>
      <form v-if="!ticket" @submit.prevent="submitTicket">
        <label for="ticket-title">工单标题</label>
        <input id="ticket-title" v-model="ticketTitle" maxlength="60" required placeholder="例如：移动端导航遮住内容" />
        <label for="ticket-priority">优先级</label>
        <select id="ticket-priority" v-model="priority"><option>普通</option><option>紧急</option></select>
        <div class="mf-actions"><button class="mf-primary" :disabled="!ticketTitle.trim()">提交工单</button></div>
      </form>
      <template v-else>
        <p><strong>{{ ticket.title }}</strong> · {{ ticket.priority }} · {{ ticketLabel(ticket) }}</p>
        <a v-if="embedded && ticket.status === 'submitted'" class="mf-link" :href="reactRoute" @click.prevent="goReact">去 React 分派工单</a>
        <button v-if="!embedded && ticket.status === 'submitted'" type="button" @click="setGlobalState({ ticket: null, source: 'Vue 应用' })">清空本地工单</button>
      </template>
    </section>
    <div class="mf-grid">
      <section class="mf-panel"><h2>共享用户</h2><div class="mf-value" data-testid="child-user">{{ user.name }}</div><form @submit.prevent="save"><label for="vue-name">新用户名称</label><input id="vue-name" v-model="name" maxlength="30" placeholder="输入一个名字" /><div class="mf-actions"><button class="mf-primary" :disabled="!name.trim()">更新共享用户</button></div></form></section>
      <section class="mf-panel"><h2>共享计数器</h2><div class="mf-value" data-testid="child-count">{{ count }}</div><p>最近更新：{{ source }}</p><div class="mf-actions"><button class="mf-primary" @click="increment">共享计数 +1</button><a v-if="embedded" class="mf-link" :href="reactRoute" @click.prevent="goReact">前往 React</a></div></section>
    </div>
    <div class="mf-note">运行模式：{{ embedded ? 'qiankun 基座内' : '独立运行' }} · 独立运行使用本地状态，基座内通过显式桥接同步。</div>
  </section>
</template>
<script>
import { mapState, mapActions } from 'vuex'
import { createTicket, ticketLabel } from 'common'
export default {
  props: { hostBase: { type: String, default: '/' } },
  data: () => ({ name: '', ticketTitle: '', priority: '普通', embedded: !!window.__POWERED_BY_QIANKUN__ }),
  computed: {
    ...mapState('global', ['user', 'count', 'source', 'ticket']),
    reactRoute() { return this.hostBase + 'sub-react' }
  },
  methods: {
    ...mapActions('global', ['setGlobalState']),
    ticketLabel,
    submitTicket() {
      const ticket = createTicket(this.ticketTitle, this.priority)
      if (!this.ticket && ticket) this.setGlobalState({ ticket, source: 'Vue 应用' })
    },
    save() { const name = this.name.trim(); if (name) { this.setGlobalState({ user: { name }, source: 'Vue 应用' }); this.name = '' } },
    increment() { this.setGlobalState({ count: this.count + 1, source: 'Vue 应用' }) },
    goReact() { history.pushState(null, '', this.reactRoute) }
  }
}
</script>
