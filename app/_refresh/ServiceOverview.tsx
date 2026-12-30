import c from "./content.json";
import {Header, Footer} from "../components";
import {Team, Reviews} from "./Experience";
import Overview from "../services/ServiceOverview";
export default function ServiceOverview() {
  return <><Header/><main id="main-content" className={'rf-page sv-page sv-'+c.theme}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"ItemList",name:c.brand+" services",itemListElement:c.services.map((s,i)=>({"@type":"ListItem",position:i+1,name:s.title,url:"https://"+c.domain+"/services/"+s.slug}))})}}/><Overview extra={<><Team photo={{"src": "/section-images/M-PEOPLE-013.webp", "alt": "Assistant meeting with colleagues"}}/><div className="rf-wrap rf-wide-reviews"><Reviews/></div></>}/></main><Footer/></>;
}
