import { useEffect, useState } from "react";

import { useInterface } from "./store/storeInterface";


import { ThemesObj } from "./components/ReactReader/themes/themes";
import { HeaderReader } from "./components/Header/Header";
import { MicroHeaderReader } from "./components/Header/MicroHeader";
import { Reader } from "./components/ReactReader";
import { FooterReader } from "./components/Footer/Footer";

export function ReaderBooks() {
    const [size, setSize] = useState<number>(16);
    const [theme, setTheme] = useState(ThemesObj.a);
    const [location, setLocation] = useState<string>("1");

    // @ts-expect-error TS2322
    const storeFontSize = useInterface((state) => state.storeFontSize);
    // @ts-expect-error TS2322
    const themeLabel = useInterface((state) => state.storeTheme);
    // @ts-expect-error TS2322
    const isFullScreen = useInterface((state) => state.isFullScreen);
    // @ts-expect-error TS2322
    const { storeFont } = useInterface();

    useEffect(() => {
        switch (themeLabel) {
            case "a":
                setTheme(ThemesObj.a);
                break;
            case "b":
                setTheme(ThemesObj.b);
                break;
            case "c":
                setTheme(ThemesObj.c);
                break;
            case "d":
                setTheme(ThemesObj.d);
                break;
            default:
                setTheme(ThemesObj.a);
        }
    }, [themeLabel]);

    useEffect(() => {
        setSize(storeFontSize);
    }, [storeFontSize]);

    const HEADER_HEIGHT = isFullScreen ? 50 : 60;
    const FOOTER_HEIGHT = isFullScreen ? 0 : 100;
    const horizontalPadding = 15;

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                height: "100vh",
                backgroundColor: theme.baseBackground,
            }}
        >
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: HEADER_HEIGHT,
                    paddingLeft: horizontalPadding,
                    paddingRight: horizontalPadding,
                    backgroundColor: theme.baseBackground,
                    zIndex: 1000,
                    boxSizing: "border-box",
                }}
            >
                {isFullScreen ? <MicroHeaderReader /> : <HeaderReader />}
            </div>

            <main
                style={{
                    marginTop: HEADER_HEIGHT,
                    marginBottom: FOOTER_HEIGHT,
                    flexGrow: 1,
                    overflowY: "auto",
                    backgroundColor: theme.baseBackground,
                }}
            >
                <Reader
                    book={"/books/Upravlenie_Haosom.epub"}
                    location={location}
                    setLocation={setLocation}
                    theme={theme}
                    size={size}
                    color={theme.baseColor}
                    fontFamily={storeFont}
                />
            </main>

            {!isFullScreen && (
                <footer
                    style={{
                        position: "fixed",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: FOOTER_HEIGHT,
                        paddingLeft: horizontalPadding,
                        paddingRight: horizontalPadding,
                        backgroundColor: theme.baseBackground,
                        zIndex: 1000,
                        overflow: "hidden",
                        boxSizing: "border-box",
                    }}
                >
                    <FooterReader />
                </footer>
            )}
        </div>
    );
}
