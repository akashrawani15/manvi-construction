import {features} from "../data/site";
export default function FeatureStrip(){return <div className="features"><div className="wrap feature-grid">{features.map(([icon,hi,en])=><div className="feature" key={en}><span className="feature-icon">{icon}</span><p>{hi}<small>{en}</small></p></div>)}</div></div>}
