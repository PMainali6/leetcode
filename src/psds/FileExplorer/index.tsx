import { useEffect } from "react";
import { FileFolder } from "./FileFolder";
import { data } from "./data";

const FileExplorer = () => {
  console.time();

  useEffect(() => {
    console.timeEnd();
  }, []);

  return (
    <div>
      <h1>File Explorer</h1>
      <FileFolder explorer={data} />
    </div>
  );
};

export default FileExplorer;
