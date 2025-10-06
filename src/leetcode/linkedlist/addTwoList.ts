import { getId } from "../../utils";

const title = "Add Two List";
const id = getId(title);
const desc = `
Given two list:
L1 = 4 -> 6 -> 5
L2 = 2 -> 4 -> 2

Output = 6 -> 0 -> 8
Explanation:
  564 +
  242 =
  806

Each node values can only be 0 >= node.value <= 9
In a list nodes can be [1, 100]

Example 2:
L1 = 0
L2 = 0
Ouput = 0

Example 3:
L1 = 9 -> 9 -> 9 -> 9 -> 9 -> 9 -> 9
L2 = 9 -> 9 -> 9 -> 9

Output = 8 -> 9 -> 9 -> 9 -> 0 -> 0 -> 0 -> 1
`;

export const addTwoList = {
  title,
  id,
  desc,
  solution,
};
function solution() {
  const l1 = new LinkedList();
  l1.append(4);
  l1.append(6);
  l1.append(5);

  const l2 = new LinkedList();
  l2.append(2);
  l2.append(4);
  l2.append(2);

  console.log("l1: ", l1.print());
  console.log("l2: ", l2.print());

  const ans = solve(l1, l2);
  const out = solveRecur(l1, l2);
  console.log("output: ", ans.print());
  console.log("output recur: ", out?.print());
}

function solve(l1: LinkedList, l2: LinkedList): LinkedList {
  let carry = 0;
  let head1 = l1.head;
  let head2 = l2.head;

  if (head1 === null || head2 === null) return new LinkedList();

  const output = new LinkedList();

  while (head1 !== null && head2 !== null) {
    let sum = 0;

    if (head1) {
      sum = sum + head1.value;
    }
    if (head2) {
      sum = sum + head2.value;
    }

    sum = sum + carry;
    carry = Math.floor(sum / 10);
    const curr = sum % 10;

    output.append(curr);

    if (head1) head1 = head1.next;
    if (head2) head2 = head2.next;
  }

  return output;
}

function solveRecur(l1: LinkedList | null, l2: LinkedList | null): LinkedList | null {
  if (l1 === null || l2 === null) return null;

  const out = new LinkedList();
  helper(l1.head, l2.head, out);
  return out;
}

function helper(
  l1: Node | null,
  l2: Node | null,
  out: LinkedList,
  carry = 0,
): Node | null {
  if (l1 === null && l2 === null) {
    return null;
  }

  let sum = 0;
  sum += carry;

  if (l1) {
    sum += l1.value;
  }

  if (l2) {
    sum += l2.value;
  }

  const nodeValue = sum % 10;
  carry = Math.floor(sum / 10);
  out.append(nodeValue);

  return helper(l1 && l1.next, l2 && l2.next, out, carry);
}

class Node {
  public next: Node | null;
  constructor(public value: number) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  public head: Node | null;
  constructor() {
    this.head = null;
  }

  public append(value: number) {
    const newNode = new Node(value);

    let current = this.head;

    if (current === null) {
      this.head = newNode;
      return;
    }

    while (current.next !== null) {
      current = current.next;
    }

    current.next = newNode;
  }

  public print(): string {
    let current = this.head;

    if (current === null) return "";

    const values: number[] = [];

    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }

    return values.join(" -> ");
  }
}
