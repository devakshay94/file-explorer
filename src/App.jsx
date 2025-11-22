import { useState, useRef } from "react";
import "./App.css";
import { FaAngleDown, FaFile, FaFolder } from "react-icons/fa";

import { DATA } from "./data.ts";

import { Tree } from "./Components.jsx";
import { NODE_TYPE } from "./constants.js";
import { createNewFile, createNewFolder, searchNode } from "./helpers.js";

function App() {
  const [tree, setTree] = useState(DATA);
  const [isContainerVisible, setIsContainerVisible] = useState(true);
  const [selectedNode, setSelectedNode] = useState();
  const inProgress = useRef(false);

  const addFile = (item) => {
    if (inProgress.current) 
      return;
    if (item?.id) {
      const newTree = JSON.parse(JSON.stringify(tree));
      const node = searchNode(newTree, item.id);
      node.expanded = true;
      node.children.push(createNewFile());
      setTree(newTree);
      inProgress.current = true;
    } else {
      setTree([...tree, createNewFile()]);
      inProgress.current = false;
    }
  };

  const addFolder = (item) => {
    if (inProgress.current) 
      return;
    if (item?.id) {
      const newTree = JSON.parse(JSON.stringify(tree));
      const node = searchNode(newTree, item.id);
      node.expanded = true;
      node.children.push(createNewFolder());
      setTree(newTree);
      inProgress.current = true;
    } else {
      setTree([...tree, createNewFolder()]);
      inProgress.current = false;
    }
  };

  function filter(tree, id, nodes = []) {
    tree.forEach((node) => {
      if (node.id !== id) {
        nodes.push(node);
        if (node.children) {
          node.children = filter(node.children, id);
        }
      }
    });
    return nodes;
  }

  const handleDelete = (item) => {
    const newTree = filter(JSON.parse(JSON.stringify(tree)), item.id);
    setTree(newTree);
  };

  const handleEdit = (item, newText) => {
    item.name = newText;
    if (item.nodeType === NODE_TYPE.newFile) {
      item.nodeType = NODE_TYPE.file;
    } else if (item.nodeType === NODE_TYPE.newFolder) {
      item.nodeType = NODE_TYPE.folder;
    }
    item.id = Date.now();
    setTree(JSON.parse(JSON.stringify(tree)));
  };

  const handleToggle = (item) => {
    item.expanded = !item.expanded;
    setTree(JSON.parse(JSON.stringify(tree)));
  };

  const hanldeAllHide = () => {
    setIsContainerVisible(!isContainerVisible);
  };

  const handleSelect = (item) => {
    if (item.id !== selectedNode?.id) {
      setSelectedNode(item);
    } else {
      setSelectedNode();
    }
  };

  return (
    <main className="file-explorer">
      <div className="nav">
        <div>
          <FaAngleDown onClick={hanldeAllHide} /> Files
        </div>
        <div>
          <FaFile onClick={addFile} />
          <FaFolder onClick={addFolder} />
        </div>
      </div>
      {isContainerVisible && (
        <Tree
          tree={tree}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onToggle={handleToggle}
          selectedNode={selectedNode}
          onSelect={handleSelect}
          addFile={addFile}
          addFolder={addFolder}
        />
      )}
    </main>
  );
}

export default App;
