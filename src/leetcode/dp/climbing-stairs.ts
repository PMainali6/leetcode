import { getId } from "../../utils";

const title = "Climbing stairs";
const id = getId(title);
const desc = `
  You are climbing a staircase. It takes n steps to reach the top.
  Each time you can either climb 1 or 2 steps. In how many distinct steps can you reach the top ?

  Exp 1:
  input : n = 2
  output: 2
  Explanation: there are only two ways to climb to the top
  1. 1 + 1 step
  2. 2 steps

  Exp 2:
  input : n = 3
  output: 3
  Explanation: there are three ways to climb to the top
  1. 1 + 1 + 1 step
  2. 1 + 2 steps
  3. 2 + 1 steps
`;

export const climbingStairs = {
  title,
  id,
  desc,
  solution,
};
function solution() {
  const n = 5;

  console.time("dp");
  const ans = solve_dp(n);
  console.timeEnd("dp");
  console.log("climbingStairs: ", ans);
}
// brute force
function solve_brute(n: number): number {
  if (n === 0) return 1;
  if (n < 0) return 0;

  let count = 0;
  // take 1 step
  count += solve_brute(n - 1);
  // takes 2 steps
  count += solve_brute(n - 2);
  return count;
}

// dp
function solve_dp(n: number) {
  let one = 1;
  let two = 1;

  for (let i = 0; i < n - 1; i++) {
    let temp = one;
    one = one + two;
    two = temp;
  }
  return one;
}
