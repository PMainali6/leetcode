import { getId } from "../../utils";

const title = "Longest Substring with no duplicate";
const id = getId(title);
const desc = `
Given a string s, find the longest substring, ie, contigious subset of string,

Example 1:
s = "abcabcaa"
substring = "abc"
output = 3

Example 2:
s = "bbbbb"
substring = "b"
output = 1

Example 3:
s = "pwwkew"
substring = "wke"
output = 3
`;

export const longestSubStrNoDuplicate = {
  title,
  id,
  desc,
  solution,
};
function solution() {
  const s1 = "abcabcaa";
  const s2 = "pwwkew";
  const s3 = "";

  const ans1 = solve(s1);
  console.log(`string: ${s1}, output: ${ans1}`);

  const ans2 = solve(s2);
  console.log(`string: ${s2}, output: ${ans2}`);

  const ans3 = solve(s3);
  console.log(`string: ${s3}, output: ${ans3}`);
}

function solve(s: string): number {
  if (s.length === 0) return 0;
  if (s.length === 1) return 1;

  let longest = 0;

  const set = new Set<string>();
  for (let low = 0; low < s.length; low++) {
    set.clear();
    for (let high = low; high < s.length; high++) {
      const char = s[high];
      if (set.has(char)) {
        break;
      }
      set.add(char);
      const tempLong = high - low + 1;
      if (tempLong > longest) {
        longest = tempLong;
      }
    }
  }
  return longest;
}
