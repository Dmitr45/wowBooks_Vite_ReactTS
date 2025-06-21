import { useState, useCallback, useEffect } from "react";
import { NameObjType, MessageIType } from "./types";
import DarkTheme from "../components/Theme/DarkTheme.module.scss";
import LightTheme from "../components/Theme/LightTheme.module.scss";

export const useCreateAppContext = function (props: any) {
  // Входные данные: ============================================================================================================

  //====Users=============================================

  // // Cоздаем контекст авторизации
  // const [currentUser, setCurrentUser] = useState();
  // const [userLoggedIn, setUserLoggedIn] = useState<boolean>(false);
  // const [loadingAuth, setLoadingAuth] = useState<boolean>(true);
  // const [userData, setUserData] = useState<userIType | null>(null);

  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(authFireBase, initializeUser);
  //   return unsubscribe;
  // }, []);
  // //@ts-expect-error ???
  // async function initializeUser(user) {
  //   if (user) {
  //     setCurrentUser({ ...user });
  //     setUserLoggedIn(true);
  //     setUserData(await getUser(user.email));
  //   } else {
  //     //@ts-expect-error ???
  //     setCurrentUser({ email: "default@user.net" });
  //     setUserLoggedIn(false);
  //   }
  //   setLoadingAuth(false);
  // }

  // useEffect(() => {
  //   if (userLoggedIn) {
  //     //console.clear();
  //     console.log(
  //       `  Добрый день, ${userData?.name}! Приложение ElisaLab готово к работе.`
  //     );
  //   }
  // }, [userLoggedIn, userData]);

  //=======================================================
  //localStorage.clear();

  const NameApp: NameObjType = {
    name: "Elisa",
    span: "Lab",
    slogan: "Assistant in laboratory diagnostics",
  };

  // Контекст для приложения ====================================================================================================
  const [darkThemeContext, setDarkThemeContext] = useState<boolean>(
    props.darkThemeContext ||
      (() => {
        if (localStorage.getItem("DarkTheme") == "Active") {
          return true;
        } else {
          return false;
        }
      })
  );
  const toggleDarkThemeContext = useCallback((bool: boolean): string => {
    setDarkThemeContext(bool);
    return "Ok";
  }, []);

  const [themeActive, setThemeActive] = useState(DarkTheme);

  useEffect(() => {
    if (darkThemeContext === true) {
      setThemeActive(DarkTheme);
      localStorage.setItem("DarkTheme", "Active");
      localStorage.removeItem("LightTheme");
    }
    if (darkThemeContext === false) {
      setThemeActive(LightTheme);
      localStorage.setItem("LightTheme", "Active");
      localStorage.removeItem("DarkTheme");
      //console.log("LightTheme:  " + localStorage.getItem("LightTheme"));
    }
  }, [darkThemeContext]);

  const [pageActive, setPageActive] = useState<number>(props.pageActive || 0);
  const togglePageActive = useCallback((page: number) => {
    setPageActive(page);
    return "Ok";
  }, []);

  // Ошибки и сообщения =============================================================================
  const [messageSend, setMessage] = useState<MessageIType>(
    props.messageSend || { type: "none", message: "none" }
  );
  const toggleMessage = useCallback((obj: MessageIType): void => {
    setMessage(obj);
  }, []);

  useEffect(() => {
    if (messageSend.message.length > 1) {
      const timer = setTimeout(() => {
        toggleMessage({ type: "none", message: "none" });
        clearTimeout(timer);
      }, 7000);
    }
  }, [messageSend]);

  //======================================================================================================
  return {
    // //Users
    // currentUser,
    // userLoggedIn,
    // loadingAuth,
    // userData,

    //Route && Styles
    darkThemeContext,
    toggleDarkThemeContext,
    themeActive,
    NameApp,
    pageActive,
    togglePageActive,

    //Error
    messageSend,
    toggleMessage,
  };
};
