import { axios } from '.';

export const post = (url, body) => axios.post(url, body);
export const put = (url, body) => axios.put(url, body);
export const remove = (url) => axios.delete(url);
