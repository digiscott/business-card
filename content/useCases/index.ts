import { portfolioUseCase } from "./portfolio";
import { tabletopUseCase } from "./tabletop";
import { examRoomUseCase } from "./examRoom";
import { practiceEngagementUseCase } from "./practiceEngagement";
import { precisionEngagementUseCase } from "./precisionEngagement";
import { playOrderTokenUseCase } from "./playOrderTokenUseCase";
// import { ticTacProUseCase } from "./ticTacPro";
// import { desktopBuddyUseCase } from "./desktopBuddy";

export const useCases = [
  portfolioUseCase,
  tabletopUseCase,
  examRoomUseCase,
  practiceEngagementUseCase,
  precisionEngagementUseCase,
  playOrderTokenUseCase,
  // ticTacProUseCase,
  // desktopBuddyUseCase,
];
