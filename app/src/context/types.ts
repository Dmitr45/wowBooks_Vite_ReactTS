export type NameObjType = {
  // Тип для названия приложения
  name: string;
  span: string;
  slogan: string;
};

export interface userUidI {
  uid: string;
}

export interface MessageIType {
  type: "success" | "error" | "warning" | "none";
  message: string;
}
export type darkThemeContextType = boolean;
export type toggleDarkThemeContextType = { (bool: boolean): string };
export type themeActiveType = { readonly [key: string]: string };
export type togglePageActiveType = { (page: number): string };
export type toggleMessageType = { (obj: MessageIType): MessageIType };
export type NameAppType = NameObjType;
export type pagesType = React.ReactElement[];
export type pageActiveType = number;
