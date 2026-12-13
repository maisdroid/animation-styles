import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

const latin = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const greek = "U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF";

function loadFont(family: string, filename: string, descriptors: FontFaceDescriptors) {
  if (typeof document !== "undefined") {
    const handle = delayRender(`Loading ${filename}`);
    const face = new FontFace(family, `url("${staticFile(`fonts/${filename}.woff2`)}")`, descriptors);
    face.load().then((loaded) => {
      document.fonts.add(loaded);
      continueRender(handle);
    }).catch((error) => cancelRender(error));
  }
  return family;
}

export const alfaSlabOne = loadFont("Alfa Slab One", "alfa-slab-one-400-normal-latin", { unicodeRange: latin });
export const limelight = loadFont("Limelight", "limelight-400-normal-latin", { unicodeRange: latin });
export const oswald = loadFont("Oswald", "oswald-700-normal-latin", { unicodeRange: latin, weight: "700" });
export const shareTechMono = loadFont("Share Tech Mono", "share-tech-mono-400-normal-latin", { unicodeRange: latin });
export const lilitaOne = loadFont("Lilita One", "lilita-one-400-normal-latin", { unicodeRange: latin });
export const stixTwoText = loadFont("STIX Two Text", "stix-two-text-400-italic-latin", { unicodeRange: latin, style: "italic" });
loadFont(stixTwoText, "stix-two-text-400-italic-greek", { unicodeRange: greek, style: "italic" });
