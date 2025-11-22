import { NODE_TYPE } from "./constants";

export function searchNode(tree, id) {
  for (let i = 0; i < tree.length; i++) {
    if (tree[i].id === id) {
      return tree[i];
    }
    if (tree[i].children) {
      return searchNode(tree[i].children, id);
    }
  }
}

export function createNewFile() {
  return {
    id: Date.now(),
    nodeType: NODE_TYPE.newFile,
  };
}

export function createNewFolder() {
  return {
    id: Date.now(),
    nodeType: NODE_TYPE.newFolder,
    children: [],
  };
}
