import { site } from "@/config/site";

export function Brand() {
  return (
    <a className="brand" href="#topo" aria-label={site.name}>
      <img src="/images/marca.png" alt="" width={36} height={36} />
      <span>{site.name}</span>
    </a>
  );
}
