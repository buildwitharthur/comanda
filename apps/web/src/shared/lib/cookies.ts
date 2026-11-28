import Cookies from 'js-cookie';
import { APP_COOKIE_NAME } from '#/shared/constants/cookies';

export const cookies = {
  get: (name: string = APP_COOKIE_NAME) => Cookies.get(name),

  set: (value: string, options?: Cookies.CookieAttributes, name: string = APP_COOKIE_NAME) => {
    Cookies.set(name, value, options);
  },

  remove: (name: string = APP_COOKIE_NAME, options?: Cookies.CookieAttributes) => {
    Cookies.remove(name, options);
  },
};
