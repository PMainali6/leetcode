import { getId } from "../../utils";

const title = "Linked List Intersection";
const id = getId(title);
const desc = `
Given a Singly Linked List represented by following string,
  a->b, r->s, b->c, x->c, q->r, y->x, w->z

and array of string, which represents the starting point of traversal of the linked List
  ["a,q,r", "a,c,r", "y,z,a,r", "a,w"]

we need to figure out, if there is any intersection, ie, common leaf node

output:
[false, true, true, false]

explanation:
array[0] = "a,q,r"
a -> b -> c
q -> r -> s
r -> s,
final leaf nodes: [c, s, s]
"s" is common, so true

array[1] = "a,c,r"
a -> b -> c
c
r -> s
final leaf nodes: [c, c, s]
"c" is the common node, so true

array[2] = "y,z,a,r"
y -> x -> c
z
a -> b -> c
r -> s
final leaf nodes: [c,z,c,s]
"c" is common node, so true

array[3] = "a,w"
a -> b -> c
w -> z
final leaf nodes: [c,z]
no intersection, so false
  `;

export const LinkedListIntersection = {
  title,
  id,
  desc,
  solution,
};

function solution() {
  const strMap = "a->b,r->s,b->c,x->c,q->r,y->x,w->z";
  const input = ["a,q,r", "a,c,r", "y,z,a,r", "a,w"];

  //   const strMap = "A->B,G->B,B->C,C->D,D->E,H->J,J->F";
  //   const input = ["A,G,E", "H,A"];

  const linkedList = new Map();

  const arr = strMap.trim().split(",");

  arr.forEach((pair) => {
    const [key, value] = pair.split("->");
    linkedList.set(key, value);
  });

  for (let i = 0; i < input.length; i++) {
    const valueList = input[i].split(",");
    console.log(`${valueList}: ${isIntersecting(valueList, linkedList)}`);
  }
}

function isIntersecting(valueList: Array<string>, linkedList: Map<string, string>) {
  // if already exist then, intersecting
  const finalNodeList = new Set();
  let isIntersecting = false;

  for (const value of valueList) {
    let nextNode: string | null = value;
    let lastNode = value;
    // if already seen then loop
    const seenNodeList = new Set();

    while (nextNode !== null) {
      if (seenNodeList.has(nextNode)) {
        throw new Error("Loop");
      } else {
        seenNodeList.add(nextNode);
      }

      lastNode = nextNode;
      nextNode = linkedList.get(nextNode) || null;
    }

    if (finalNodeList.has(lastNode)) {
      isIntersecting = true;
    } else {
      finalNodeList.add(lastNode);
    }
  }

  return isIntersecting;
}
