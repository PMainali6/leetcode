import { getId } from "../../utils";

const title = "Priority Expiry Cache";
const id = getId(title);
const desc = `
`;

export const PriorityExpiryCache = {
  title,
  id,
  desc,
  solution,
};

function solution() {
  const priorityExpiryCache = new PriorityExpiryCache(5);
  priorityExpiryCache.setItem(new Item("A", "val1", 5, 100), 0);
  priorityExpiryCache.setItem(new Item("B", "val2", 15, 3), 0);
  priorityExpiryCache.setItem(new Item("C", "val3", 5, 10), 0);
  priorityExpiryCache.setItem(new Item("D", "val4", 1, 15), 0);
  priorityExpiryCache.setItem(new Item("E", "val5", 5, 150), 0);
  priorityExpiryCache.getItem("C");
  console.log(Array.from(priorityExpiryCache.getKeys()));
  priorityExpiryCache.evictItem(5); // B
  console.log(Array.from(priorityExpiryCache.getKeys()));
  priorityExpiryCache.evictItem(5); // D
  console.log(Array.from(priorityExpiryCache.getKeys()));
  priorityExpiryCache.evictItem(5); // A
  console.log(Array.from(priorityExpiryCache.getKeys()));
  priorityExpiryCache.evictItem(5); // E
  console.log(Array.from(priorityExpiryCache.getKeys()));
}

class Item {
  constructor(
    public key: string,
    public value: string,
    public priority: number,
    public expiry: number,
  ) {}
}

class Node {
  public prev: Node | null;
  public next: Node | null;

  constructor(public value: number) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  public head: Node | null;
  public tail: Node | null;
  public size: number;

  constructor() {
    this.head = this.tail = null;
    this.size = 0;
  }

  addFront(value: number) {
    const newNode = new Node(value);

    if (this.size === 0) {
      this.head = this.tail = newNode;
      this.size++;
      return;
    }

    const oldHead = this.head as Node;
    newNode.next = oldHead;
    oldHead.prev = newNode;
    this.head = newNode;
    this.size++;
  }

  addBack(value: number) {
    const newNode = new Node(value);

    if (this.size === 0) {
      this.head = this.tail = newNode;
      this.size++;
      return;
    }

    const currentNode = this.head as Node;
    while (currentNode.next != null) {
      currentNode.next = currentNode;
    }

    currentNode.next = newNode;
    newNode.prev = currentNode;
    this.tail = currentNode;
    this.size++;
  }

  removeLast() {
    if (this.size === 0) {
      return null;
    }

    if (this.size === 1) {
      const currentNode = this.head as Node;
      currentNode.next = currentNode.prev = null;
      this.head = this.tail = null;
      return currentNode;
    }

    const tailNode = this.tail as Node;
    this.tail = tailNode.prev as Node;
    this.tail.next = null;
    this.size--;
    tailNode.prev = tailNode.next = null;
    return tailNode;
  }

  removeNode(node: Node) {
    if (this.size === 0) {
      return null;
    }

    if (this.head === node) {
      this.head = node.next;
    }

    if (this.tail === node) {
      this.tail = node.prev;
    }

    const prevNode = node.prev as Node;
    const nextNode = node.next as Node;

    if (prevNode) {
      prevNode.next = node;
    }

    if (nextNode) {
      nextNode.prev = node;
    }

    this.size--;
    node.prev = node.next = null;
    return node;
  }
}

class PriorityQueue {}
