import { Accordion } from "../../components";
import { snake } from "./snake";

export function Backtracking() {
  const list = [snake];
  const heading = "Backtracking";

  return <Accordion heading={heading} list={list} />;
}
