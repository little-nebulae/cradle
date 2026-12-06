import type {
  AssistantModelMessage,
  ToolModelMessage,
  UserModelMessage,
} from "ai";
import type { Tagged } from "type-fest";

export type MessageId = Tagged<string, "MessageId">;
export interface UserMessage extends UserModelMessage {
  id: MessageId;
}
export interface AssistantMessage extends AssistantModelMessage {
  id: MessageId;
}
export interface ToolMessage extends ToolModelMessage {
  id: MessageId;
}
export type Message = UserMessage | AssistantMessage | ToolMessage;

export interface Db {
  messages: Map<MessageId, Message>;
}
