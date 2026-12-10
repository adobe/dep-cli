import {build,traverse} from './graph.mjs';
const allowed=['USES_SCHEMA','READS_FROM','REFERENCES','BELONGS_TO','PURCHASED'];
export function makeGraph(input){
  const graph=build(input.scope,input.records,input.links,allowed);
  return graph;
}
export function report(graph,seed){
  return {seed,snapshot:graph.snapshot,downstream:traverse(graph,seed,{reverse:true}),related:traverse(graph,seed),missing:graph.missing};
}
