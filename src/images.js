/* PERMANENT PICTURES
   1. Copy your image into the  src/images/  folder (JPG, PNG or WebP, ideally under 300 KB).
   2. Add an import line for it, then add it to IMAGES using the slot name.
   3. Run  npm run build  and open portfolio.html again.

   Slot names:  portrait  (Home + About photo)
                proj-socratic  proj-securevault  proj-canteen  proj-notekeeper
                proj-cipher  proj-aureon  proj-media  (project screenshots)

   Example:
     import portrait from "./images/portrait.jpg";
     import socratic from "./images/socratic.png";
     export const IMAGES = { portrait, "proj-socratic": socratic };

   Pictures can only be changed here, in the code. The page has no upload or replace buttons. */

import portrait from "./images/portrait.jpg";
import aureon from "./images/aureon.jpg";
import canteen from "./images/canteen.jpg";
import secureVault from "./images/secureVault.jpg";
import socratic from "./images/socratic.jpg";
import noteKeeper from "./images/noteKeeper.png";
import fitProfile from "./images/fitProfile.png";
import cipher from "./images/cipher.jpg";
import story1 from "./images/story1.jpg";
import story2 from "./images/story2.jpg";
import story3 from "./images/story3.jpg";
import story4 from "./images/story4.jpg";
import story5 from "./images/story5.jpg";

export const IMAGES = {
  portrait,
  "proj-aureon": aureon,
  "proj-canteen": canteen,
  "proj-securevault": secureVault,
  "proj-socratic": socratic,
  "proj-notekeeper": noteKeeper,
  "proj-fitprofile": fitProfile,
  "proj-cipher": cipher,
  "story-1": story1,   // Hook
  "story-2": story2,   // Context
  "story-3": story3,   // Product reveal
  "story-4": story4,   // Benefit
  "story-5": story5,   // Call to action
};

export const VIDEOS = { 
  "proj-media": "videos/ad1.mp4" 
};