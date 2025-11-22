import React, { useEffect } from "react";
import { useState, useRef } from "react";

import {
  FaFile,
  FaFolder,
  FaFolderOpen,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import { NODE_TYPE } from './constants';

function File({ item, onDelete, onEdit }) {
  const [isEdit, setIsEdit] = useState(false);
  const [inputText, setInputText] = useState(item.name);

  const handleInputText = (e) => {
    const newText = e.target.value;
    setInputText(newText);
  };

  const handleChange = () => {
    onEdit(item, inputText);
    setIsEdit(false);
  };

  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      onEdit(item, inputText);
      setIsEdit(false);
    }
  };

  const handleEdit = () => {
    setIsEdit(true);
  };

  return (
    <div className="file">
      <div className="icon-text">
        <FaFile />
        {isEdit ? (
          <input
            type="text"
            value={inputText}
            onKeyUp={handleKeyUp}
            onBlur={handleChange}
            onChange={handleInputText}
          />
        ) : (
          item.name
        )}
      </div>
      <div className="file-actions">
        <FaEdit onClick={handleEdit} />
        <FaTrash onClick={() => onDelete(item)} />
      </div>
    </div>
  );
}

function Folder({
  item,
  onDelete,
  onEdit,
  onToggle,
  depth = 1,
  selectedNode,
  onSelect,
  addFile,
  addFolder,
}) {
  const [isEdit, setIsEdit] = useState(false);
  const [inputText, setInputText] = useState(item.name);
  const input = useRef(null);

  const handleInputText = (e) => {
    const newText = e.target.value;
    setInputText(newText);
  };

  const handleChange = () => {
    if (!inputText) {
      input?.current?.setCustomValidity("Enter file name");
      input?.current?.reportValidity();
    } else {
      onEdit(item, inputText);
      setIsEdit(false);
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      onEdit(item, inputText);
      setIsEdit(false);
    }
  };

  const handleEdit = () => {
    setIsEdit(true);
  };

  return (
    <div>
      <div className="file">
        <div className="icon-text" onClick={() => onSelect(item)}>
          <span onClick={() => onToggle(item)}>
            {item.expanded ? <FaFolderOpen /> : <FaFolder />}
          </span>
          {isEdit ? (
            <input
              type="text"
              value={inputText}
              onKeyUp={handleKeyUp}
              onBlur={handleChange}
              onChange={handleInputText}
              ref={input}
            />
          ) : (
            <span>
              {item.name}
            </span>
          )}
        </div>
        <div className="file-actions">
          <FaFile onClick={() => addFile(item)} />
          <FaFolder onClick={() => addFolder(item)} />
          <FaEdit onClick={handleEdit} />
          <FaTrash onClick={() => onDelete(item)} />
        </div>
      </div>
      {item.children?.length > 0 && item.expanded ? (
        <div style={{ marginLeft: 8 * depth }}>
          <Tree
            depth={depth + 1}
            tree={item.children}
            onDelete={onDelete}
            onEdit={onEdit}
            onToggle={onToggle}
            selectedNode={selectedNode}
            onSelect={onSelect}
            addFile={addFile}
            addFolder={addFolder}
          />
        </div>
      ) : null}
    </div>
  );
}

function CreateFile({ item, onEdit }) {
  const [inputText, setInputText] = useState(item.name);
  const input = useRef(null);

  useEffect(() => {
    input?.current?.focus();
  }, []);

  const handleInputText = (e) => {
    const newText = e.target.value;
    setInputText(newText);
    input?.current?.setCustomValidity('');
  };

  const handleChange = () => {
    if (!inputText) {
      input?.current?.setCustomValidity("Enter file name");
      input?.current?.reportValidity();
    } else {
      onEdit(item, inputText);
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      onEdit(item, inputText);
    }
  };

  return (
    <div>
      <FaFile />
      <input
        id={item.id}
        value={inputText}
        onKeyUp={handleKeyUp}
        onBlur={handleChange}
        onChange={handleInputText}
        ref={input}
      />
    </div>
  );
}

function CreateFolder({ item, onEdit }) {
  const [inputText, setInputText] = useState(item.name);

  const handleInputText = (e) => {
    const newText = e.target.value;
    setInputText(newText);
  };

  const handleChange = () => {
    onEdit(item, inputText);
  };

  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      onEdit(item, inputText);
    }
  };

  return (
    <div>
      <FaFolder />
      <input
        id={item.id}
        value={inputText}
        onKeyUp={handleKeyUp}
        onBlur={handleChange}
        onChange={handleInputText}
        autoFocus
      />
    </div>
  );
}

function Node({
  item,
  depth,
  onDelete,
  onEdit,
  onToggle,
  selectedNode,
  onSelect,
  addFile,
  addFolder,
}) {
  if (item.nodeType === NODE_TYPE.file) {
    return (
      <File
        item={item}
        id={item.id}
        onDelete={onDelete}
        onEdit={onEdit}
        selectedNode={selectedNode}
        onSelect={onSelect}
      />
    );
  }
  if (item.nodeType === NODE_TYPE.folder)
    return (
      <Folder
        item={item}
        id={item.id}
        depth={depth}
        onDelete={onDelete}
        onEdit={onEdit}
        onToggle={onToggle}
        selectedNode={selectedNode}
        onSelect={onSelect}
        addFile={addFile}
        addFolder={addFolder}
      />
    );

  if (item.nodeType === NODE_TYPE.newFile) {
    return <CreateFile item={item} onEdit={onEdit} depth={depth} />;
  }

  if (item.nodeType === NODE_TYPE.newFolder) {
    return <CreateFolder item={item} onEdit={onEdit} depth={depth} />;
  }
}

export function Tree({
  tree,
  onDelete,
  onEdit,
  onToggle,
  depth = 1,
  selectedNode,
  onSelect,
  addFile,
  addFolder,
}) {
  return (
    <div className="tree">
      {tree.map((item) => {
        return (
          <Node
            key={item.id}
            item={item}
            onDelete={onDelete}
            onEdit={onEdit}
            depth={depth}
            onToggle={onToggle}
            selectedNode={selectedNode}
            onSelect={onSelect}
            addFile={addFile}
            addFolder={addFolder}
          />
        );
      })}
    </div>
  );
}
