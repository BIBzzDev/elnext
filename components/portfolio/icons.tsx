
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

import {
  faArrowDown,
  faArrowRight,
  faArrowUpRightFromSquare,
  faRobot,
  faBrain,
  faBookOpen,
  faWrench,
  faEnvelope,
  faCode,
  faWandSparkles,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";

import {
  faGithub,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

type IconProps = {
  size?: number;
  className?: string;
};

function buatIkon(ikon: IconDefinition) {
  return function Ikon({
    size = 20,
    className,
  }: IconProps) {
    return (
      <FontAwesomeIcon
        icon={ikon}
        style={{ fontSize: size }}
        className={className}
      />
    );
  };
}

export const IkonPanahBawah = buatIkon(faArrowDown);
export const IkonPanahKanan = buatIkon(faArrowRight);
export const IkonTautan = buatIkon(faArrowUpRightFromSquare);
export const IkonRobot = buatIkon(faRobot);
export const IkonAI = buatIkon(faBrain);
export const IkonBuku = buatIkon(faBookOpen);
export const IkonAlat = buatIkon(faWrench);
export const IkonEmail = buatIkon(faEnvelope);
export const IkonKode = buatIkon(faCode);
export const IkonKilau = buatIkon(faWandSparkles);
export const IkonLapisan = buatIkon(faLayerGroup);
export const IkonGitHub = buatIkon(faGithub);
export const IkonInstagram = buatIkon(faInstagram);
export const IkonWhatsApp = buatIkon(faWhatsapp);
