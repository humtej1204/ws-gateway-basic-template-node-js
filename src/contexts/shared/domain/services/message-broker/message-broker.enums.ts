export const enum MESSAGE_BROKER_CHANNELS {
  wsEvents = "WS_EVENTS",

  messageChannelGlobal = "message_channel_global",
  messageChannelMsToSocketGateway = "message_channel_ms_to_socket_gateway",
}

/* DOC: Message code definition
  [message_channel].[message_code]
  "_": Names separator
  ".": Types separator
*/
export const enum MESSAGE_BROKER_TYPE_EMIT_MESSAGE_CODES {}
