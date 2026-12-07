/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface LoadResponseDto {
  id: number;
  title: string;
  description: string | null;
  standard_load: number | null;
  reliability_coefficient: number;
  image: string;
  video: string;
  likes: number[];
  is_owner: number;
  is_liked: number;
  image_url?: string;
  video_url?: string;
}

export interface DraftResponseDto {
  id: number;
  image: string;
  video: string;
  title: string;
  image_url?: string;
  video_url?: string;
}

export interface LikeLoadDto {
  load_id: number;
  like: number;
}

export interface PublishCurrentDraftDto {
  description: string;
  standard_load: string;
  reliability_coefficient: string;
}

export interface RegisterUserDto {
  /**
   * Имя пользователя
   * @example "alice"
   */
  name: string;
  /**
   * Пароль пользователя
   * @example "secret123"
   */
  password: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Interfloor Ceilings Load Calculation API
 * @version 1.0
 * @contact
 *
 * API для авторизации, сессий и работы с нагрузками
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  floorLoads = {
    /**
     * No description
     *
     * @tags FloorLoads
     * @name FloorLoadsControllerGetLoads
     * @request GET:/floor-loads
     */
    FloorLoadsController_getLoads: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/floor-loads`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags FloorLoads
     * @name FloorLoadsControllerSearchOrders
     * @request POST:/floor-loads
     */
    FloorLoadsController_searchOrders: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/floor-loads`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags FloorLoads
     * @name FloorLoadsControllerGetLoad
     * @request GET:/floor-loads/load/{id}
     */
    FloorLoadsController_getLoad: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/floor-loads/load/${id}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags FloorLoads
     * @name FloorLoadsControllerAddLoad
     * @request GET:/floor-loads/add
     */
    FloorLoadsController_addLoad: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/floor-loads/add`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags FloorLoads
     * @name FloorLoadsControllerSaveDraft
     * @request POST:/floor-loads/add
     */
    FloorLoadsController_saveDraft: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/floor-loads/add`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags FloorLoads
     * @name FloorLoadsControllerPublishLoad
     * @request POST:/floor-loads/add/{id}
     */
    FloorLoadsController_publish_load: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/floor-loads/add/${id}`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags FloorLoads
     * @name FloorLoadsControllerDeleteLoad
     * @request POST:/floor-loads/delete/{id}
     */
    FloorLoadsController_delete_load: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/floor-loads/delete/${id}`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Floor loads
     * @name ListFloorLoads
     * @summary Список опубликованных нагрузок
     * @request GET:/api/floor-loads
     */
    listFloorLoads: (
      query?: {
        min?: number;
        max?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<LoadResponseDto[], any>({
        path: `/api/floor-loads`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Floor loads
     * @name GetFloorLoad
     * @summary Получить нагрузку по ID или первую опубликованную
     * @request GET:/api/floor-loads/load
     */
    getFloorLoad: (
      query?: {
        id?: number;
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<LoadResponseDto | null, any>({
        path: `/api/floor-loads/load`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Floor loads
     * @name GetFloorLoadDraft
     * @summary Получить черновик текущего пользователя
     * @request GET:/api/floor-loads/draft
     * @secure
     */
    getFloorLoadDraft: (params: RequestParams = {}) =>
      this.request<DraftResponseDto | null, any>({
        path: `/api/floor-loads/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Floor loads
     * @name ToggleFloorLoadLike
     * @summary Поставить/убрать лайк на нагрузке
     * @request POST:/api/floor-loads/like
     * @secure
     */
    toggleFloorLoadLike: (data: LikeLoadDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/floor-loads/like`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Floor loads
     * @name PublishFloorLoadDraft
     * @summary Опубликовать текущий черновик
     * @request PUT:/api/floor-loads/add
     * @secure
     */
    publishFloorLoadDraft: (
      data: PublishCurrentDraftDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/floor-loads/add`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Floor loads
     * @name CreateFloorLoadDraft
     * @summary Создать новый черновик с изображением и видео
     * @request POST:/api/floor-loads/add
     * @secure
     */
    createFloorLoadDraft: (
      data: {
        title: string;
        /** @format binary */
        image: File;
        /** @format binary */
        video: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/floor-loads/add`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Floor loads
     * @name DeleteFloorLoad
     * @summary Удалить нагрузку текущего пользователя
     * @request DELETE:/api/floor-loads/delete/{id}
     * @secure
     */
    deleteFloorLoad: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/floor-loads/delete/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  users = {
    /**
     * No description
     *
     * @tags Users
     * @name UsersControllerRegister
     * @summary Регистрация нового пользователя
     * @request POST:/api/users/register
     */
    UsersController_register: (
      data: RegisterUserDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/users/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UsersControllerLogin
     * @summary Авторизация пользователя по имени и паролю
     * @request POST:/api/users/login
     */
    UsersController_login: (
      data: RegisterUserDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/users/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UsersControllerLogout
     * @summary Выход из системы
     * @request POST:/api/users/logout
     * @secure
     */
    UsersController_logout: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/users/logout`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UsersControllerMe
     * @summary Получить информацию о текущем пользователе
     * @request POST:/api/users/me
     * @secure
     */
    UsersController_me: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/users/me`,
        method: "POST",
        secure: true,
        ...params,
      }),
  };
}
