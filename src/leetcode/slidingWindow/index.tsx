import { Accordion } from "../../components";
import { longestSubStrNoDuplicate } from "./longestSubStringNoDuplicate";

export function SlidingWindow() {
  const list = [longestSubStrNoDuplicate];
  const heading = "Sliding window";

  return <Accordion heading={heading} list={list} />;
}
