import { ChapterCards, StoryFooter } from "@/components/chapter-cards";
import { FlightPlayer } from "@/components/flight-player";
import { StoryNavigation } from "@/components/story-navigation";

export default function Home() {
  return <>
    <a className="skip-link" href="#story">Skip to story</a>
    <StoryNavigation/>
    <main id="story" className="scroll-story"><FlightPlayer/><ChapterCards/></main>
    <StoryFooter/>
  </>;
}
