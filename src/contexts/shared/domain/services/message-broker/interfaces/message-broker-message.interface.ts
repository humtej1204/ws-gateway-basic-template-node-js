export interface IMessageBrokerMessages<T = unknown> {
  code: string;
  body: T;
}
