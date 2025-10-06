import { Accordion } from "../../components";
import { climbingStairs } from "./climbing-stairs";
import { minimumCostClimbingStairs } from "./minimum-cost-climbing-stairs";

export function DP() {
  const list = [climbingStairs, minimumCostClimbingStairs];
  const heading = "Dynamic Programming - 1D";

  return <Accordion heading={heading} list={list} />;
}
