export type VisibilityEnum = 'private' | 'public';

export type InvocationInfo = {
  'exec-duration-millis': number;
  hostname: string;
  'req-id': string;
  'app-name'?: string;
};

export type ServiceResult<T> = {
  invocationInfo: InvocationInfo;
  result: T;
};

export type ServiceItems<T> = {
  items: T;
};

export interface Owner {
  login: string;
  name: string;
  sex: string;
  uid: number;
  verified: boolean;
}

export interface Cover {
  custom: boolean;
  /**
   * Существует когда поле type = "pic"
   */
  dir?: string;
  type: 'pic' | 'mosaic';
  /**
   * Существует когда поле type = "mosaic"
   */
  itemsUri?: Array<string>;
  /**
   * Существует когда поле type = "pic"
   */
  uri?: string;
  version?: string;
  /**
   * If exists other properties is missing
   */
  error?: string;
}
