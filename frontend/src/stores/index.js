import { createPinia } from 'pinia'
// import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

export function setupPiniaStore(app) {
  const pinia = createPinia()
  // pinia.use(piniaPluginPersistedstate)
  app.use(pinia)
}


