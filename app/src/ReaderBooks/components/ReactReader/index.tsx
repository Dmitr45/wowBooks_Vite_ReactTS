import { ReactReader, IReactReaderStyle, IEpubViewStyle } from "react-reader";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import type { Rendition, Contents } from "epubjs";

interface ReaderProps {
    book: string;
    size: number;
    color: string;
    fontFamily: string;
    theme: { baseBackground: string };
    location: string;
    setLocation: (loc: string) => void;
}

export function Reader({
                           book,
                           size,
                           color,
                           // fontFamily,
                           theme,
                           location,
                           setLocation,
                       }: ReaderProps) {
    const rendition = useRef<Rendition | null>(null);
    const isMobile = useMediaQuery({ query: "(max-width: 600px)" });

    const readerStyles: IReactReaderStyle = {
        container: {
            width: "100%",
            height: "100%",
            background: theme.baseBackground,
        },
        containerExpanded: {
            height: "100%",
        },
        reader: {
            height: "100%",
        },
        swipeWrapper: {
            height: "100%",
        },
        readerArea: {
            margin: 0,
            padding: 0,
            overflow: "auto",
            height: "100%",
        },
        prev: {},
        next: {},
        toc: {},
        tocBackground: {},
        arrow: {},
        arrowHover: {},
        titleArea: { display: "none" },
        tocArea: { display: "none" },

        tocAreaButton: {},
        tocButton: {},
        tocButtonExpanded: {},
        tocButtonBar: {},
        tocButtonBarTop: {},
        tocButtonBottom: {},
        loadingView: {},
    };
    const epubViewStyles: IEpubViewStyle = {
        viewHolder: {
            margin: 0,
            padding: 0,
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            overflow: "auto",
        },
        view: {
            margin: 0,
            padding: 0,
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
        },
    };

    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                backgroundColor: theme.baseBackground,
                overflow: "hidden",
            }}
        >
            <ReactReader
                url={book}
                location={location || ""}
                locationChanged={setLocation}
                showToc={false}
                epubOptions={{
                    flow: "scrolled",
                    manager: "continuous",
                    allowPopups: true,
                    allowScriptedContent: true,
                }}
                readerStyles={readerStyles}
                epubViewStyles={epubViewStyles}
                getRendition={(renditionInstance) => {
                    rendition.current = renditionInstance;

                    renditionInstance.themes.fontSize(`${size}px`);
                    renditionInstance.themes.override("color", color);

                    renditionInstance.themes.register("custom", {
                        "*": {
                            boxSizing: "border-box !important",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        html: {
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        body: {
                            fontFamily: "Montserrat, sans-serif !important",
                            margin: "0 !important",
                            padding: isMobile ? "0 10px" : "0 50px",
                            background: "transparent !important",
                            color,
                            textAlign: isMobile ? "left" : "center",
                        },
                        h1: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                            padding: "20px 0",
                        },
                        h2: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        h3: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        h4: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        p: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        div: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        section: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        article: {
                            textAlign: isMobile ? "left" : "center",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        ".body_head": {
                            textAlign: isMobile ? "left" : "center",
                            display: "block",
                            margin: "0 auto",
                            padding: "20px 0",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                        main: {
                            padding: isMobile ? "0 10px" : "0 50px",
                            margin: "0 auto",
                            maxWidth: isMobile ? "100%" : "800px",
                            fontFamily: "Montserrat, sans-serif !important",
                        },
                    });

                    renditionInstance.themes.select("custom");

                    renditionInstance.hooks.content.register((contents: Contents) => {
                        const doc = contents.document;

                        Array.from(doc.querySelectorAll("link[rel='stylesheet']")).forEach((el) => el.remove());

                        const style = doc.createElement("style");
                        style.innerHTML = `
        @font-face {
            font-family: "Montserrat";
            src: url("/fonts/montserrat-v30-cyrillic_latin-regular.woff2") format("woff2");
            font-style: normal;
            font-weight: 400;
            font-display: swap;
        }
        html, body, * {
            font-family: "Montserrat", sans-serif !important;
        }
    `;
                        doc.head.appendChild(style);
                        doc.documentElement.style.margin = "0";
                        doc.documentElement.style.padding = "0";
                        doc.body.style.margin = "0";
                        doc.body.style.padding = "0";

                        const textElements = doc.querySelectorAll("p, div, section, article");
                        textElements.forEach((el) => {
                            (el as HTMLElement).style.textAlign = isMobile ? "left" : "center";
                        });

                        const mainEl = doc.querySelector("main");
                        if (mainEl) {
                            (mainEl as HTMLElement).style.padding = isMobile ? "0 10px" : "0 50px";
                            if (!isMobile) {
                                (mainEl as HTMLElement).style.margin = "0 auto";
                                (mainEl as HTMLElement).style.maxWidth = "800px";
                            }
                        }

                        const h1 = doc.querySelector("h1.body_head");
                        if (h1) {
                            const el = h1 as HTMLElement;
                            el.style.setProperty("text-align", isMobile ? "left" : "center", "important");
                            el.style.setProperty("margin", "0 auto", "important");
                            el.style.setProperty("display", "block", "important");
                        }
                    });
                }}
            />
        </div>
    );
}
