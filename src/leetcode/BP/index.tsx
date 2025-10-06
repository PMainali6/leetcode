import { Accordion } from "../../components";
import { LinkedListIntersection } from "./linkedListIntersection";

export function BP() {
  const list = [LinkedListIntersection];
  const heading = "BP";

  return <Accordion heading={heading} list={list} />;
}
