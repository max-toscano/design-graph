import { ReactFlow} from "@xyflow/react";
import '@xyflow/react/dist/style.css';

const initialNodes = [
  {id:"lb", position:{x: 210, y:200}, label:"loadbalancer"},
  {id:"db", position:{x:100, y:108}, label:"database"},
];
const initialEdges = [
  {id:"e1", source:"lb", target:"database"},
];

export default function App(){
  return(
    <div className="h-screen, w-screen">
      <ReactFlow nodes={initialNodes} edges={initialEdges}/>
    </div>

  );
}