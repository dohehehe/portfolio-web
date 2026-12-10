import { createElement, Fragment } from "react";
import { barlow } from "@/app/fonts";
import InfoBio from "@/components/info/InfoBio";
import InfoCvList from "@/components/info/InfoCvList";
import JsonLd from "@/components/seo/JsonLd";
import { getCvsGroupedByType } from "@/lib/data/cv";
import { getInfo, getSiteDescription } from "@/lib/data/info";
import { buildListPageMetadata } from "@/lib/locale/metadata";
import { buildPersonJsonLd } from "@/lib/structured-data/buildJsonLd";
import styles from "@/components/info/InfoPage.module.css";

// Each line is its own string so Prettier cannot collapse the drawing.
const ASCII_ART = [
  ".　　　　　／＞　　フ",
  "　　　　　| 　_　 _ l",
  "　 　　　／` ミ＿Yノ",
  "　　 　 /　　　 　 |",
  "　　　 /　 ヽ　　 ﾉ",
  "　 　 │　　|　|　|",
  "　／￣|　　 |　|　|",
  "　| (￣ヽ＿_ヽ_)__)",
  "　＼二つ",
].join("\n");

const ASCII_ART_2 = [
  ".　　　　　／＞　　フ",
  "　　　　　| 　●　 ● ",
  "　 　　　／` ミ＿xノ",
  "　　 　 /　　　 　 |",
  "　　　 /　 ヽ　　 ﾉ",
  "　 　 │　　|　|　|",
  "　／￣|　　 |　|　|",
  "　| (￣ヽ＿_ヽ_)__)",
  "　＼二つ                      ",
].join("\n");

const ASCII_ART_RUN = "...ᘛ⁐̤ᕐᐷ";
const ASCII_ART_RUN_HREF = "https://www.doheekwak.com/log";
const asciiArtRunLink = createElement(
  "a",
  {
    key: "run",
    className: styles.asciiArtLink,
    href: ASCII_ART_RUN_HREF,
    target: "_blank",
    rel: "noreferrer",
    "aria-label": "log",
  },
  ASCII_ART_RUN
);

export async function generateMetadata({ params }) {
  const { locale } = await params;

  return buildListPageMetadata(
    "/info",
    locale,
    "info",
    await getSiteDescription(locale)
  );
}

export default async function InfoPage({ params }) {
  const { locale } = await params;
  const [info, cvGroups] = await Promise.all([
    getInfo(locale),
    getCvsGroupedByType(locale),
  ]);

  return (
    <>
      <JsonLd data={buildPersonJsonLd(locale)} />
      <div className={styles.container}>
        <section className={`${barlow.variable} ${styles.section}`}>
          <InfoBio info={info} />
          <div className={styles.asciiArtContainer}>
            <pre className={styles.asciiArt}>{ASCII_ART}</pre>
            <pre className={`${styles.asciiArt} ${styles.asciiArtNext}`}>
              {[
                createElement(Fragment, { key: "art" }, ASCII_ART_2),
                asciiArtRunLink,
              ]}
            </pre>
          </div>
        </section>
        <section className={`${barlow.variable} ${styles.section}`}>
          <InfoCvList groups={cvGroups} locale={locale} />
        </section>
      </div>
    </>
  );
}
