import { useAuthStore } from '@/stores/auth.js'
// import { UpdateAvator, UpdatePassword, UpdateProfile } from 'gojs/adapter/ipc/UaacApi.js'

export default {
  changePassword: data => 'ok', //UpdatePassword (useAuthStore().accessToken, data.newPassword),
  updateProfile: data => 'ok',//UpdateProfile(useAuthStore().accessToken, data),
  updateAvator: () => 'ok',//UpdateAvator(useAuthStore().accessToken),
}
