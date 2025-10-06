/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import { IQueryParam, IRequestData } from "./api-call.interface";

export class Request {
  static async excecute(data: IRequestData) {
    try {
      if (data.queryParams) {
        const urlQueryParams = this.ApplyQueryParams(
          data.url,
          data.queryParams
        );
        if (urlQueryParams) data.url = urlQueryParams;
      }

      const result = await axios({
        method: data.method,
        url: data.url,
        headers: data.headers,
        params: data.params,
        data: data.data,
        auth: data.auth,
      });
      return result;
    } catch (error: any) {
      if (
        error?.response?.status &&
        (error.response.status == 400 || error.response.status == 401)
      ) {
        return {
          ...error.response.data,
          connectionAllowed: true,
          status: error.response.status,
          statusText: error.response.statusText,
          success: false,
        };
      } else {
        const errorMessageData = error?.message?.data || error?.response?.data;

        const message =
          errorMessageData?.message ||
          errorMessageData?.kindMessage ||
          error?.message;

        const connectionRefused = error.code == "ECONNREFUSED";
        const response = {
          success: false,
          connectionAllowed: !connectionRefused,
          message,
        };
        return response;
      }
    }
  }

  static ApplyQueryParams(
    url: string,
    queryParams?: Array<IQueryParam>
  ): string | null {
    if (!queryParams?.length) return null;
    const queryString = queryParams
      .map((obj) => `${obj.key}=${obj.value}`)
      .join("&");
    return `${url}?${queryString}`;
  }
}
