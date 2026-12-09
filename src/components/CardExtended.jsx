import React, { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { cardData } from "@/Cardlist";
import { UilTimes } from "@iconscout/react-unicons";
import { Interweave } from "interweave";
import { isMobile } from "react-device-detect";
import { SFPro_bold } from "@/app/fonts";

export function CardExtended({ id, setCardSelected, isSelected, t }) {
  const { title, website, tags, image } = cardData.find((item) => item.id === id);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, delay: 0.1 }}
        style={{ pointerEvents: "auto" }}
        className="overlay"
        onClick={() => {
          if (isMobile) {
            document.body.style.overflow = "auto";
          }
          setCardSelected(null);
        }}
      ></motion.div>
      <div className="card-content-container open">
        <motion.div className="card-content" layoutId={`card-container-${id}`}>
          {image && (
            <motion.div
              className="card-image-container"
              layoutId={`card-image-container-${id}`}
            >
              <a href={website} aria-label={title} target="_blank" rel="noopener noreferrer">
                <img className="card-image" src={image} alt="" />
              </a>
            </motion.div>
          )}
          <motion.div
            className={`title-container ${SFPro_bold}`}
            layoutId={`title-container-${id}`}
          >
            <h2>{title}</h2>
            {website && (
              <motion.a href={website} target="_blank" rel="noopener noreferrer">
                {t("work.voir_site")}
              </motion.a>
            )}
          </motion.div>

          {isSelected && (
            <div
              className="close-button"
              onClick={() => {
                if (isMobile) {
                  document.body.style.overflow = "auto";
                }
                setCardSelected(null);
              }}
            >
              <UilTimes className="cross" />
            </div>
          )}
          <motion.div className="content-container" animate>
            <div className="presentation">
              <h3>{t("work.presentation")}</h3>
              <div className="text">
                <Interweave content={t(id + ".presentation")} />
              </div>
            </div>

            <div className="tech">
              <h3>{t("work.tech")}</h3>
              <div className="text">
                <Interweave content={t(id + ".technique")} />
              </div>
            </div>

            <div className="techstack">
              <h3>{t("work.techno_utilise")}</h3>

              <div className="tags-container">
                {tags.map((tag) => {
                  return (
                    <div
                      key={tag}
                      className={`tag ${
                        tag === "Laravel" || tag === "Couchbase" ? "back" : ""
                      } `}
                    >
                      {tag}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* <LoremIpsum
              p={10}
              avgWordsPerSentence={6}
              avgSentencesPerParagraph={4}
            /> */}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
