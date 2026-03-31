import { defineStore } from 'pinia'
import api from '@/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  
  actions: {
    async login(username, password) {
      const res = await api.login({ username, password })
      if (res.success) {
        this.token = res.data.token
        this.user = res.data.user
        localStorage.setItem('token', res.data.token)
        return true
      }
      return false
    },
    
    async logout() {
      try {
        await api.logout()
      } catch (e) {
        // 忽略错误
      }
      this.token = null
      this.user = null
      localStorage.removeItem('token')
    },
    
    async fetchUser() {
      if (!this.token) return
      try {
        const res = await api.getMe()
        if (res.success) {
          this.user = res.data
        }
      } catch (e) {
        this.logout()
      }
    }
  }
})
