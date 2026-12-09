"use client";

//Libraries
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Image from "next/image";
import { useIsMobile } from "@/utils/use-is-mobile";
import { UilEnvelope } from "@iconscout/react-unicons";
import Lottie from "@/components/LottieClient";
import linkedinAnimation from "/public/linkedin-json.json";
import workingAnimation from "/public/dev-json.json";
import githubAnimation from "/public/github-json.json";

//Custom
import Card from "@/components/Card";
import { useTranslation } from "@/app/i18n/client";
import { cardData } from "@/Cardlist";
import CardExpandable from "@/components/CardExpandable";
import CardToExtend from "@/components/CardToExtend";
import CardHero from "@/components/CardHero";
import Link from "next/link";
import ReactLogo from "@/components/ReactLogo";
import { Contact } from "@/components/Contact";
import { CardExtended } from "@/components/CardExtended";
import {
  SFPro_bold,
  SFPro_light,
  SFPro_medium,
  SFPro_regular,
  SFPro_semibold,
} from "@/app/fonts";
import WordCloud from "@/components/WordCloud";
import SvgDraw from "@/components/SvgDraw";

export default function Portfolio({ lng }) {
  const { t } = useTranslation(lng);
  const isMobile = useIsMobile();
  const [cardSelected, setCardSelected] = useState(null);

  return (
    <motion.div
      layout
      className={`wrapper ${isMobile ? "mobile" : ""} ${SFPro_light.className}`}
    >
      {/* Card showing my picture + name with effect */}

      <CardHero t={t} />

      {/******************************************************
          
          Hello card 
          
          ******************************************************/}
      <Card className="hello" id="hello" animation="right">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={SFPro_semibold.className}
        >
          {t("hello")}{" "}
          <span role="img" className="hello" aria-label="hello">
            👋
          </span>
        </motion.h1>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="intro"
        >
          {t("intro")}
        </motion.div>
      </Card>

      {/* Links card  */}
      <Card className="links" id="links" animation="right" delay={0.2}>
        <motion.div
          className="links-container"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <a target="_blank" href="mailto:contact@valeredouille.com" aria-label="Email">
            <UilEnvelope className="link mail" />
          </a>

          <a
            href="https://www.linkedin.com/in/valeredouille/"
            target="_blank" rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Lottie
              className="link linkedin"
              animationData={linkedinAnimation}
            />
          </a>
          <a href="https://github.com/valeredou" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Lottie className="link github" animationData={githubAnimation} />
          </a>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flags-container"
        >
          <Link href="/fr" aria-label="Français" hrefLang="fr">
            <Image
              alt="fr"
              className="flag"
              width={50}
              height={20}
              src="/fr.png"
              />
          </Link>
          {"|"}

          <Link href="/en" aria-label="English" hrefLang="en">
            <Image
              alt="en"
              className="flag"
              width={50}
              height={20}
              src="/en.png"
              />
          </Link>
          {/* <img src="fr.png" />
          <img src="en.png" /> */}
        </motion.div>
      </Card>

      {/******************************************************
          
          ABOUT 
          
          ******************************************************/}

      <Card
        className={"about"}
        title={t("about.title")}
        animation="left"
        delay={0.2}
      >
        <div className="text">
          {t("about.text1")}
          <br />
          <br />
          {t("about.text2")}
          <br />
          <br />
          {t("about.text3")}
        </div>

        <motion.a
          initial={{ opacity: 0, bottom: "-400px" }}
          whileInView={{ opacity: 1, bottom: "-250px" }}
          whileHover={{ bottom: "-280px", rotate: 20 }}
          href="/images/CV-VD.pdf"
          target="_blank" rel="noopener noreferrer"
          className="CV-container"
        >
          <Image
            alt="CV"
            title="CV"
            className="CV"
            width={300}
            height={500}
            src="/images/CV-VD.jpg"
          />
        </motion.a>
      </Card>

      <Card
        className={"word-cloud"}
        tag={t("skills")}
        animation="top"
        delay={0.25}
      >
        {/* <ReactLogo /> */}
        <WordCloud />
      </Card>

      {/* <Card className={"react"} tag={t("skills")} animation="top" delay={0.25}>
        <ReactLogo />
      </Card>

      <Card className={"htmlcssjs"} tag={t("skills")} animation="bottom">
        <div className="language">
          <Image
            alt="html"
            title="html"
            className="html"
            width={100}
            height={20}
            src="/images/html.png"
          />
          <div className="name">HTML</div>
        </div>

        <div className="language">
          <Image
            alt="css"
            className="css"
            title="css"
            width={100}
            height={20}
            src="/images/css.png"
          />
          <div className="name">CSS</div>
        </div>
        <div className="language">
          <Image
            alt="javascript"
            title="javascript"
            className="js"
            width={100}
            height={20}
            src="/images/js.png"
          />
          <div className="name">JavaScript</div>
        </div>
      </Card> */}

      <Card className={"custom"} animation="right" delay={0.27} id="custom">
        <SvgDraw className="dev" content={"dev"} reveal={"middle"} />
        <h2 className={SFPro_bold.className}>{t("about.sur_mesure")}</h2>
        <p>{t("about.sur_mesure_texte")}</p>
      </Card>

      <Card
        className={"platform"}
        // tag={t("service")}
        animation="right"
        delay={0.1}
      >
        <SvgDraw className="tools" content={"tools"} reveal={"enter"} />

        <h2 className={SFPro_bold.className}> {t("about.plateforme")}</h2>
        <p>{t("about.plateforme_texte")}</p>
      </Card>

      {/******************************************************
          
          WORK 
          
          ******************************************************/}

      <Card className={"work"} title={t("work.title")} animation="right">
        <div className="text" style={{ marginBottom: "10px" }}>
          {t("work.intro1")}
        </div>
        <div className="text">{t("work.intro2")}</div>
        <motion.span
          className="working"
          initial={{ scale: 0.5 }}
          whileInView={{ scale: 1.3 }}
        >
          <Lottie animationData={workingAnimation} />
        </motion.span>
      </Card>

      <AnimatePresence>
        {cardSelected !== null && (
          // card shown when clicked on a project
          <CardExtended
            id={cardSelected}
            isSelected={true}
            key="item"
            setCardSelected={setCardSelected}
            t={t}
          />
        )}
      </AnimatePresence>

      {cardData.map((card) => {
        return (
          <CardToExtend
            key={card.id}
            {...card}
            isSelected={cardSelected === card.id}
            setCardSelected={setCardSelected}
            className={card.id}
            category={t("work.tag")}
            t={t}
          />
        );
      })}

      {/******************************************************

          EXPÉRIENCES

          ******************************************************/}

      <Card
        className={"experiences"}
        title={t("experiences.title")}
        animation="bottom"
      >
        <ol className="timeline">
          {t("experiences.items", { returnObjects: true }).map((item) => (
            <li key={item.company} className="timeline-item">
              <div className="dates">{item.dates}</div>
              <h3 className={SFPro_semibold.className}>
                {item.role} · {item.company}
              </h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <p className="formation">{t("experiences.formation")}</p>
      </Card>

      {/******************************************************
          
          CONTACT 
          
          ******************************************************/}

      <Card className={"contact"} animation="bottom">
        <Contact lng={lng} />
      </Card>

      {/* Crédits des modèles 3D (licence CC BY 4.0) */}
      <footer className="credits">
        {t("credits.intro")}{" "}
        <a href="https://sketchfab.com/3d-models/macbook-pro-proled-xdr-3e67c4dc4c124d94a33489f844584d08" target="_blank" rel="noopener noreferrer">MacBook Pro PROLED XDR</a>{" "}
        {t("credits.by")}{" "}
        <a href="https://sketchfab.com/Ranguel" target="_blank" rel="noopener noreferrer">Ranguel</a>,{" "}
        <a href="https://sketchfab.com/3d-models/iphone-12-pro-05dfc991665e45c68c8b7062136c0c6e" target="_blank" rel="noopener noreferrer">iPhone 12 Pro</a>{" "}
        {t("credits.by")} DatSketch,{" "}
        {t("credits.licence")}{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.
      </footer>
    </motion.div>
  );
}
