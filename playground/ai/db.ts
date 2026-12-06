import type { Db, Message, MessageId } from "@ai/types";

export const db = { messages: new Map<MessageId, Message>() } satisfies Db;
