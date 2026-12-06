import type {
  AssistantModelMessage,
  ToolModelMessage,
  UserModelMessage,
} from "ai";

export interface UserMessage extends UserModelMessage {
  id: string;
}
export interface AssistantMessage extends AssistantModelMessage {
  id: string;
}
export interface ToolMessage extends ToolModelMessage {
  id: string;
}
export type Message = UserMessage | AssistantMessage | ToolMessage;
