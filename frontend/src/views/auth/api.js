// import { AuthenAccessToken, AuthenPassword } from 'gojs/adapter/ipc/UaacApi.js'
import { login } from "@/apis/auth";

export default {
  authen: (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({
          data: "access_token_123456",
          code: 0,
        });
      }, 1000);
    });
    // if (data.isQuick) {
    //   return AuthenAccessToken(data.username, data.password)
    // }
    // else {
    //   return AuthenPassword(data.username, data.password)
    // }
  },
  login: (token) => {
    return login(token);
  },
};
