import { useAuthStore } from "@/stores/auth";
import { useUserStore } from "@/stores/user";
import { basePermissions } from "@/settings";
export function login(token) {
  const authStore = useAuthStore();
  authStore.setToken(token);

  // load permission
  const permissions = basePermissions;
  authStore.updatePermissions(permissions);

  // load user info
  // const res = await api.getUserDetail()
  // const { account, profile, roles, currentRole } = res.data || {};
  const userInfo = {
    id: 1,
    username: "admin",
    nickName: "dinstone",
    avatar:'https://gitee.com/dinstone/graph-ocean/raw/master/resource/0L3rDdYWp1.png',
    roles: ["admin"],
    currentRole: "admin",
  };
  useUserStore().setUser(userInfo);
  // {
  //   id: account?.id,
  //   username: account?.username,
  //   avatar: profile?.avatar,
  //   nickName: profile?.nickName,
  //   gender: profile?.gender,
  //   address: profile?.address,
  //   email: profile?.email,
  //   roles,
  //   currentRole,
  // }

  return Promise.resolve({
    data: "access_token_123456",
    code: 0,
  });
}

export function getUserInfo(data) {
  return Promise.resolve({
    code: 0,
  });
}

export function logout() {
  useUserStore().resetUser();
  useAuthStore().resetAuth();
  return Promise.resolve({
    code: 0,
  });
}
