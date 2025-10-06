import { Accordion } from "../../components";
import { addTwoList } from "./addTwoList";

export function LinkedList() {
  const list = [addTwoList];
  const heading = "LinkedList";

  return <Accordion heading={heading} list={list} />;
}
