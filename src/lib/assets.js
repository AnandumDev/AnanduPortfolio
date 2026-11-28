import fs from "fs";
import path from "path";

/**
 * Server-side asset presence checks so optional user-supplied files
 * (profile photograph and resume PDF) never cause broken links or console 404s
 * before the user drops them into /public.
 */
export function getPortfolioAssetStatus() {
  const publicDir = path.join(process.cwd(), "public");
  const profilePhotoPath = path.join(publicDir, "images", "profile", "anandu.jpg");
  const resumePdfPath = path.join(publicDir, "resume.pdf");

  const hasProfilePhoto =
    fs.existsSync(profilePhotoPath) && fs.statSync(profilePhotoPath).size > 0;
  const hasResume =
    fs.existsSync(resumePdfPath) && fs.statSync(resumePdfPath).size > 0;

  return {
    hasProfilePhoto,
    hasResume,
  };
}
