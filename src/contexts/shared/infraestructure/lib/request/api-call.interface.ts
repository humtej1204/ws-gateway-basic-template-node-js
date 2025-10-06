/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IRequestData {
  method: IHttpMethods;
  url: string;
  headers?: any;
  params?: any;
  data?: any;
  auth?: any;
  queryParams?: Array<IQueryParam>;
}

export interface IQueryParam {
  key: string;
  value: string | number | boolean;
}

export type IHttpMethods = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
