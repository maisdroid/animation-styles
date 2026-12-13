import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setMuted(true); // the films are silent

if (process.env.ANIMATION_STYLES_BROWSER) {
  Config.setBrowserExecutable(process.env.ANIMATION_STYLES_BROWSER);
}
