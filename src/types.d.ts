declare module '*.css' {
  const content: string;
  export default content;
}

declare function GM_getValue(key: string, defaultValue?: unknown): unknown;
declare function GM_setValue(key: string, value: unknown): void;
declare function GM_deleteValue(key: string): void;
declare function GM_listValues(): string[];
declare function GM_notification(details: unknown): void;
declare function GM_openInTab(url: string, options?: unknown): unknown;
declare function GM_registerMenuCommand(name: string, fn: () => void): void;
